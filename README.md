# C IDE - Fully Offline Version with Working Compiler

This is a complete offline version of the C Compiler IDE that works without an internet connection, including the actual C compiler powered by Clang/LLVM compiled to WebAssembly.

## Directory Structure

```
c_ide_offline/
├── index.html              # Main HTML file
├── README.md              # This file
├── assets/
│   ├── fonts/             # Local Inter font files (~1.3 MB)
│   │   ├── inter.css
│   │   ├── inter-400.ttf
│   │   ├── inter-500.ttf
│   │   ├── inter-600.ttf
│   │   └── inter-700.ttf
│   └── images/            # Local image assets
│       ├── intro-logo-up-bg.svg
│       └── favicon/       # Favicon files
├── browsercc/             # C Compiler WebAssembly files (~111 MB)
│   ├── index.js           # Main browsercc module
│   ├── clang.js           # Clang compiler loader
│   ├── clang.wasm         # Clang compiler (41 MB)
│   ├── lld.js             # LLD linker loader
│   ├── lld.wasm           # LLD linker (22 MB)
│   ├── sysroot.tar        # C standard library (27 MB)
│   ├── stdc++.h.pch       # Precompiled C++ header (18 MB)
│   └── index.d.ts         # TypeScript definitions
└── js/
    └── compiler.js        # Compiler integration code
```

## How to Use

**IMPORTANT**: Due to browser security restrictions with ES modules, you must run this from a local web server, not by opening the HTML file directly.

### Option 1: Using Python (Recommended)

```bash
# Navigate to the c_ide_offline directory
cd c_ide_offline

# Python 3
python3 -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000

# Then open http://localhost:8000 in your browser
```

### Option 2: Using Node.js

```bash
# Install http-server globally (one time)
npm install -g http-server

# Navigate to the c_ide_offline directory
cd c_ide_offline

# Start server
http-server -p 8000

# Then open http://localhost:8000 in your browser
```

### Option 3: Using VS Code Live Server

1. Install the "Live Server" extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"

## Using the IDE

1. **Write Code**: Edit the C code in the main editor textarea
2. **Compile & Run**: Click the "Run" button or press `Ctrl+Enter`
3. **View Output**: See compilation messages and results in the console panel
4. **Clear Console**: Click the trash icon in the console toolbar

### Example Code

The editor comes pre-loaded with example code. You can modify it or write your own C programs:

```c
#include <stdio.h>

int main() {
    printf("Hello, World!\n");
    return 0;
}
```

## Features

- **Fully Offline**: Everything runs locally, including the C compiler
- **Real C Compiler**: Uses Clang/LLVM compiled to WebAssembly (browsercc)
- **C17 Standard**: Full C17 language support
- **Standard Library**: Complete C standard library included
- **No Server Required**: Compiles directly in your browser
- **Complete Privacy**: Your code never leaves your machine
- **Clean UI**: Focused coding interface without distractions

## Technical Details

- **Compiler**: Clang/LLVM via browsercc@0.1.1
- **Architecture**: WebAssembly (WASM)
- **Fonts**: Inter font family (local TTF files)
- **Size**: ~112.6 MB total (mostly compiler files)
- **Module System**: ES6 modules

## Browser Compatibility

Requires a modern browser with WebAssembly support:
- Chrome/Edge 88+ ✓
- Firefox 87+ ✓
- Safari 14.1+ ✓

## Troubleshooting

**"Failed to load module" error:**
- Make sure you're running from a web server, not opening the file directly
- Check browser console for specific error messages

**Compilation takes a long time on first run:**
- The first compilation loads and initializes the WASM files (~111 MB)
- Subsequent compilations are much faster as files are cached

**"Compilation failed" message:**
- Check for C syntax errors in your code
- Ensure you have a `main()` function
- Review compiler output in the console

## File Sizes

- browsercc files: ~111 MB
- Fonts: ~1.3 MB
- HTML: ~324 KB
- JavaScript: ~6 KB
- Images: < 5 KB

**Total: ~112.6 MB**

## What's Included

### Compiler Stack (~111 MB)
- **Clang/LLVM** (clang.wasm) - Full C compiler
- **LLD Linker** (lld.wasm) - WebAssembly linker
- **C Standard Library** (sysroot.tar) - Complete libc
- **WASI Runtime** (browser_wasi_shim) - Execute compiled code

### Example Output

```
Compiling C code...
Running program...
Hello, C!
Numbers: 1 2 3 4 5
Sum: 15
Value: 42, Address: 0x12345
Hello, World!

Program exited with code: 0
```

## Credits

- **browsercc**: https://github.com/ktastr/browsercc
- **browser_wasi_shim**: https://github.com/bjorn3/browser_wasi_shim
- **Clang/LLVM**: https://clang.llvm.org/
- Original IDE design: PlayCode.io

---

A complete offline C development environment powered by WebAssembly

✅ **Fully functional** - Compiles and executes C code in your browser!
