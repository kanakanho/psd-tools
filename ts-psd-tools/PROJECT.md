# TypeScript/Node.js PSD Tools Port

This directory contains a TypeScript/ESM port of the psd-tools Python library for reading and manipulating Adobe Photoshop PSD files.

## About This Port

This is a horizontal port (水平移植) of the core PSD reading and manipulation functionality from Python to TypeScript/Node.js/ESM. The goal is to provide similar functionality for JavaScript/TypeScript developers.

## Project Structure

```
ts-psd-tools/
├── src/
│   ├── api/            # High-level user API
│   ├── psd/            # Low-level PSD structures
│   ├── utils/          # Utility classes
│   ├── constants.ts    # Enums and constants
│   └── index.ts        # Main exports
├── tests/              # Unit tests
├── examples/           # Usage examples
├── package.json        # Project configuration
├── tsconfig.json       # TypeScript configuration
└── README.md           # Library documentation
```

## Getting Started

### Installation

```bash
cd ts-psd-tools
npm install
```

### Building

```bash
npm run build
```

### Running Examples

```bash
npm run build
node dist/examples/basic-usage.js
```

### Running Tests

```bash
npm test
```

## Current Status

This is an initial implementation that provides:

✅ **Completed:**
- Project structure and build configuration
- Binary reading utilities (BinaryReader)
- PSD file header parsing (FileHeader)
- Basic PSD structure (PSD class)
- High-level API (PSDImage class)
- TypeScript definitions
- Unit tests

🚧 **In Progress:**
- Layer and mask information parsing
- Image resources parsing
- Tagged blocks system
- Layer tree reconstruction

📋 **Planned:**
- Full layer support
- Image data parsing
- Compositing/rendering
- Writing PSD files

## Usage Example

```typescript
import { PSDImage } from '@psd-tools/core';

// Open a PSD file
const psd = await PSDImage.open('example.psd');

// Get file information
console.log(psd.width, psd.height);
console.log(psd.colorModeName);
console.log(psd.depth);
```

See the [library README](./README.md) for detailed documentation.

## Comparison with Python Version

This TypeScript port follows the same architecture as the Python version:

- **Low-level layer**: Binary structure parsing
- **High-level API**: User-friendly interface
- **Two-layer design**: Separation of concerns

The API is designed to feel natural in TypeScript while maintaining conceptual compatibility with the Python version.

## Contributing

This is an early-stage port. Contributions are welcome to:

- Complete the layer parsing implementation
- Add image data handling
- Implement compositing features
- Add more tests
- Improve documentation

## License

MIT (same as the Python psd-tools)

## Related

- Parent project: [psd-tools (Python)](../)
- PSD Format: [Adobe PSD Specification](https://www.adobe.com/devnet-apps/photoshop/fileformatashtml/)
