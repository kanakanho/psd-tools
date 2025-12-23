import { BlendMode } from '../constants.js';

/**
 * Base interface for layer records (low-level PSD structure)
 * This represents the raw layer data from the PSD file
 */
export interface LayerRecord {
  name: string;
  top: number;
  left: number;
  bottom: number;
  right: number;
  opacity: number;
  blendMode: BlendMode;
  flags: {
    visible: boolean;
    [key: string]: any;
  };
  [key: string]: any;
}

/**
 * Interface for parent objects (Group or PSDImage)
 */
export interface ParentLayer {
  _psd?: any;
  isVisible?: () => boolean;
}

/**
 * Base Layer class representing a Photoshop layer.
 * This is the equivalent of the Python Layer class in api/layers.py
 * 
 * Provides access to common layer properties:
 * - name: Layer name
 * - visible: Visibility flag
 * - opacity: Opacity (0-255)
 * - blendMode: Blend mode
 * - bbox: Bounding box (left, top, right, bottom)
 * - width, height: Dimensions
 * - kind: Layer type string
 * 
 * Example usage:
 * ```typescript
 * const layer = psd.layers[0];
 * console.log(layer.name);
 * console.log(`${layer.width}x${layer.height}`);
 * console.log(`Opacity: ${layer.opacity}/255`);
 * console.log(`Visible: ${layer.visible}`);
 * ```
 */
export class Layer {
  protected _record: LayerRecord;
  protected _parent?: ParentLayer;
  protected _psd?: any;

  constructor(record: LayerRecord, parent?: ParentLayer) {
    this._record = record;
    this._parent = parent;
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    this._psd = parent?._psd;
  }

  /**
   * Layer name
   */
  get name(): string {
    return this._record.name;
  }

  set name(value: string) {
    if (value.length >= 256) {
      throw new Error(`Layer name too long (${value.length} characters, max 255)`);
    }
    this._record.name = value;
  }

  /**
   * Kind of this layer (e.g., 'pixel', 'group', 'type', 'shape')
   * Derived from class name without 'Layer' suffix
   */
  get kind(): string {
    const name = this.constructor.name.toLowerCase().replace('layer', '');
    return name || 'layer';
  }

  /**
   * Layer visibility flag
   * Note: This doesn't take parent group visibility into account
   */
  get visible(): boolean {
    return this._record.flags.visible;
  }

  set visible(value: boolean) {
    this._record.flags.visible = value;
  }

  /**
   * Check if layer is visible, taking parent visibility into account
   */
  isVisible(): boolean {
    if (!this.visible) {
      return false;
    }
    if (this._parent && typeof this._parent.isVisible === 'function') {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-return, @typescript-eslint/no-unsafe-call
      return this._parent.isVisible();
    }
    return true;
  }

  /**
   * Layer opacity in range [0, 255]
   * 0 = fully transparent, 255 = fully opaque
   */
  get opacity(): number {
    return this._record.opacity;
  }

  set opacity(value: number) {
    if (value < 0 || value > 255) {
      throw new Error(`Opacity must be in range [0, 255], got ${value}`);
    }
    this._record.opacity = Math.floor(value);
  }

  /**
   * Blend mode of this layer
   */
  get blendMode(): BlendMode {
    return this._record.blendMode;
  }

  set blendMode(value: BlendMode) {
    this._record.blendMode = value;
  }

  /**
   * Left coordinate of the layer
   */
  get left(): number {
    return this._record.left;
  }

  set left(value: number) {
    const width = this.width;
    this._record.left = Math.floor(value);
    this._record.right = Math.floor(value) + width;
  }

  /**
   * Top coordinate of the layer
   */
  get top(): number {
    return this._record.top;
  }

  set top(value: number) {
    const height = this.height;
    this._record.top = Math.floor(value);
    this._record.bottom = Math.floor(value) + height;
  }

  /**
   * Right coordinate of the layer
   */
  get right(): number {
    return this._record.right;
  }

  /**
   * Bottom coordinate of the layer
   */
  get bottom(): number {
    return this._record.bottom;
  }

  /**
   * Width of the layer
   */
  get width(): number {
    return this.right - this.left;
  }

  /**
   * Height of the layer
   */
  get height(): number {
    return this.bottom - this.top;
  }

  /**
   * Layer offset as [left, top] tuple
   */
  get offset(): [number, number] {
    return [this.left, this.top];
  }

  set offset(value: [number, number]) {
    if (!Array.isArray(value) || value.length !== 2) {
      throw new Error(`Offset must be a tuple of 2 numbers, got ${Array.isArray(value) ? value.length : 0} elements`);
    }
    this.left = value[0];
    this.top = value[1];
  }

  /**
   * Layer size as [width, height] tuple
   */
  get size(): [number, number] {
    return [this.width, this.height];
  }

  /**
   * Bounding box as [left, top, right, bottom] tuple
   */
  get bbox(): [number, number, number, number] {
    return [this.left, this.top, this.right, this.bottom];
  }

  /**
   * Parent layer or group (if any)
   */
  get parent(): ParentLayer | undefined {
    return this._parent;
  }

  /**
   * Check if this layer is a group
   */
  isGroup(): boolean {
    return false;
  }

  /**
   * String representation of the layer
   */
  toString(): string {
    const className = this.constructor.name || 'Layer';
    return `${className}(${this.name}, ${this.width}x${this.height})`;
  }

  /**
   * Access to the underlying layer record (low-level structure)
   */
  get _recordData(): LayerRecord {
    return this._record;
  }
}

/**
 * Pixel layer - regular raster layer with pixel data
 */
export class PixelLayer extends Layer {
  // Additional pixel layer specific functionality can be added here
}

/**
 * Group layer - folder/group containing other layers
 */
export class Group extends Layer {
  protected _children: Layer[] = [];

  constructor(record: LayerRecord, parent?: ParentLayer, children: Layer[] = []) {
    super(record, parent);
    this._children = children;
  }

  /**
   * Check if this layer is a group
   */
  isGroup(): boolean {
    return true;
  }

  /**
   * Get child layers
   */
  get children(): Layer[] {
    return this._children;
  }

  /**
   * Get number of child layers
   */
  get length(): number {
    return this._children.length;
  }

  /**
   * Get child layer by index
   */
  get(index: number): Layer | undefined {
    return this._children[index];
  }

  /**
   * Iterate through child layers
   */
  *[Symbol.iterator](): Iterator<Layer> {
    for (const child of this._children) {
      yield child;
    }
  }

  /**
   * Find layers by name
   */
  findByName(name: string): Layer[] {
    return this._children.filter((layer) => layer.name === name);
  }

  /**
   * Get all descendant layers (recursive)
   */
  descendants(): Layer[] {
    const result: Layer[] = [];
    for (const child of this._children) {
      result.push(child);
      if (child.isGroup() && child instanceof Group) {
        result.push(...child.descendants());
      }
    }
    return result;
  }
}

/**
 * Type layer - text layer with typography information
 */
export class TypeLayer extends Layer {
  // Text layer specific functionality can be added here
}

/**
 * Shape layer - vector shape layer
 */
export class ShapeLayer extends Layer {
  // Shape layer specific functionality can be added here
}

/**
 * Smart object layer - embedded or linked smart object
 */
export class SmartObjectLayer extends Layer {
  // Smart object specific functionality can be added here
}

/**
 * Adjustment layer - non-destructive adjustment (curves, levels, etc.)
 */
export class AdjustmentLayer extends Layer {
  // Adjustment layer specific functionality can be added here
}

/**
 * Fill layer - solid color, gradient, or pattern fill
 */
export class FillLayer extends Layer {
  // Fill layer specific functionality can be added here
}
