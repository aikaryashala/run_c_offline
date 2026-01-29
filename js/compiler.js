// C Compiler Integration using browsercc
// This module handles compiling and running C code in the browser

import { compile } from '../browsercc/index-c.js';
import { WASI, File, OpenFile, ConsoleStdout } from '../browsercc/browser_wasi_shim.js';

// Initialize the compiler
async function initCompiler() {
    try {
        console.log('browsercc compiler ready');
        updateStatus('C Compiler Ready');
        return true;
    } catch (error) {
        console.error('Failed to initialize compiler:', error);
        updateStatus('Failed to load compiler');
        return false;
    }
}

// Compile and run C code
async function compileAndRun(sourceCode) {
    try {
        updateStatus('Compiling...');
        updateConsole('Compiling C code...\n');

        // Compile the code
        const { module, compileOutput } = await compile({
            source: sourceCode,
            fileName: 'main.c',
            flags: ['-std=c17']
        });

        // Show compilation output
        if (compileOutput) {
            updateConsole(compileOutput + '\n');
        }

        if (!module) {
            updateStatus('Compilation failed');
            updateConsole('Compilation failed. See errors above.\n');
            return;
        }

        updateStatus('Running...');
        updateConsole('Running program...\n');

        // Set up WASI runtime to run the compiled code
        try {
            // Set up stdin (empty for now)
            const stdin = new Uint8Array(0);

            // Set up file descriptors with stdout/stderr handlers
            const fds = [
                new OpenFile(new File(stdin)),  // stdin
                new ConsoleStdout((data) => {   // stdout
                    const text = new TextDecoder().decode(data);
                    updateConsole(text);
                }),
                new ConsoleStdout((data) => {   // stderr
                    const text = new TextDecoder().decode(data);
                    updateConsole(text);
                }),
            ];

            // Create WASI instance
            const wasi = new WASI([], [], fds);

            // Instantiate and run the WebAssembly module
            const instance = await WebAssembly.instantiate(module, {
                wasi_snapshot_preview1: wasi.wasiImport,
            });

            // Run the program
            const exitCode = wasi.start(instance);

            updateConsole(`\nProgram exited with code: ${exitCode}\n`);
            updateStatus('Execution complete');
        } catch (runError) {
            console.error('Runtime error:', runError);
            updateConsole(`\nRuntime error: ${runError.message}\n`);
            updateStatus('Runtime error');
        }

    } catch (error) {
        console.error('Compilation error:', error);
        updateConsole(`Error: ${error.message}\n`);
        updateStatus('Error');
    }
}

// Update status indicator
function updateStatus(message) {
    const statusElement = document.querySelector('.pg-status-text');
    if (statusElement) {
        statusElement.textContent = message;
    }
}

// Update console output
function updateConsole(message) {
    const consoleElement = document.querySelector('.console-content');
    if (consoleElement) {
        // Remove empty state
        const emptyState = consoleElement.querySelector('.console-empty');
        if (emptyState) {
            emptyState.remove();
        }

        // Add message
        const messageDiv = document.createElement('div');
        messageDiv.className = 'console-message';
        messageDiv.style.cssText = 'padding: 4px 8px; font-family: monospace; white-space: pre-wrap; color: #fff;';
        messageDiv.textContent = message;
        consoleElement.appendChild(messageDiv);

        // Scroll to bottom
        consoleElement.scrollTop = consoleElement.scrollHeight;
    }
}

// Get code from editor
function getEditorCode() {
    const editorTextarea = document.querySelector('.shiki-editor-textarea');
    if (editorTextarea) {
        return editorTextarea.value;
    }
    return '';
}

// Setup event listeners
function setupEventListeners() {
    // Run button
    const runButtons = document.querySelectorAll('.pl-tool-btn');
    runButtons.forEach(button => {
        if (button.title === 'Run (Ctrl+Enter)' || button.title === 'Run') {
            button.addEventListener('click', async () => {
                const code = getEditorCode();
                if (code) {
                    await compileAndRun(code);
                } else {
                    updateConsole('No code to compile.\n');
                }
            });
        }
    });

    // Ctrl+Enter shortcut
    document.addEventListener('keydown', async (e) => {
        if (e.ctrlKey && e.key === 'Enter') {
            e.preventDefault();
            const code = getEditorCode();
            if (code) {
                await compileAndRun(code);
            }
        }
    });

    // Clear console button
    const clearButtons = document.querySelectorAll('.pl-tool-btn[title="Clear console"]');
    clearButtons.forEach(button => {
        button.addEventListener('click', () => {
            const consoleElement = document.querySelector('.console-content');
            if (consoleElement) {
                consoleElement.innerHTML = '<div class="console-empty" data-v-cb31b16b><span data-v-cb31b16b>Press</span><kbd data-v-cb31b16b>Ctrl</kbd>+<kbd data-v-cb31b16b>Enter</kbd><span data-v-cb31b16b>or click Run to execute code</span></div>';
            }
        });
    });
}

// Initialize when page loads
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', async () => {
        await initCompiler();
        setupEventListeners();
    });
} else {
    initCompiler().then(() => setupEventListeners());
}

// Export for debugging
window.compileAndRun = compileAndRun;
window.getEditorCode = getEditorCode;
