// Syntax highlighting for C code editor
// Uses Prism.js to highlight code in sync with textarea

// Wait for Prism to load
function initSyntaxHighlighting() {
    const textarea = document.querySelector('.shiki-editor-textarea');
    const highlightDiv = document.querySelector('.shiki-editor-highlight');
    const gutter = document.querySelector('.shiki-editor-gutter');

    if (!textarea || !highlightDiv) {
        console.error('Editor elements not found');
        return;
    }

    // Function to update syntax highlighting
    function updateHighlighting() {
        const code = textarea.value;

        // Escape HTML
        const escapedCode = code
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;');

        // Apply Prism highlighting if available
        if (window.Prism) {
            const highlighted = Prism.highlight(code, Prism.languages.c, 'c');
            highlightDiv.innerHTML = `<pre class="language-c"><code class="language-c">${highlighted}</code></pre>`;
        } else {
            // Fallback without highlighting
            highlightDiv.innerHTML = `<pre><code>${escapedCode}</code></pre>`;
        }
    }

    // Update highlighting on input
    textarea.addEventListener('input', updateHighlighting);
    textarea.addEventListener('keydown', () => {
        // Delay to ensure textarea value is updated
        setTimeout(updateHighlighting, 0);
    });

    // Sync scroll positions between textarea, highlight div, and gutter (line numbers)
    textarea.addEventListener('scroll', () => {
        highlightDiv.scrollTop = textarea.scrollTop;
        highlightDiv.scrollLeft = textarea.scrollLeft;

        // Sync gutter vertical scroll only (line numbers stay horizontally fixed)
        if (gutter) {
            gutter.scrollTop = textarea.scrollTop;
        }
    });

    // Initial highlighting
    updateHighlighting();

    console.log('Syntax highlighting initialized');
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSyntaxHighlighting);
} else {
    initSyntaxHighlighting();
}
