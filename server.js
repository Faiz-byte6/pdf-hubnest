const express = require('express');
const multer = require('multer');
const cors = require('cors');
const path = require('path');
const JSZip = require('jszip');

const app = express();
const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 50 * 1024 * 1024 }
});

const GOTENBERG_URL = process.env.GOTENBERG_URL || 'http://localhost:3000';

app.use(cors());
app.use(express.static(path.join(__dirname)));

/**
 * Automatically normalizes any uploaded .docx in memory before Gotenberg converts it:
 * - Forces A4 page size (8.27" x 11.69")
 * - Clamps margins so LibreOffice font substitution never clips the right edge
 * - Forces tables to autofit within page width (no horizontal overflow)
 */
async function normalizeDocxBuffer(buffer) {
    try {
        const zip = await JSZip.loadAsync(buffer);
        const docXmlFile = zip.file('word/document.xml');
        if (!docXmlFile) return buffer;

        let xml = await docXmlFile.async('string');

        // 1. Force A4 page size (11906 x 16838 twips) in all <w:pgSz> tags
        xml = xml.replace(
            /<w:pgSz\b[^>]*\/>/g,
            '<w:pgSz w:w="11906" w:h="16838"/>'
        );

        // 2. Enforce safe margins (0.5 in = 720 twips left/right/top/bottom)
        xml = xml.replace(
            /<w:pgMar\b[^>]*\/>/g,
            '<w:pgMar w:top="720" w:right="720" w:bottom="720" w:left="720" w:header="360" w:footer="360" w:gutter="0"/>'
        );

        // 3. Prevent wide Word tables from overflowing off the right side
        xml = xml.replace(
            /<w:tblW\b[^>]*\/>/g,
            '<w:tblW w:w="5000" w:type="pct"/>'
        );

        // 4. Replace Windows-only fonts that stretch wider in Linux LibreOffice
        xml = xml
            .replace(/\bCalibri\b/g, 'Arial')
            .replace(/\bAptos\b/g, 'Arial')
            .replace(/\bSegoe UI\b/g, 'Arial');

        zip.file('word/document.xml', xml);

        // Also update default font in word/styles.xml if present
        const stylesFile = zip.file('word/styles.xml');
        if (stylesFile) {
            let stylesXml = await stylesFile.async('string');
            stylesXml = stylesXml
                .replace(/\bCalibri\b/g, 'Arial')
                .replace(/\bAptos\b/g, 'Arial')
                .replace(/\bSegoe UI\b/g, 'Arial');
            zip.file('word/styles.xml', stylesXml);
        }

        return await zip.generateAsync({ type: 'nodebuffer', compression: 'DEFLATE' });
    } catch (e) {
        console.warn('DOCX normalization skipped:', e.message);
        return buffer;
    }
}

/**
 * Automatically fixes HTML-based .doc files (including page-as-image exports)
 * so images and content scale cleanly to fit A4 with zero right-edge clipping.
 */
function normalizeHtmlDocBuffer(buffer) {
    const text = buffer.toString('utf8');
    // Only touch HTML-based .doc files (skip binary OLE2 .doc files)
    if (!/<html/i.test(text.slice(0, 500))) {
        return buffer;
    }

    const fitCss = `
<style>
  @page { size: A4 portrait; margin: 0; }
  html, body {
    margin: 0 !important;
    padding: 0 !important;
    width: 100% !important;
    background: #ffffff !important;
    text-align: center !important;
  }
  img {
    max-width: 210mm !important;
    max-height: 296mm !important;
    width: auto !important;
    height: auto !important;
    display: block !important;
    margin: 0 auto !important;
  }
  table {
    max-width: 100% !important;
    width: 100% !important;
  }
</style>`;

    let updated = text;
    if (/<\/head>/i.test(updated)) {
        updated = updated.replace(/<\/head>/i, `${fitCss}\n</head>`);
    } else {
        updated = `${fitCss}\n${updated}`;
    }

    // Remove hardcoded pixel/inch widths on <img> that force overflow
    updated = updated.replace(/(<img\b[^>]*?)\s+width=["']?\d+["']?/gi, '$1');
    updated = updated.replace(/(<img\b[^>]*?)\s+height=["']?\d+["']?/gi, '$1');
    updated = updated.replace(/width:\s*[\d.]+in;?/gi, 'max-width: 210mm; width: auto;');
    updated = updated.replace(/height:\s*[\d.]+in;?/gi, 'max-height: 296mm; height: auto;');

    return Buffer.from(updated, 'utf8');
}

app.post('/api/convert', upload.single('file'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No file uploaded' });
        }

        let fileBuffer = req.file.buffer;
        const ext = path.extname(req.file.originalname).toLowerCase();

        // Automatically fix page size, margins, tables, images & font metrics
        if (ext === '.docx') {
            fileBuffer = await normalizeDocxBuffer(fileBuffer);
        } else if (ext === '.doc' || ext === '.html' || ext === '.htm') {
            fileBuffer = normalizeHtmlDocBuffer(fileBuffer);
        }

        const formData = new FormData();
        const blob = new Blob([fileBuffer], { type: req.file.mimetype });
        formData.append('files', blob, req.file.originalname);

        // Gotenberg 9 LibreOffice parameters
        formData.append('nativeLosslessImageCompression', 'true');
        formData.append('nativeQuality', '100');
        formData.append('nativeReduceImageResolution', 'false');
        formData.append('nativeMaxImageResolution', '300');
        formData.append('nativePages', '');
        formData.append('exportFormFields', 'false');
        formData.append('singlePage', 'false');

        const response = await fetch(`${GOTENBERG_URL}/forms/libreoffice/convert`, {
            method: 'POST',
            body: formData
        });

        if (!response.ok) {
            const errText = await response.text();
            return res.status(response.status).send(errText);
        }

        const pdfBuffer = Buffer.from(await response.arrayBuffer());
        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader(
            'Content-Disposition',
            `attachment; filename="${req.file.originalname.replace(/\.[^.]+$/, '')}.pdf"`
        );
        res.send(pdfBuffer);
    } catch (err) {
        console.error('Server error:', err);
        res.status(500).json({ error: err.message || 'Conversion failed' });
    }
});

// Serve index.html for clean tool URLs
const TOOL_SLUGS = [
    'word-to-pdf', 'excel-to-pdf', 'ppt-to-pdf', 'jpg-to-pdf', 'html-to-pdf',
    'pdf-to-word', 'pdf-to-jpg', 'pdf-to-png', 'pdf-to-excel', 'pdf-to-ppt',
    'pdf-to-text', 'merge-pdf', 'split-pdf', 'compress-pdf', 'rotate-pdf',
    'watermark-pdf', 'protect-pdf', 'resume-builder'
];

TOOL_SLUGS.forEach((slug) => {
    app.get(`/${slug}`, (req, res) => {
        res.sendFile(path.join(__dirname, 'index.html'));
    });
});

// Lightweight health ping to wake up Gotenberg before the user hits Convert
app.get('/api/health', async (req, res) => {
    try {
        const r = await fetch(`${GOTENBERG_URL}/health`);
        res.status(r.ok ? 200 : 503).json({ status: r.ok ? 'up' : 'warming' });
    } catch {
        res.status(503).json({ status: 'warming' });
    }
});

// Branded 404 page for unknown URLs (must stay below all routes)
app.use((req, res) => {
    res.status(404).sendFile(path.join(__dirname, '404.html'));
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`PDF HubNest running on port ${PORT}`));