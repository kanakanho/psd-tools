import { PSD } from '../psd/PSD.js';
import { ColorMode } from '../constants.js';

/**
 * High-level API for working with PSD files.
 * This is the main entry point for users of the library.
 * 
 * Example usage:
 * ```typescript
 * import { PSDImage } from '@psd-tools/core';
 * 
 * const psd = await PSDImage.open('example.psd');
 * console.log(`Size: ${psd.width}x${psd.height}`);
 * console.log(`Depth: ${psd.depth} bits`);
 * ```
 */
export class PSDImage {
  /** Low-level PSD structure */
  private _psd: PSD;

  constructor(psd: PSD) {
    this._psd = psd;
  }

  /**
   * Open a PSD file from a file path
   */
  static async open(filePath: string): Promise<PSDImage> {
    const psd = await PSD.open(filePath);
    return new PSDImage(psd);
  }

  /**
   * Parse a PSD from a buffer
   */
  static fromBuffer(buffer: Buffer): PSDImage {
    const psd = PSD.fromBuffer(buffer);
    return new PSDImage(psd);
  }

  /**
   * Get the width of the image
   */
  get width(): number {
    return this._psd.width;
  }

  /**
   * Get the height of the image
   */
  get height(): number {
    return this._psd.height;
  }

  /**
   * Get the color depth (bits per channel)
   */
  get depth(): number {
    return this._psd.depth;
  }

  /**
   * Get the number of channels
   */
  get channels(): number {
    return this._psd.channels;
  }

  /**
   * Get the color mode
   */
  get colorMode(): ColorMode {
    return this._psd.colorMode as ColorMode;
  }

  /**
   * Get the color mode as a string
   */
  get colorModeName(): string {
    return ColorMode[this.colorMode];
  }

  /**
   * Check if this is a PSB file
   */
  get isPSB(): boolean {
    return this._psd.isPSB;
  }

  /**
   * Get the file format version (1 for PSD, 2 for PSB)
   */
  get version(): number {
    return this._psd.header.version;
  }

  /**
   * Get information about the PSD file
   */
  info(): PSDInfo {
    return {
      width: this.width,
      height: this.height,
      depth: this.depth,
      channels: this.channels,
      colorMode: this.colorModeName,
      isPSB: this.isPSB,
      version: this.version,
    };
  }

  /**
   * Get a string representation of the PSD
   */
  toString(): string {
    return `PSDImage(${this.width}x${this.height}, ${this.depth}bit, ${this.colorModeName})`;
  }

  /**
   * Access the underlying low-level PSD structure
   * For advanced users who need direct access to raw data
   */
  get _record(): PSD {
    return this._psd;
  }
}

/**
 * Information about a PSD file
 */
export interface PSDInfo {
  width: number;
  height: number;
  depth: number;
  channels: number;
  colorMode: string;
  isPSB: boolean;
  version: number;
}
