import { BinaryReader } from '../utils/BinaryReader.js';
import { FileHeader } from './FileHeader.js';
import * as fs from 'fs/promises';

/**
 * Main PSD file structure.
 * Represents a complete PSD file with all its sections.
 * 
 * A PSD file consists of five main sections:
 * 1. File Header (26 bytes)
 * 2. Color Mode Data
 * 3. Image Resources
 * 4. Layer and Mask Information
 * 5. Image Data
 */
export class PSD {
  /** File header containing basic image metadata */
  header: FileHeader;

  /** Color mode data (e.g., palette for indexed color) */
  colorModeData: Buffer;

  /** Image resources section (metadata, thumbnails, etc.) */
  imageResources: Buffer;

  /** Layer and mask information section */
  layerAndMaskInfo: Buffer;

  /** Image data section (composite/flattened image) */
  imageData: Buffer;

  constructor(
    header: FileHeader,
    colorModeData: Buffer = Buffer.alloc(0),
    imageResources: Buffer = Buffer.alloc(0),
    layerAndMaskInfo: Buffer = Buffer.alloc(0),
    imageData: Buffer = Buffer.alloc(0)
  ) {
    this.header = header;
    this.colorModeData = colorModeData;
    this.imageResources = imageResources;
    this.layerAndMaskInfo = layerAndMaskInfo;
    this.imageData = imageData;
  }

  /**
   * Read a PSD file from a file path
   */
  static async open(filePath: string): Promise<PSD> {
    const buffer = await fs.readFile(filePath);
    return PSD.fromBuffer(buffer);
  }

  /**
   * Parse a PSD file from a buffer
   */
  static fromBuffer(buffer: Buffer): PSD {
    const reader = new BinaryReader(buffer);

    // 1. Read File Header
    const header = FileHeader.read(reader);

    // 2. Read Color Mode Data section
    const colorModeDataLength = reader.readUInt32();
    const colorModeData = reader.readBytes(colorModeDataLength);

    // 3. Read Image Resources section
    const imageResourcesLength = reader.readUInt32();
    const imageResources = reader.readBytes(imageResourcesLength);

    // 4. Read Layer and Mask Information section
    const layerAndMaskInfoLength = header.isPSB ? Number(reader.readUInt64()) : reader.readUInt32();
    const layerAndMaskInfo = reader.readBytes(layerAndMaskInfoLength);

    // 5. Read Image Data section (remainder of file)
    const imageData = reader.readBytes(reader.remaining);

    return new PSD(header, colorModeData, imageResources, layerAndMaskInfo, imageData);
  }

  /**
   * Get the width of the image
   */
  get width(): number {
    return this.header.width;
  }

  /**
   * Get the height of the image
   */
  get height(): number {
    return this.header.height;
  }

  /**
   * Get the color depth (bits per channel)
   */
  get depth(): number {
    return this.header.depth;
  }

  /**
   * Get the number of channels
   */
  get channels(): number {
    return this.header.channels;
  }

  /**
   * Get the color mode
   */
  get colorMode(): number {
    return this.header.colorMode;
  }

  /**
   * Check if this is a PSB file
   */
  get isPSB(): boolean {
    return this.header.isPSB;
  }

  /**
   * Get a string representation of the PSD file
   */
  toString(): string {
    return `PSD(${this.width}x${this.height}, ${this.depth}bit, ${this.channels} channels)`;
  }
}
