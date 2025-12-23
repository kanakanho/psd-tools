import { describe, test, expect } from '@jest/globals';
import { BinaryReader } from '../src/utils/BinaryReader';

describe('BinaryReader', () => {
  test('should read UInt8', () => {
    const buffer = Buffer.from([0x42, 0x43]);
    const reader = new BinaryReader(buffer);
    expect(reader.readUInt8()).toBe(0x42);
    expect(reader.readUInt8()).toBe(0x43);
  });

  test('should read UInt16 big-endian', () => {
    const buffer = Buffer.from([0x12, 0x34]);
    const reader = new BinaryReader(buffer);
    expect(reader.readUInt16()).toBe(0x1234);
  });

  test('should read UInt32 big-endian', () => {
    const buffer = Buffer.from([0x12, 0x34, 0x56, 0x78]);
    const reader = new BinaryReader(buffer);
    expect(reader.readUInt32()).toBe(0x12345678);
  });

  test('should read string', () => {
    const buffer = Buffer.from('8BPS');
    const reader = new BinaryReader(buffer);
    expect(reader.readString(4, 'ascii')).toBe('8BPS');
  });

  test('should track position', () => {
    const buffer = Buffer.from([1, 2, 3, 4]);
    const reader = new BinaryReader(buffer);
    expect(reader.position).toBe(0);
    reader.readUInt8();
    expect(reader.position).toBe(1);
    reader.readUInt16();
    expect(reader.position).toBe(3);
  });

  test('should check remaining bytes', () => {
    const buffer = Buffer.from([1, 2, 3, 4]);
    const reader = new BinaryReader(buffer);
    expect(reader.remaining).toBe(4);
    reader.readUInt16();
    expect(reader.remaining).toBe(2);
    expect(reader.hasMore).toBe(true);
    reader.readUInt16();
    expect(reader.remaining).toBe(0);
    expect(reader.hasMore).toBe(false);
  });

  test('should skip bytes', () => {
    const buffer = Buffer.from([1, 2, 3, 4]);
    const reader = new BinaryReader(buffer);
    reader.skip(2);
    expect(reader.position).toBe(2);
    expect(reader.readUInt8()).toBe(3);
  });
});
