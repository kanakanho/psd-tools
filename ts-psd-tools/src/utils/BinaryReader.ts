/**
 * Binary reader utility for parsing PSD file structures.
 * Provides methods to read various data types from a Buffer in big-endian format.
 */
export class BinaryReader {
  private buffer: Buffer;
  private offset: number;

  constructor(buffer: Buffer) {
    this.buffer = buffer;
    this.offset = 0;
  }

  /**
   * Get current read position
   */
  get position(): number {
    return this.offset;
  }

  /**
   * Set read position
   */
  set position(value: number) {
    if (value < 0 || value > this.buffer.length) {
      throw new Error(`Invalid position: ${value}`);
    }
    this.offset = value;
  }

  /**
   * Get total buffer length
   */
  get length(): number {
    return this.buffer.length;
  }

  /**
   * Check if there are bytes remaining to read
   */
  get hasMore(): boolean {
    return this.offset < this.buffer.length;
  }

  /**
   * Get number of bytes remaining
   */
  get remaining(): number {
    return this.buffer.length - this.offset;
  }

  /**
   * Read a single byte (unsigned 8-bit integer)
   */
  readUInt8(): number {
    const value = this.buffer.readUInt8(this.offset);
    this.offset += 1;
    return value;
  }

  /**
   * Read a signed byte (signed 8-bit integer)
   */
  readInt8(): number {
    const value = this.buffer.readInt8(this.offset);
    this.offset += 1;
    return value;
  }

  /**
   * Read unsigned 16-bit integer (big-endian)
   */
  readUInt16(): number {
    const value = this.buffer.readUInt16BE(this.offset);
    this.offset += 2;
    return value;
  }

  /**
   * Read signed 16-bit integer (big-endian)
   */
  readInt16(): number {
    const value = this.buffer.readInt16BE(this.offset);
    this.offset += 2;
    return value;
  }

  /**
   * Read unsigned 32-bit integer (big-endian)
   */
  readUInt32(): number {
    const value = this.buffer.readUInt32BE(this.offset);
    this.offset += 4;
    return value;
  }

  /**
   * Read signed 32-bit integer (big-endian)
   */
  readInt32(): number {
    const value = this.buffer.readInt32BE(this.offset);
    this.offset += 4;
    return value;
  }

  /**
   * Read 64-bit integer (big-endian) as BigInt
   */
  readInt64(): bigint {
    const value = this.buffer.readBigInt64BE(this.offset);
    this.offset += 8;
    return value;
  }

  /**
   * Read unsigned 64-bit integer (big-endian) as BigInt
   */
  readUInt64(): bigint {
    const value = this.buffer.readBigUInt64BE(this.offset);
    this.offset += 8;
    return value;
  }

  /**
   * Read 32-bit float (big-endian)
   */
  readFloat32(): number {
    const value = this.buffer.readFloatBE(this.offset);
    this.offset += 4;
    return value;
  }

  /**
   * Read 64-bit double (big-endian)
   */
  readFloat64(): number {
    const value = this.buffer.readDoubleBE(this.offset);
    this.offset += 8;
    return value;
  }

  /**
   * Read a fixed number of bytes
   */
  readBytes(length: number): Buffer {
    if (this.offset + length > this.buffer.length) {
      throw new Error(`Cannot read ${length} bytes at offset ${this.offset}`);
    }
    const value = this.buffer.subarray(this.offset, this.offset + length);
    this.offset += length;
    return value;
  }

  /**
   * Read a string with specified length
   */
  readString(length: number, encoding: BufferEncoding = 'utf8'): string {
    const bytes = this.readBytes(length);
    return bytes.toString(encoding);
  }

  /**
   * Read a null-terminated string
   */
  readCString(encoding: BufferEncoding = 'utf8'): string {
    const start = this.offset;
    while (this.offset < this.buffer.length && this.buffer[this.offset] !== 0) {
      this.offset++;
    }
    const value = this.buffer.subarray(start, this.offset).toString(encoding);
    if (this.offset < this.buffer.length) {
      this.offset++; // Skip null terminator
    }
    return value;
  }

  /**
   * Read a Pascal string (length-prefixed)
   */
  readPascalString(encoding: BufferEncoding = 'utf8'): string {
    const length = this.readUInt8();
    if (length === 0) {
      return '';
    }
    return this.readString(length, encoding);
  }

  /**
   * Read a Unicode string (UTF-16 BE) with 32-bit length prefix
   */
  readUnicodeString(): string {
    const length = this.readUInt32();
    if (length === 0) {
      return '';
    }
    // Length is in characters, each character is 2 bytes
    const bytes = this.readBytes(length * 2);
    return bytes.toString('utf16le');
  }

  /**
   * Skip a specified number of bytes
   */
  skip(count: number): void {
    this.offset += count;
  }

  /**
   * Align to specified byte boundary
   */
  align(alignment: number): void {
    const remainder = this.offset % alignment;
    if (remainder !== 0) {
      this.offset += alignment - remainder;
    }
  }

  /**
   * Create a new reader for a subsection of the buffer
   */
  slice(length: number): BinaryReader {
    const subBuffer = this.readBytes(length);
    return new BinaryReader(subBuffer);
  }

  /**
   * Peek at bytes without advancing position
   */
  peek(length: number): Buffer {
    if (this.offset + length > this.buffer.length) {
      throw new Error(`Cannot peek ${length} bytes at offset ${this.offset}`);
    }
    return this.buffer.subarray(this.offset, this.offset + length);
  }
}
