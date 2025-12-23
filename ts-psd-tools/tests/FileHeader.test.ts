import { describe, test, expect } from '@jest/globals';
import { FileHeader } from '../src/psd/FileHeader';
import { BinaryReader } from '../src/utils/BinaryReader';
import { ColorMode } from '../src/constants';

describe('FileHeader', () => {
  test('should create a valid header', () => {
    const header = new FileHeader();
    expect(header.signature).toBe('8BPS');
    expect(header.version).toBe(1);
    expect(header.channels).toBe(4);
    expect(header.depth).toBe(8);
  });

  test('should reject invalid signature', () => {
    expect(() => {
      new FileHeader('XXXX', 1, 4, 100, 100, 8, ColorMode.RGB);
    }).toThrow('Invalid PSD signature');
  });

  test('should reject invalid version', () => {
    expect(() => {
      new FileHeader('8BPS', 3, 4, 100, 100, 8, ColorMode.RGB);
    }).toThrow('Invalid version');
  });

  test('should reject invalid depth', () => {
    expect(() => {
      new FileHeader('8BPS', 1, 4, 100, 100, 24, ColorMode.RGB);
    }).toThrow('Invalid depth');
  });

  test('should read header from buffer', () => {
    // Create a mock PSD header buffer
    const buffer = Buffer.alloc(26);
    let offset = 0;
    
    // Signature: '8BPS'
    buffer.write('8BPS', offset, 'ascii');
    offset += 4;
    
    // Version: 1
    buffer.writeUInt16BE(1, offset);
    offset += 2;
    
    // Reserved: 6 bytes of zeros
    offset += 6;
    
    // Channels: 3
    buffer.writeUInt16BE(3, offset);
    offset += 2;
    
    // Height: 1080
    buffer.writeUInt32BE(1080, offset);
    offset += 4;
    
    // Width: 1920
    buffer.writeUInt32BE(1920, offset);
    offset += 4;
    
    // Depth: 8
    buffer.writeUInt16BE(8, offset);
    offset += 2;
    
    // Color mode: RGB (3)
    buffer.writeUInt16BE(ColorMode.RGB, offset);
    
    const reader = new BinaryReader(buffer);
    const header = FileHeader.read(reader);
    
    expect(header.signature).toBe('8BPS');
    expect(header.version).toBe(1);
    expect(header.channels).toBe(3);
    expect(header.height).toBe(1080);
    expect(header.width).toBe(1920);
    expect(header.depth).toBe(8);
    expect(header.colorMode).toBe(ColorMode.RGB);
  });

  test('should identify PSB files', () => {
    const psdHeader = new FileHeader('8BPS', 1, 4, 100, 100, 8, ColorMode.RGB);
    expect(psdHeader.isPSB).toBe(false);
    
    const psbHeader = new FileHeader('8BPS', 2, 4, 100, 100, 8, ColorMode.RGB);
    expect(psbHeader.isPSB).toBe(true);
  });
});
