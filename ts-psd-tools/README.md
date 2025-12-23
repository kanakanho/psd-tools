# @psd-tools/core

TypeScript/Node.js library for reading and manipulating Adobe Photoshop PSD files. This is an ESM-native port of the Python [psd-tools](https://github.com/psd-tools/psd-tools) library.

## Features

### Currently Supported

* ✅ Read PSD/PSB file structure
* ✅ Parse file header (dimensions, color mode, bit depth)
* ✅ ESM-first architecture
* ✅ Full TypeScript support with type definitions
* ✅ Binary data parsing utilities

### In Development

* 🚧 Layer and mask information parsing
* 🚧 Image resources parsing
* 🚧 Layer tree reconstruction
* 🚧 Tagged blocks system
* 🚧 Channel data access

### Future Plans

* 📋 Layer compositing/rendering
* 📋 Layer manipulation (add, remove, modify)
* 📋 Text layer support
* 📋 Effects and adjustments
* 📋 Writing/saving PSD files

## Installation

```bash
npm install @psd-tools/core
```

## Usage

### Basic Example

```typescript
import { PSDImage } from '@psd-tools/core';

// Open a PSD file
const psd = await PSDImage.open('example.psd');

// Get basic information
console.log(`Size: ${psd.width}x${psd.height}`);
console.log(`Color mode: ${psd.colorModeName}`);
console.log(`Bit depth: ${psd.depth}`);
console.log(`Channels: ${psd.channels}`);

// Get all info at once
const info = psd.info();
console.log(info);
```

### Working with Buffers

```typescript
import { PSDImage } from '@psd-tools/core';
import { readFile } from 'fs/promises';

// Read from buffer
const buffer = await readFile('example.psd');
const psd = PSDImage.fromBuffer(buffer);
console.log(psd.toString());
```

### Low-Level Access

For advanced users who need direct access to the binary structures:

```typescript
import { PSD, FileHeader, BinaryReader } from '@psd-tools/core';

// Direct PSD parsing
const psd = await PSD.open('example.psd');

// Access header directly
console.log(psd.header.width);
console.log(psd.header.colorMode);

// Manual parsing with BinaryReader
import { readFile } from 'fs/promises';
const buffer = await readFile('example.psd');
const reader = new BinaryReader(buffer);
const header = FileHeader.read(reader);
```

## API Reference

### PSDImage

Main high-level API class for working with PSD files.

**Properties:**
- `width: number` - Image width in pixels
- `height: number` - Image height in pixels
- `depth: number` - Bit depth per channel (8, 16, or 32)
- `channels: number` - Number of channels
- `colorMode: ColorMode` - Color mode enum value
- `colorModeName: string` - Color mode as string
- `isPSB: boolean` - Whether this is a PSB (large document) file
- `version: number` - File format version (1 for PSD, 2 for PSB)

**Methods:**
- `static open(filePath: string): Promise<PSDImage>` - Open a PSD file
- `static fromBuffer(buffer: Buffer): PSDImage` - Parse from buffer
- `info(): PSDInfo` - Get file information
- `toString(): string` - Get string representation

### Constants

```typescript
import { ColorMode, BlendMode, Compression } from '@psd-tools/core';

// Color modes
ColorMode.RGB
ColorMode.CMYK
ColorMode.GRAYSCALE
// ... and more

// Blend modes
BlendMode.NORMAL
BlendMode.MULTIPLY
BlendMode.SCREEN
// ... and more
```

## Architecture

This library follows the same two-layer architecture as the Python version:

1. **Low-level layer** (`psd/` directory): Direct binary parsing following Adobe's PSD specification
2. **High-level API** (`api/` directory): User-friendly interface with convenient methods

### File Structure

```
src/
├── api/           # High-level user API
│   └── PSDImage.ts
├── psd/           # Low-level binary structures
│   ├── FileHeader.ts
│   └── PSD.ts
├── utils/         # Utility classes
│   └── BinaryReader.ts
├── constants.ts   # Enums and constants
└── index.ts       # Main exports
```

## Requirements

- Node.js >= 18.0.0
- TypeScript >= 5.3 (for development)

## Development

```bash
# Install dependencies
npm install

# Build the project
npm run build

# Run tests
npm test

# Lint
npm run lint

# Format code
npm run format

# Watch mode
npm run watch
```

## Comparison with Python Version

This TypeScript port aims to provide similar functionality to the Python psd-tools library:

| Feature | Python psd-tools | @psd-tools/core |
|---------|-----------------|-----------------|
| Read PSD structure | ✅ | ✅ |
| Parse header | ✅ | ✅ |
| Layer tree | ✅ | 🚧 |
| Layer compositing | ✅ | 📋 |
| Write PSD | ✅ | 📋 |
| Text rendering | ❌ | 📋 |

Legend: ✅ Supported, 🚧 In Development, 📋 Planned, ❌ Not Supported

## Contributing

Contributions are welcome! This is an early-stage port with lots of room for improvement.

## License

MIT

## Acknowledgments

This library is a TypeScript port of [psd-tools](https://github.com/psd-tools/psd-tools) by Mikhail Korobov and Kota Yamaguchi. The architecture and implementation follow the Adobe PSD [file format specification](https://www.adobe.com/devnet-apps/photoshop/fileformatashtml/).

## Related Projects

- [psd-tools](https://github.com/psd-tools/psd-tools) - Original Python implementation
- [ag-psd](https://github.com/Agamnentzar/ag-psd) - Another TypeScript PSD parser
- [psd.js](https://github.com/meltingice/psd.js) - JavaScript PSD parser
