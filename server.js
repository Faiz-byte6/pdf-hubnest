const express = require('express');
const multer = require('multer');
const cors = require('cors');
const path = require('path');

const app = express();
const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 50 * 1024 * 1024 }
});

const GOTENBERG_URL = process.env.GOTENBERG_URL || 'http://localhost:3000';

app.use(cors());
app.use(express.static(path.join(__dirname)));

app.post('/api/convert', upload.single('file'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No file uploaded' });
        }

        const formData = new FormData();
        const blob = new Blob([req.file.buffer], { type: req.file.mimetype });
        formData.append('files', blob, req.file.originalname);

        // Gotenberg 9 renamed LibreOffice parameters
        formData.append('nativeLosslessImageCompression', 'true');
        formData.append('nativeQuality', '100');
        formData.append('nativeReduceImageResolution', 'false');
        formData.append('nativeMaxImageResolution', '300');

        // Preserve exact layout & form fields from Word
        formData.append('exportFormFields', 'false');
        formData.append('singlePage', 'false');
        formData.append('nativePageRanges', '');
formData.append('exportFormFields', 'false');
formData.append('singlePageSheets', 'false');
formData.append('losslessImageCompression', 'true');
formData.append('quality', '100');
formData.append('paperWidth', '8.27');  // Exact A4 width in inches
formData.append('paperHeight', '11.69'); // Exact A4 height in inches
        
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

// Serve index.html for clean tool URLs (fixes blank/404 page when opening tools in a new tab)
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