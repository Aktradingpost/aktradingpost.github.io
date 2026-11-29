// NestlyTab v1.8.2 — User Guide: "Save as PDF / Print" button
document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('printGuideBtn');
    if (btn) {
        btn.addEventListener('click', () => window.print());
    }
});
