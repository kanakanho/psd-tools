import { BinaryReader } from '../utils/BinaryReader.js';
import { ColorMode, PSD_SIGNATURE, PSD_VERSION, PSB_VERSION } from '../constants.js';

/**
 * File header structure of a PSD file.
 * This is the first section in a PSD file and contains basic metadata.
 */
export class FileHeader {
  /** Signature: always '8BPS' for PSD/PSB files */
  signature: string;

  /** Version number: 1 for PSD, 2 for PSB (large document format) */
  version: number;

  /** Number of channels in the image (1-56) */
  channels: number;

  /** Height of the image in pixels (1-30000 for PSD, 1-300000 for PSB) */
  height: number;

  /** Width of the image in pixels (1-30000 for PSD, 1-300000 for PSB) */
  width: number;

  /** Number of bits per channel (1, 8, 16, or 32) */
  depth: number;

  /** Color mode of the file */
  colorMode: ColorMode;

  constructor(
    signature: string = PSD_SIGNATURE,
    version: number = PSD_VERSION,
    channels: number = 4,
    height: number = 64,
    width: number = 64,
    depth: number = 8,
    colorMode: ColorMode = ColorMode.RGB
  ) {
    this.signature = signature;
    this.version = version;
    this.channels = channels;
    this.height = height;
    this.width = width;
    this.depth = depth;
    this.colorMode = colorMode;

    this.validate();
  }

  /**
   * Validate the header values
   */
  private validate(): void {
    if (this.signature !== PSD_SIGNATURE) {
      throw new Error(`Invalid PSD signature: expected '${PSD_SIGNATURE}', got '${this.signature}'`);
    }

    if (this.version !== PSD_VERSION && this.version !== PSB_VERSION) {
      throw new Error(`Invalid version: expected ${PSD_VERSION} or ${PSB_VERSION}, got ${this.version}`);
    }

    if (this.channels < 1 || this.channels > 56) {
      throw new Error(`Invalid number of channels: ${this.channels} (must be 1-56)`);
    }

    const maxSize = this.version === PSB_VERSION ? 300000 : 30000;
    if (this.height < 1 || this.height > maxSize) {
      throw new Error(`Invalid height: ${this.height} (must be 1-${maxSize})`);
    }

    if (this.width < 1 || this.width > maxSize) {
      throw new Error(`Invalid width: ${this.width} (must be 1-${maxSize})`);
    }

    if (![1, 8, 16, 32].includes(this.depth)) {
      throw new Error(`Invalid depth: ${this.depth} (must be 1, 8, 16, or 32)`);
    }
  }

  /**
   * Read file header from a binary reader
   * Format: 4s H 6x H I I H H
   * - 4 bytes: signature
   * - 2 bytes: version
   * - 6 bytes: reserved (must be zero)
   * - 2 bytes: number of channels
   * - 4 bytes: height
   * - 4 bytes: width
   * - 2 bytes: depth
   * - 2 bytes: color mode
   */
  static read(reader: BinaryReader): FileHeader {
    const signature = reader.readString(4, 'ascii');
    const version = reader.readUInt16();
    
    // Read and verify reserved bytes (should be all zeros)
    const reserved = reader.readBytes(6);
    for (let i = 0; i < 6; i++) {
      if (reserved[i] !== 0) {
        throw new Error(`Reserved bytes are not zero at position ${i}`);
      }
    }

    const channels = reader.readUInt16();
    const height = reader.readUInt32();
    const width = reader.readUInt32();
    const depth = reader.readUInt16();
    const colorMode = reader.readUInt16() as ColorMode;

    return new FileHeader(signature, version, channels, height, width, depth, colorMode);
  }

  /**
   * Get the size of the header in bytes (always 26)
   */
  static get SIZE(): number {
    return 26;
  }

  /**
   * Check if this is a PSB (large document) file
   */
  get isPSB(): boolean {
    return this.version === PSB_VERSION;
  }

  /**
   * Get a string representation of the header
   */
  toString(): string {
    return `FileHeader(${this.width}x${this.height}, ${this.depth}bit, ${this.channels} channels, ${ColorMode[this.colorMode]})`;
  }
}
