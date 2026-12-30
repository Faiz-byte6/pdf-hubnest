const TOOL_CONFIG = {
    'word-to-pdf': {
        title: 'Word to PDF',
        desc: 'Convert Word (.doc, .docx) documents into exact, A4-ready PDF files.',
        icon: 'fa-file-word', color: 'bg-blue',
        accept: '.doc,.docx', multiple: false, badges: ['DOC', 'DOCX']
    },
    'excel-to-pdf': {
        title: 'Excel to PDF',
        desc: 'Turn Excel spreadsheets (.xlsx, .xls, .csv) into crisp PDF reports.',
        icon: 'fa-file-excel', color: 'bg-green',
        accept: '.xls,.xlsx,.csv', multiple: false, badges: ['XLS', 'XLSX', 'CSV']
    },
    'ppt-to-pdf': {
        title: 'PPT to PDF',
        desc: 'Convert PowerPoint slides (.ppt, .pptx) into pixel-perfect PDF presentations.',
        icon: 'fa-file-powerpoint', color: 'bg-orange',
        accept: '.ppt,.pptx', multiple: false, badges: ['PPT', 'PPTX']
    },
    'jpg-to-pdf': {
        title: 'JPG to PDF',
        desc: 'Combine one or more JPG/PNG images into a single PDF document.',
        icon: 'fa-file-image', color: 'bg-red',
        accept: 'image/jpeg,image/png,image/webp', multiple: true, badges: ['JPG', 'PNG', 'WEBP']
    },
    'html-to-pdf': {
        title: 'HTML to PDF',
        desc: 'Convert saved HTML web pages into printable PDF documents.',
        icon: 'fa-code', color: 'bg-cyan',
        accept: '.html,.htm,.txt', multiple: false, badges: ['HTML', 'HTM', 'TXT']
    },
    'pdf-to-word': {
        title: 'PDF to Word',
        desc: 'Convert PDF pages into exact-layout Word (.doc) documents (page-as-image).',
        icon: 'fa-file-word', color: 'bg-blue',
        accept: 'application/pdf', multiple: false, badges: ['PDF → DOC']
    },
    'pdf-to-jpg': {
        title: 'PDF to JPG',
        desc: 'Render every PDF page as a high-quality JPG image (ZIP for multi-page).',
        icon: 'fa-image', color: 'bg-red',
        accept: 'application/pdf', multiple: false, badges: ['PDF → JPG']
    },
    'pdf-to-png': {
        title: 'PDF to PNG',
        desc: 'Render every PDF page as a crisp, lossless PNG image.',
        icon: 'fa-file-image', color: 'bg-cyan',
        accept: 'application/pdf', multiple: false, badges: ['PDF → PNG']
    },
    'pdf-to-excel': {
        title: 'PDF to Excel',
        desc: 'Extract text and tabular lines from a PDF into an XLSX spreadsheet.',
        icon: 'fa-table', color: 'bg-green',
        accept: 'application/pdf', multiple: false, badges: ['PDF → XLSX']
    },
    'pdf-to-ppt': {
        title: 'PDF to PPT',
        desc: 'Convert each PDF page into a slide inside a PowerPoint (.pptx) file.',
        icon: 'fa-file-powerpoint', color: 'bg-orange',
        accept: 'application/pdf', multiple: false, badges: ['PDF → PPTX']
    },
    'pdf-to-text': {
        title: 'PDF to Text',
        desc: 'Extract plain, readable text (.txt) from any PDF file.',
        icon: 'fa-file-lines', color: 'bg-indigo',
        accept: 'application/pdf', multiple: false, badges: ['PDF → TXT']
    },
    'merge-pdf': {
        title: 'Merge PDF',
        desc: 'Select multiple PDF files and combine them into one ordered document.',
        icon: 'fa-object-group', color: 'bg-purple',
        accept: 'application/pdf', multiple: true, badges: ['PDF (Multiple)']
    },
    'split-pdf': {
        title: 'Split PDF',
        desc: 'Split a PDF into individual pages downloaded as a ZIP archive.',
        icon: 'fa-scissors', color: 'bg-indigo',
        accept: 'application/pdf', multiple: false, badges: ['PDF']
    },
    'compress-pdf': {
        title: 'Compress PDF',
        desc: 'Optimize and re-save your PDF with object stream compression.',
        icon: 'fa-compress', color: 'bg-teal',
        accept: 'application/pdf', multiple: false, badges: ['PDF']
    },
    'rotate-pdf': {
        title: 'Rotate PDF',
        desc: 'Rotate all pages in a PDF file by 90 degrees clockwise.',
        icon: 'fa-rotate-right', color: 'bg-amber',
        accept: 'application/pdf', multiple: false, badges: ['PDF']
    },
    'watermark-pdf': {
        title: 'Watermark PDF',
        desc: 'Stamp a diagonal text watermark across every page of your PDF.',
        icon: 'fa-stamp', color: 'bg-pink',
        accept: 'application/pdf', multiple: false, badges: ['PDF']
    },
    'protect-pdf': {
        title: 'Protect PDF',
        desc: 'Add a confidential watermark stamp to protect your PDF.',
        icon: 'fa-lock', color: 'bg-emerald',
        accept: 'application/pdf', multiple: false, badges: ['PDF']
    },
    'resume-builder': {
        title: 'Resume Builder',
        desc: 'Upload a .doc, .docx, or .txt resume to export as a clean PDF.',
        icon: 'fa-id-card', color: 'bg-blue',
        accept: '.doc,.docx,.txt', multiple: false, badges: ['DOC', 'DOCX', 'TXT']
    }
};

// Dropzone Progress Bar Helpers
function showProgress(label = 'Converting...', percent = null) {
    const wrap = document.getElementById('progressWrap');
    const bar = document.getElementById('progressBar');
    const lbl = document.getElementById('progressLabel');
    const pct = document.getElementById('progressPercent');
    if (!wrap || !bar) return;

    wrap.classList.remove('hidden');
    requestAnimationFrame(() => wrap.classList.add('active'));
    if (lbl) lbl.textContent = label;

    if (percent === null) {
        bar.classList.add('indeterminate');
        if (pct) pct.textContent = '';
    } else {
        bar.classList.remove('indeterminate');
        const clamped = Math.max(0, Math.min(100, Math.round(percent)));
        bar.style.width = `${clamped}%`;
        if (pct) pct.textContent = `${clamped}%`;
    }
}

function hideProgress() {
    const wrap = document.getElementById('progressWrap');
    const bar = document.getElementById('progressBar');
    if (!wrap) return;

    wrap.classList.remove('active');
    setTimeout(() => {
        wrap.classList.add('hidden');
        if (bar) {
            bar.classList.remove('indeterminate');
            bar.style.width = '0%';
        }
    }, 220);
}

// Tools routed through your Node.js -> Gotenberg/LibreOffice backend
const SERVER_TOOLS = [
    'word-to-pdf',
    'excel-to-pdf',
    'ppt-to-pdf',
    'html-to-pdf',
    'resume-builder'
];

const API_URL = '/api/convert';
const DEFAULT_TITLE = 'PDF HubNest — Free Online PDF Converter, Merger, Compressor & Editor (18 Tools)';

document.addEventListener('DOMContentLoaded', () => {
    const homeView = document.getElementById('homeView');
    const workspaceView = document.getElementById('workspaceView');
    const backBtn = document.getElementById('backToToolsBtn');
    const homeLogo = document.getElementById('homeLogo');
    const navHome = document.getElementById('navHome');
    const navTools = document.getElementById('navTools');
    const allToolsMenu = document.getElementById('allToolsMenu');

    const wsIcon = document.getElementById('wsIcon');
    const wsTitle = document.getElementById('wsTitle');
    const wsDesc = document.getElementById('wsDesc');
    const wsDropTitle = document.getElementById('wsDropTitle');
    const wsFormats = document.getElementById('wsFormats');

    const dropzone = document.getElementById('dropzone');
    const fileInput = document.getElementById('fileInput');
    const selectBtn = document.getElementById('selectBtn');
    const fileStatus = document.getElementById('fileStatus');
    const actionBar = document.getElementById('actionBar');
    const clearFileBtn = document.getElementById('clearFileBtn');
    const convertBtn = document.getElementById('convertBtn');

    const tabs = document.querySelectorAll('.tab-btn');
    const cards = document.querySelectorAll('.tool-card');
    const menuBtn = document.getElementById('menuBtn');
    const nav = document.getElementById('mainNav');

    let currentTool = null;
    let selectedFiles = [];

    const downloadBlob = (blob, filename) => {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
    };

    const readAsDataURL = (file) => new Promise((res, rej) => {
        const reader = new FileReader();
        reader.onload = () => res(reader.result);
        reader.onerror = rej;
        reader.readAsDataURL(file);
    });

    const baseName = (filename) => filename.replace(/\.[^.]+$/, '');

    const formatBytes = (bytes) => {
        if (!bytes) return '0 B';
        const units = ['B', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(1024));
        return `${(bytes / Math.pow(1024, i)).toFixed(i === 0 ? 0 : 1)} ${units[i]}`;
    };

    const extractPdfPagesText = async (file) => {
        const data = new Uint8Array(await file.arrayBuffer());
        const pdf = await pdfjsLib.getDocument({ data }).promise;
        const pages = [];
        for (let i = 1; i <= pdf.numPages; i++) {
            showProgress(`Reading page ${i} of ${pdf.numPages}...`, (i / pdf.numPages) * 100);
            const page = await pdf.getPage(i);
            const content = await page.getTextContent();
            const text = content.items.map(item => item.str).join(' ');
            pages.push(text);
        }
        return pages;
    };

    const renderPdfToImages = async (file, mimeType = 'image/jpeg', scale = 2) => {
        const data = new Uint8Array(await file.arrayBuffer());
        const pdf = await pdfjsLib.getDocument({ data }).promise;
        const images = [];
        for (let i = 1; i <= pdf.numPages; i++) {
            showProgress(`Rendering page ${i} of ${pdf.numPages}...`, (i / pdf.numPages) * 100);
            const page = await pdf.getPage(i);
            const viewport = page.getViewport({ scale });
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            canvas.width = viewport.width;
            canvas.height = viewport.height;
            await page.render({ canvasContext: ctx, viewport }).promise;
            images.push(canvas.toDataURL(mimeType, 0.92));
        }
        return images;
    };

    if (menuBtn && nav) {
        menuBtn.addEventListener('click', () => nav.classList.toggle('open'));
    }

    // Mega-menu toggle (works on both desktop click and mobile tap)
    if (allToolsMenu && navTools) {
        navTools.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            const isOpen = allToolsMenu.classList.toggle('open');
            navTools.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        });
        document.addEventListener('click', (e) => {
            if (!allToolsMenu.contains(e.target)) {
                allToolsMenu.classList.remove('open');
                navTools.setAttribute('aria-expanded', 'false');
            }
        });
    }

    const openTool = (toolKey) => {
        const cfg = TOOL_CONFIG[toolKey];
        if (!cfg) return;
        currentTool = toolKey;

        // SEO: dynamic page title and clean URL path per tool
        document.title = `${cfg.title} — Free Online Tool | PDF HubNest`;
        window.history.replaceState(null, '', `/${toolKey}`);

        wsIcon.className = `tool-icon workspace-ico ${cfg.color}`;
        wsIcon.innerHTML = `<i class="fa-solid ${cfg.icon}"></i>`;
        wsTitle.textContent = cfg.title;
        wsDesc.textContent = cfg.desc;
        wsDropTitle.textContent = `Upload file${cfg.multiple ? 's' : ''} for ${cfg.title}`;
        fileInput.accept = cfg.accept;
        fileInput.multiple = cfg.multiple;
        wsFormats.innerHTML = cfg.badges.map(b => `<span class="badge-fmt">${b}</span>`).join('');

        selectedFiles = [];
        fileInput.value = '';
        fileStatus.textContent = '';
        hideProgress();
        actionBar.classList.add('hidden');

        homeView.classList.add('hidden');
        workspaceView.classList.remove('hidden');
        window.scrollTo({ top: 0, behavior: 'smooth' });

        // Pre-warm Gotenberg in the background when opening a server-side tool
        if (SERVER_TOOLS.includes(toolKey)) {
            fetch('/api/health').catch(() => {});
        }
    };

    const goHome = (e) => {
        if (e) e.preventDefault();

        // SEO: restore default homepage title and clean root URL
        document.title = DEFAULT_TITLE;
        window.history.replaceState(null, '', '/');

        hideProgress();
        workspaceView.classList.add('hidden');
        homeView.classList.remove('hidden');
        if (nav) nav.classList.remove('open');
        if (allToolsMenu) allToolsMenu.classList.remove('open');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

   // Lightning overlay element (created once)
    let lightningOverlay = document.getElementById('lightningOverlay');
    if (!lightningOverlay) {
        lightningOverlay = document.createElement('div');
        lightningOverlay.id = 'lightningOverlay';
        document.body.appendChild(lightningOverlay);
    }

    const triggerLightning = (event, targetEl, onFinish) => {
        const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduced) {
            onFinish();
            return;
        }

        // Origin of the flash = exact click coordinates
        const x = event && event.clientX ? `${event.clientX}px` : '50%';
        const y = event && event.clientY ? `${event.clientY}px` : '50%';
        lightningOverlay.style.setProperty('--lx', x);
        lightningOverlay.style.setProperty('--ly', y);

        if (targetEl) targetEl.classList.add('lightning-hit');
        lightningOverlay.classList.remove('strike');
        void lightningOverlay.offsetWidth; // restart animation cleanly
        lightningOverlay.classList.add('strike');

        setTimeout(() => {
            if (targetEl) targetEl.classList.remove('lightning-hit');
            onFinish();
        }, 210);
    };

    // Open each tool card with a lightning transition (same tab for smooth animation)
    cards.forEach(card => card.addEventListener('click', (e) => {
        e.preventDefault();
        const toolKey = card.dataset.tool;
        triggerLightning(e, card, () => {
            openTool(toolKey);
            workspaceView.classList.remove('lightning-enter');
            void workspaceView.offsetWidth;
            workspaceView.classList.add('lightning-enter');
        });
    }));

    // Also add lightning transition when clicking tools in the "All PDF Tools" mega menu
    document.querySelectorAll('.mega-col a').forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href') || '';
            const slug = href.replace(/^\/+|\/+$/g, '');
            if (!TOOL_CONFIG[slug]) return;
            e.preventDefault();
            if (allToolsMenu) allToolsMenu.classList.remove('open');
            triggerLightning(e, null, () => {
                openTool(slug);
                workspaceView.classList.remove('lightning-enter');
                void workspaceView.offsetWidth;
                workspaceView.classList.add('lightning-enter');
            });
        });
    });
    if (backBtn) backBtn.addEventListener('click', goHome);
    if (homeLogo) homeLogo.addEventListener('click', goHome);
    if (navHome) navHome.addEventListener('click', goHome);

    // Auto-open tool from clean URL path (e.g. /word-to-pdf) or legacy #hash
    const pathSlug = window.location.pathname.replace(/^\/+|\/+$/g, '');
    const initialHash = window.location.hash.replace('#', '');
    if (TOOL_CONFIG[pathSlug]) {
        openTool(pathSlug);
    } else if (TOOL_CONFIG[initialHash]) {
        openTool(initialHash);
    }

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            const filter = tab.dataset.filter;
            cards.forEach(card => {
                card.classList.toggle('hidden', filter !== 'all' && card.dataset.category !== filter);
            });
        });
    });

    selectBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        fileInput.click();
    });
    dropzone.addEventListener('click', () => fileInput.click());

    const handleFiles = (files) => {
        if (!files || !files.length) return;
        selectedFiles = Array.from(files);
        const summary = selectedFiles.map(f => `${f.name} (${formatBytes(f.size)})`).join(', ');
        fileStatus.textContent = `Ready (${selectedFiles.length}): ${summary}`;
        hideProgress();
        actionBar.classList.remove('hidden');
    };

    fileInput.addEventListener('change', (e) => handleFiles(e.target.files));

    ['dragover', 'dragenter'].forEach(ev => {
        dropzone.addEventListener(ev, (e) => {
            e.preventDefault();
            dropzone.classList.add('dragover');
        });
    });
    ['dragleave', 'drop'].forEach(ev => {
        dropzone.addEventListener(ev, (e) => {
            e.preventDefault();
            dropzone.classList.remove('dragover');
        });
    });
    dropzone.addEventListener('drop', (e) => handleFiles(e.dataTransfer.files));

    clearFileBtn.addEventListener('click', () => {
        selectedFiles = [];
        fileInput.value = '';
        fileStatus.textContent = '';
        hideProgress();
        actionBar.classList.add('hidden');
    });

    convertBtn.addEventListener('click', async () => {
        if (!selectedFiles.length || !currentTool) return;

        convertBtn.disabled = true;
        const first = selectedFiles[0];
        const outBase = baseName(first.name);

        try {
            // A. SERVER-SIDE EXACT CONVERSION (Gotenberg / LibreOffice)
            if (SERVER_TOOLS.includes(currentTool)) {
                fileStatus.innerHTML = '<span class="status-spinner"></span>Converting via LibreOffice engine...';
                showProgress('Waking server & converting...', null);

                const formData = new FormData();
                formData.append('file', first);

                const res = await fetch(API_URL, { method: 'POST', body: formData });
                if (!res.ok) {
                    const msg = await res.text();
                    throw new Error(msg || `Server returned status ${res.status}`);
                }
                const pdfBlob = await res.blob();
                downloadBlob(pdfBlob, `${outBase}.pdf`);
                showProgress('Done!', 100);
                fileStatus.textContent = 'Done! Your converted PDF has been downloaded.';
                return;
            }

            // B. CLIENT-SIDE TOOLS
            fileStatus.innerHTML = '<span class="status-spinner"></span>Processing your file...';
            showProgress('Processing file...', null);
            const { PDFDocument, rgb, degrees, StandardFonts } = window.PDFLib;

            if (currentTool === 'pdf-to-jpg' || currentTool === 'pdf-to-png') {
                const isPng = currentTool === 'pdf-to-png';
                const ext = isPng ? 'png' : 'jpg';
                const mime = isPng ? 'image/png' : 'image/jpeg';
                const images = await renderPdfToImages(first, mime, 2);

                if (images.length === 1) {
                    const blob = await (await fetch(images[0])).blob();
                    downloadBlob(blob, `${outBase}.${ext}`);
                } else {
                    showProgress('Packaging ZIP archive...', 95);
                    const zip = new JSZip();
                    for (let i = 0; i < images.length; i++) {
                        const base64 = images[i].split(',')[1];
                        zip.file(`${outBase}-page-${i + 1}.${ext}`, base64, { base64: true });
                    }
                    const zipBlob = await zip.generateAsync({ type: 'blob' });
                    downloadBlob(zipBlob, `${outBase}-${ext}-pages.zip`);
                }
            }
            else if (currentTool === 'pdf-to-text') {
                const pages = await extractPdfPagesText(first);
                const fullText = pages.map((t, i) => `--- Page ${i + 1} ---\n${t}`).join('\n\n');
                downloadBlob(new Blob([fullText], { type: 'text/plain;charset=utf-8' }), `${outBase}.txt`);
            }
            else if (currentTool === 'pdf-to-word') {
                // Render every PDF page as compressed JPEG at exact original width & height inside Word (.doc)
                fileStatus.innerHTML = '<span class="status-spinner"></span>Rendering PDF pages at exact original size...';
                const data = new Uint8Array(await first.arrayBuffer());
                const pdf = await pdfjsLib.getDocument({ data }).promise;

                const pageBlocks = [];
                for (let i = 1; i <= pdf.numPages; i++) {
                    showProgress(`Processing page ${i} of ${pdf.numPages}...`, (i / pdf.numPages) * 100);
                    const page = await pdf.getPage(i);
                    const baseVp = page.getViewport({ scale: 1.0 });
                    const widthIn = (baseVp.width / 72).toFixed(4);
                    const heightIn = (baseVp.height / 72).toFixed(4);

                    const vp = page.getViewport({ scale: 2.0 });
                    const canvas = document.createElement('canvas');
                    const ctx = canvas.getContext('2d');
                    canvas.width = vp.width;
                    canvas.height = vp.height;
                    ctx.fillStyle = '#ffffff';
                    ctx.fillRect(0, 0, canvas.width, canvas.height);
                    await page.render({ canvasContext: ctx, viewport: vp }).promise;

                    const imgData = canvas.toDataURL('image/jpeg', 0.90);
                    pageBlocks.push({ imgData, widthIn, heightIn });
                }

                const firstPage = pageBlocks[0];
                const body = pageBlocks.map((p, i) => `
                    <p style="margin: 0; padding: 0; line-height: 0; page-break-after: ${i < pageBlocks.length - 1 ? 'always' : 'auto'};">
                        <img src="${p.imgData}" width="${Math.round(p.widthIn * 96)}" height="${Math.round(p.heightIn * 96)}" style="width: ${p.widthIn}in; height: ${p.heightIn}in; display: block;" alt="Page ${i + 1}" />
                    </p>
                `).join('');

                const wordHtml = `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">
<head>
<meta charset="utf-8">
<title>${outBase}</title>
<style>
  @page Section1 {
    size: ${firstPage.widthIn}in ${firstPage.heightIn}in;
    margin: 0in;
  }
  div.Section1 { page: Section1; margin: 0; padding: 0; }
  html, body { margin: 0; padding: 0; background: #ffffff; }
</style>
</head>
<body><div class="Section1">${body}</div></body>
</html>`;

                downloadBlob(new Blob(['\ufeff', wordHtml], { type: 'application/msword' }), `${outBase}.doc`);
            }
            else if (currentTool === 'pdf-to-excel') {
                const pages = await extractPdfPagesText(first);
                const rows = [['Page', 'Content']];
                pages.forEach((t, i) => rows.push([`Page ${i + 1}`, t]));
                const wb = XLSX.utils.book_new();
                const ws = XLSX.utils.aoa_to_sheet(rows);
                XLSX.utils.book_append_sheet(wb, ws, 'Extracted PDF');
                XLSX.writeFile(wb, `${outBase}.xlsx`);
            }
            else if (currentTool === 'pdf-to-ppt') {
                const images = await renderPdfToImages(first, 'image/jpeg', 1.8);
                showProgress('Building PowerPoint slides...', 92);
                const pptx = new PptxGenJS();
                images.forEach(imgData => {
                    const slide = pptx.addSlide();
                    slide.addImage({ data: imgData, x: 0, y: 0, w: '100%', h: '100%' });
                });
                await pptx.writeFile({ fileName: `${outBase}.pptx` });
            }
            else if (currentTool === 'jpg-to-pdf') {
                const { jsPDF } = window.jspdf;
                const doc = new jsPDF({ unit: 'pt', format: 'a4' });
                const pageW = doc.internal.pageSize.getWidth();
                const pageH = doc.internal.pageSize.getHeight();

                for (let i = 0; i < selectedFiles.length; i++) {
                    showProgress(`Adding image ${i + 1} of ${selectedFiles.length}...`, ((i + 1) / selectedFiles.length) * 100);
                    if (i > 0) doc.addPage();
                    const dataUrl = await readAsDataURL(selectedFiles[i]);
                    const img = new Image();
                    await new Promise((resolve, reject) => {
                        img.onload = resolve;
                        img.onerror = reject;
                        img.src = dataUrl;
                    });
                    const ratio = Math.min((pageW - 40) / img.width, (pageH - 40) / img.height);
                    const w = img.width * ratio;
                    const h = img.height * ratio;
                    const fmt = selectedFiles[i].type.includes('png') ? 'PNG' : 'JPEG';
                    doc.addImage(dataUrl, fmt, (pageW - w) / 2, (pageH - h) / 2, w, h);
                }
                doc.save('images-converted.pdf');
            }
            else if (currentTool === 'merge-pdf') {
                if (selectedFiles.length < 2) throw new Error('Please select at least 2 PDF files to merge.');
                const merged = await PDFDocument.create();
                for (let i = 0; i < selectedFiles.length; i++) {
                    showProgress(`Merging file ${i + 1} of ${selectedFiles.length}...`, ((i + 1) / selectedFiles.length) * 100);
                    const bytes = await selectedFiles[i].arrayBuffer();
                    const pdf = await PDFDocument.load(bytes);
                    const copied = await merged.copyPages(pdf, pdf.getPageIndices());
                    copied.forEach(p => merged.addPage(p));
                }
                const out = await merged.save();
                downloadBlob(new Blob([out], { type: 'application/pdf' }), 'merged.pdf');
            }
            else if (currentTool === 'split-pdf') {
                const bytes = await first.arrayBuffer();
                const src = await PDFDocument.load(bytes);
                const indices = src.getPageIndices();
                const zip = new JSZip();
                for (let idx = 0; idx < indices.length; idx++) {
                    const i = indices[idx];
                    showProgress(`Splitting page ${i + 1} of ${indices.length}...`, ((idx + 1) / indices.length) * 100);
                    const single = await PDFDocument.create();
                    const [page] = await single.copyPages(src, [i]);
                    single.addPage(page);
                    const out = await single.save();
                    zip.file(`page-${i + 1}.pdf`, out);
                }
                const zipBlob = await zip.generateAsync({ type: 'blob' });
                downloadBlob(zipBlob, `${outBase}-split.zip`);
            }
            else if (currentTool === 'rotate-pdf') {
                const bytes = await first.arrayBuffer();
                const pdf = await PDFDocument.load(bytes);
                pdf.getPages().forEach(p => p.setRotation(degrees((p.getRotation().angle + 90) % 360)));
                const out = await pdf.save();
                downloadBlob(new Blob([out], { type: 'application/pdf' }), `${outBase}-rotated.pdf`);
            }
            else if (currentTool === 'watermark-pdf' || currentTool === 'protect-pdf') {
                const wmText = currentTool === 'protect-pdf'
                    ? 'CONFIDENTIAL'
                    : (prompt('Enter watermark text:', 'PDF HubNest') || 'PDF HubNest');
                const bytes = await first.arrayBuffer();
                const pdf = await PDFDocument.load(bytes);
                const font = await pdf.embedFont(StandardFonts.HelveticaBold);
                pdf.getPages().forEach(p => {
                    const { width, height } = p.getSize();
                    p.drawText(wmText, {
                        x: width * 0.2,
                        y: height * 0.45,
                        size: 42,
                        font,
                        color: rgb(0.6, 0.6, 0.6),
                        opacity: 0.3,
                        rotate: degrees(45)
                    });
                });
                const out = await pdf.save();
                downloadBlob(new Blob([out], { type: 'application/pdf' }), `${outBase}-${currentTool}.pdf`);
            }
            else if (currentTool === 'compress-pdf') {
                const bytes = await first.arrayBuffer();
                const pdf = await PDFDocument.load(bytes);
                const out = await pdf.save({ useObjectStreams: true });
                downloadBlob(new Blob([out], { type: 'application/pdf' }), `${outBase}-compressed.pdf`);
            }

            showProgress('Done!', 100);
            fileStatus.textContent = 'Done! Your download has started.';
        } catch (err) {
            console.error(err);
            showProgress('Error during conversion', 0);
            fileStatus.textContent = `Error: ${err.message || 'Could not process this file.'}`;
        } finally {
            convertBtn.disabled = false;
            setTimeout(hideProgress, 800);
        }
    });
});

// Live Tool Search Filter
(function initToolSearch() {
    const input = document.getElementById('toolSearch');
    if (!input) return;

    input.addEventListener('input', () => {
        const q = input.value.trim().toLowerCase();
        document.querySelectorAll('.tool-card').forEach(card => {
            const text = card.textContent.toLowerCase();
            card.style.display = text.includes(q) ? '' : 'none';
        });
    });
})();

// Dark Mode Theme Toggle
(function initThemeToggle() {
    const btn = document.getElementById('themeToggle');
    const icon = document.getElementById('themeIcon');
    if (!btn) return;

    function syncIcon() {
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        if (icon) {
            icon.className = isDark ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
        }
        btn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
        btn.title = isDark ? 'Switch to light mode' : 'Switch to dark mode';
    }

    syncIcon();

    btn.addEventListener('click', () => {
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        const next = isDark ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem('hubnest-theme', next);
        syncIcon();
    });
})();
// =====================================================
// Modern Scroll-Reveal & Sticky Header Transitions
// =====================================================
(function initModernMotion() {
    // 1. Sticky header shadow when scrolling
    const header = document.querySelector('header');
    if (header) {
        const onScroll = () => {
            header.classList.toggle('scrolled', window.scrollY > 12);
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
    }

    // 2. Staggered reveal on tool cards, guide steps, FAQ items & footer
    const targets = document.querySelectorAll('.tool-card, .seo-card, .step-box, .faq-item, .ad-wrap');
    if (!targets.length) return;

    targets.forEach((el, idx) => {
        el.classList.add('reveal');
        // Fast staggered delay for cards so they cascade smoothly
        if (el.classList.contains('tool-card')) {
            el.style.transitionDelay = `${Math.min((idx % 4) * 55, 220)}ms`;
        } else if (el.classList.contains('step-box')) {
            el.style.transitionDelay = `${(idx % 3) * 80}ms`;
        }
    });

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });

        targets.forEach(el => observer.observe(el));
    } else {
        targets.forEach(el => el.classList.add('is-visible'));
    }
})();
// =====================================================
// PEAK MODERN MOTION — Scroll Bar, Card Spotlight & Ripples
// =====================================================
(function initPeakMotion() {
    // 1. Top Scroll-Progress Bar
    let progressBar = document.getElementById('scrollProgress');
    if (!progressBar) {
        progressBar = document.createElement('div');
        progressBar.id = 'scrollProgress';
        document.body.prepend(progressBar);
    }
    const updateScrollBar = () => {
        const doc = document.documentElement;
        const max = doc.scrollHeight - doc.clientHeight;
        const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
        progressBar.style.width = `${Math.min(100, Math.max(0, pct))}%`;
    };
    window.addEventListener('scroll', updateScrollBar, { passive: true });
    updateScrollBar();

    // 2. Cursor-Following Spotlight & Subtle 3D Tilt on Tool Cards
    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reducedMotion) {
        document.querySelectorAll('.tool-card').forEach(card => {
            card.addEventListener('pointermove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                card.style.setProperty('--mx', `${x}px`);
                card.style.setProperty('--my', `${y}px`);

                const rx = ((y / rect.height) - 0.5) * -4;
                const ry = ((x / rect.width) - 0.5) * 4;
                card.style.transform = `perspective(700px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-5px)`;
            });

            card.addEventListener('pointerleave', () => {
                card.style.transform = '';
            });
        });
    }

    // 3. Tactile Click Ripple on Primary Buttons & Tabs
    document.addEventListener('click', (e) => {
        const btn = e.target.closest('.btn-select, .btn-convert, .tab-btn');
        if (!btn) return;
        const rect = btn.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const ripple = document.createElement('span');
        ripple.className = 'hubnest-ripple';
        ripple.style.width = ripple.style.height = `${size}px`;
        ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
        ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
        btn.appendChild(ripple);
        setTimeout(() => ripple.remove(), 580);
    });
})();