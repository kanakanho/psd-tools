import { describe, test, expect } from '@jest/globals';
import { Layer, PixelLayer, Group, TypeLayer, ShapeLayer, LayerRecord } from '../src/api/Layer';
import { BlendMode } from '../src/constants';

describe('Layer', () => {
  // Create a mock layer record
  const createMockRecord = (overrides: Partial<LayerRecord> = {}): LayerRecord => ({
    name: 'Test Layer',
    top: 10,
    left: 20,
    bottom: 110,
    right: 120,
    opacity: 255,
    blendMode: BlendMode.NORMAL,
    flags: {
      visible: true,
    },
    ...overrides,
  });

  test('should create a layer with basic properties', () => {
    const record = createMockRecord();
    const layer = new Layer(record);

    expect(layer.name).toBe('Test Layer');
    expect(layer.visible).toBe(true);
    expect(layer.opacity).toBe(255);
    expect(layer.blendMode).toBe(BlendMode.NORMAL);
  });

  test('should calculate width and height correctly', () => {
    const record = createMockRecord({
      left: 10,
      top: 20,
      right: 50,
      bottom: 80,
    });
    const layer = new Layer(record);

    expect(layer.width).toBe(40);
    expect(layer.height).toBe(60);
  });

  test('should get and set layer name', () => {
    const record = createMockRecord();
    const layer = new Layer(record);

    layer.name = 'New Name';
    expect(layer.name).toBe('New Name');
  });

  test('should reject layer names that are too long', () => {
    const record = createMockRecord();
    const layer = new Layer(record);

    const longName = 'a'.repeat(300);
    expect(() => {
      layer.name = longName;
    }).toThrow('Layer name too long');
  });

  test('should get and set visibility', () => {
    const record = createMockRecord({ flags: { visible: true } });
    const layer = new Layer(record);

    expect(layer.visible).toBe(true);
    layer.visible = false;
    expect(layer.visible).toBe(false);
  });

  test('should get and set opacity', () => {
    const record = createMockRecord({ opacity: 128 });
    const layer = new Layer(record);

    expect(layer.opacity).toBe(128);
    layer.opacity = 200;
    expect(layer.opacity).toBe(200);
  });

  test('should reject invalid opacity values', () => {
    const record = createMockRecord();
    const layer = new Layer(record);

    expect(() => {
      layer.opacity = -10;
    }).toThrow('Opacity must be in range [0, 255]');

    expect(() => {
      layer.opacity = 300;
    }).toThrow('Opacity must be in range [0, 255]');
  });

  test('should get bounding box', () => {
    const record = createMockRecord({
      left: 10,
      top: 20,
      right: 50,
      bottom: 80,
    });
    const layer = new Layer(record);

    expect(layer.bbox).toEqual([10, 20, 50, 80]);
  });

  test('should get offset', () => {
    const record = createMockRecord({
      left: 10,
      top: 20,
    });
    const layer = new Layer(record);

    expect(layer.offset).toEqual([10, 20]);
  });

  test('should set offset', () => {
    const record = createMockRecord({
      left: 10,
      top: 20,
      right: 50,
      bottom: 80,
    });
    const layer = new Layer(record);

    layer.offset = [30, 40];
    expect(layer.left).toBe(30);
    expect(layer.top).toBe(40);
    // Width and height should be preserved
    expect(layer.width).toBe(40);
    expect(layer.height).toBe(60);
  });

  test('should get size', () => {
    const record = createMockRecord({
      left: 10,
      top: 20,
      right: 50,
      bottom: 80,
    });
    const layer = new Layer(record);

    expect(layer.size).toEqual([40, 60]);
  });

  test('should identify layer kind', () => {
    const record = createMockRecord();
    
    const layer = new Layer(record);
    expect(layer.kind).toBe('layer');

    const pixelLayer = new PixelLayer(record);
    expect(pixelLayer.kind).toBe('pixel');

    const typeLayer = new TypeLayer(record);
    expect(typeLayer.kind).toBe('type');
  });

  test('should check if layer is group', () => {
    const record = createMockRecord();
    const layer = new Layer(record);
    const group = new Group(record);

    expect(layer.isGroup()).toBe(false);
    expect(group.isGroup()).toBe(true);
  });

  test('should return string representation', () => {
    const record = createMockRecord({ name: 'My Layer' });
    const layer = new Layer(record);

    const str = layer.toString();
    expect(str).toContain('Layer');
    expect(str).toContain('My Layer');
    expect(str).toContain('100x100');
  });
});

describe('Group', () => {
  const createMockRecord = (overrides: Partial<LayerRecord> = {}): LayerRecord => ({
    name: 'Test Group',
    top: 0,
    left: 0,
    bottom: 100,
    right: 100,
    opacity: 255,
    blendMode: BlendMode.NORMAL,
    flags: {
      visible: true,
    },
    ...overrides,
  });

  test('should create a group with children', () => {
    const groupRecord = createMockRecord({ name: 'My Group' });
    const childRecord1 = createMockRecord({ name: 'Child 1' });
    const childRecord2 = createMockRecord({ name: 'Child 2' });

    const child1 = new Layer(childRecord1);
    const child2 = new Layer(childRecord2);
    const group = new Group(groupRecord, undefined, [child1, child2]);

    expect(group.isGroup()).toBe(true);
    expect(group.length).toBe(2);
    expect(group.children).toHaveLength(2);
  });

  test('should iterate through children', () => {
    const groupRecord = createMockRecord();
    const child1 = new Layer(createMockRecord({ name: 'Child 1' }));
    const child2 = new Layer(createMockRecord({ name: 'Child 2' }));
    const group = new Group(groupRecord, undefined, [child1, child2]);

    const names: string[] = [];
    for (const child of group) {
      names.push(child.name);
    }

    expect(names).toEqual(['Child 1', 'Child 2']);
  });

  test('should find layers by name', () => {
    const groupRecord = createMockRecord();
    const child1 = new Layer(createMockRecord({ name: 'Layer A' }));
    const child2 = new Layer(createMockRecord({ name: 'Layer B' }));
    const child3 = new Layer(createMockRecord({ name: 'Layer A' }));
    const group = new Group(groupRecord, undefined, [child1, child2, child3]);

    const found = group.findByName('Layer A');
    expect(found).toHaveLength(2);
    expect(found[0].name).toBe('Layer A');
    expect(found[1].name).toBe('Layer A');
  });

  test('should get descendants recursively', () => {
    const groupRecord = createMockRecord({ name: 'Root' });
    const subGroupRecord = createMockRecord({ name: 'Sub Group' });
    const childRecord = createMockRecord({ name: 'Child' });

    const child = new Layer(childRecord);
    const subGroup = new Group(subGroupRecord, undefined, [child]);
    const group = new Group(groupRecord, undefined, [subGroup]);

    const descendants = group.descendants();
    expect(descendants).toHaveLength(2);
    expect(descendants[0].name).toBe('Sub Group');
    expect(descendants[1].name).toBe('Child');
  });

  test('should access children by index', () => {
    const groupRecord = createMockRecord();
    const child1 = new Layer(createMockRecord({ name: 'First' }));
    const child2 = new Layer(createMockRecord({ name: 'Second' }));
    const group = new Group(groupRecord, undefined, [child1, child2]);

    expect(group.get(0)?.name).toBe('First');
    expect(group.get(1)?.name).toBe('Second');
    expect(group.get(2)).toBeUndefined();
  });
});

describe('Layer subclasses', () => {
  const createMockRecord = (overrides: Partial<LayerRecord> = {}): LayerRecord => ({
    name: 'Test Layer',
    top: 0,
    left: 0,
    bottom: 100,
    right: 100,
    opacity: 255,
    blendMode: BlendMode.NORMAL,
    flags: {
      visible: true,
    },
    ...overrides,
  });

  test('PixelLayer should have correct kind', () => {
    const layer = new PixelLayer(createMockRecord());
    expect(layer.kind).toBe('pixel');
  });

  test('TypeLayer should have correct kind', () => {
    const layer = new TypeLayer(createMockRecord());
    expect(layer.kind).toBe('type');
  });

  test('ShapeLayer should have correct kind', () => {
    const layer = new ShapeLayer(createMockRecord());
    expect(layer.kind).toBe('shape');
  });
});
