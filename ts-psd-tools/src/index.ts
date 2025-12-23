/**
 * @psd-tools/core - TypeScript library for reading and manipulating Adobe Photoshop PSD files
 * 
 * This is a TypeScript/ESM port of the Python psd-tools library.
 * It provides both low-level binary parsing and high-level user-friendly APIs.
 * 
 * Basic usage:
 * ```typescript
 * import { PSDImage } from '@psd-tools/core';
 * 
 * const psd = await PSDImage.open('example.psd');
 * console.log(psd.info());
 * ```
 * 
 * Architecture:
 * - High-level API: PSDImage class (main entry point)
 * - Low-level parsing: PSD, FileHeader classes
 * - Utilities: BinaryReader for binary data parsing
 * - Constants: Enums and constants for PSD file format
 */

// High-level API
export { PSDImage, type PSDInfo } from './api/PSDImage.js';
export {
  Layer,
  PixelLayer,
  Group,
  TypeLayer,
  ShapeLayer,
  SmartObjectLayer,
  AdjustmentLayer,
  FillLayer,
  type LayerRecord,
} from './api/Layer.js';

// Low-level structures (for advanced users)
export { PSD } from './psd/PSD.js';
export { FileHeader } from './psd/FileHeader.js';

// Utilities
export { BinaryReader } from './utils/BinaryReader.js';

// Constants and enums
export {
  ColorMode,
  BlendMode,
  Compression,
  ChannelID,
  Tag,
  SectionDivider,
  PSD_SIGNATURE,
  PSB_SIGNATURE,
  PSD_VERSION,
  PSB_VERSION,
  getChannelCount,
} from './constants.js';

// Version
export const VERSION = '0.1.0';
