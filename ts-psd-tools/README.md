# @psd-tools/core

TypeScript/Node.js library for reading and manipulating Adobe Photoshop PSD files. This is an ESM-native port of the Python [psd-tools](https://github.com/psd-tools/psd-tools) library.

## Features

### Currently Supported

* ✅ Read PSD/PSB file structure
* ✅ Parse file header (dimensions, color mode, bit depth)
* ✅ Layer classes and properties (name, visibility, opacity, blend mode)
* ✅ Layer types (PixelLayer, Group, TypeLayer, ShapeLayer, etc.)
* ✅ Layer positioning and sizing
* ✅ Group/folder layers with children
* ✅ ESM-first architecture
* ✅ Full TypeScript support with type definitions
* ✅ Binary data parsing utilities

### In Development

* 🚧 Layer and mask information parsing from PSD files
* 🚧 Image resources parsing
* 🚧 Layer tree reconstruction from PSD structure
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

### Working with Layers

```typescript
import { Layer, PixelLayer, Group } from '@psd-tools/core';

// Create and manipulate layers
const layer = new PixelLayer({
  name: 'My Layer',
  left: 10,
  top: 20,
  right: 510,
  bottom: 320,
  opacity: 255,
  blendMode: BlendMode.NORMAL,
  flags: { visible: true },
});

// Access layer properties
console.log(layer.name);           // "My Layer"
console.log(layer.width);          // 500
console.log(layer.height);         // 300
console.log(layer.visible);        // true
console.log(layer.opacity);        // 255
console.log(layer.kind);           // "pixel"

// Modify layer properties
layer.name = 'Renamed Layer';
layer.opacity = 128;
layer.visible = false;

// Work with groups
const group = new Group({
  name: 'My Group',
  // ... other properties
}, undefined, [layer]);

for (const child of group) {
  console.log(child.name);
}

// Find layers by name
const found = group.findByName('My Layer');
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

### Layer

Base class for all layer types. Provides common layer properties and operations.

**Properties:**
- `name: string` - Layer name (read/write)
- `kind: string` - Layer type ('pixel', 'group', 'type', etc.)
- `visible: boolean` - Visibility flag (read/write)
- `opacity: number` - Opacity 0-255 (read/write)
- `blendMode: BlendMode` - Blend mode (read/write)
- `left: number` - Left coordinate (read/write)
- `top: number` - Top coordinate (read/write)
- `right: number` - Right coordinate (read-only)
- `bottom: number` - Bottom coordinate (read-only)
- `width: number` - Layer width (read-only)
- `height: number` - Layer height (read-only)
- `bbox: [number, number, number, number]` - Bounding box [left, top, right, bottom]
- `offset: [number, number]` - Position [left, top] (read/write)
- `size: [number, number]` - Dimensions [width, height]
- `parent: any` - Parent layer or group

**Methods:**
- `isVisible(): boolean` - Check visibility including parent visibility
- `isGroup(): boolean` - Check if layer is a group
- `toString(): string` - String representation

### Layer Types

- **`PixelLayer`** - Regular raster layer with pixel data
- **`Group`** - Folder/group containing child layers
  - Additional methods: `findByName(name)`, `descendants()`, `get(index)`
  - Iterable: `for (const child of group) { ... }`
- **`TypeLayer`** - Text layer with typography information
- **`ShapeLayer`** - Vector shape layer
- **`SmartObjectLayer`** - Embedded or linked smart object
- **`AdjustmentLayer`** - Non-destructive adjustment
- **`FillLayer`** - Solid color, gradient, or pattern fill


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
