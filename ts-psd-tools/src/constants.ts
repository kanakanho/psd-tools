/**
 * Color mode enumeration for PSD files
 */
export enum ColorMode {
  BITMAP = 0,
  GRAYSCALE = 1,
  INDEXED = 2,
  RGB = 3,
  CMYK = 4,
  MULTICHANNEL = 7,
  DUOTONE = 8,
  LAB = 9,
}

/**
 * Get the number of channels for a color mode
 */
export function getChannelCount(mode: ColorMode, hasAlpha: boolean = false): number {
  const baseChannels: Record<ColorMode, number> = {
    [ColorMode.BITMAP]: 1,
    [ColorMode.GRAYSCALE]: 1,
    [ColorMode.INDEXED]: 1,
    [ColorMode.RGB]: 3,
    [ColorMode.CMYK]: 4,
    [ColorMode.MULTICHANNEL]: 1,
    [ColorMode.DUOTONE]: 1,
    [ColorMode.LAB]: 3,
  };
  return (baseChannels[mode] || 0) + (hasAlpha ? 1 : 0);
}

/**
 * Blend mode keys used in PSD files
 */
export enum BlendMode {
  PASS_THROUGH = 'pass',
  NORMAL = 'norm',
  DISSOLVE = 'diss',
  DARKEN = 'dark',
  MULTIPLY = 'mul ',
  COLOR_BURN = 'idiv',
  LINEAR_BURN = 'lbrn',
  DARKER_COLOR = 'dkCl',
  LIGHTEN = 'lite',
  SCREEN = 'scrn',
  COLOR_DODGE = 'div ',
  LINEAR_DODGE = 'lddg',
  LIGHTER_COLOR = 'lgCl',
  OVERLAY = 'over',
  SOFT_LIGHT = 'sLit',
  HARD_LIGHT = 'hLit',
  VIVID_LIGHT = 'vLit',
  LINEAR_LIGHT = 'lLit',
  PIN_LIGHT = 'pLit',
  HARD_MIX = 'hMix',
  DIFFERENCE = 'diff',
  EXCLUSION = 'smud',
  SUBTRACT = 'fsub',
  DIVIDE = 'fdiv',
  HUE = 'hue ',
  SATURATION = 'sat ',
  COLOR = 'colr',
  LUMINOSITY = 'lum ',
}

/**
 * Compression methods used in PSD files
 */
export enum Compression {
  RAW = 0,
  RLE = 1,
  ZIP = 2,
  ZIP_WITH_PREDICTION = 3,
}

/**
 * Channel ID constants
 */
export enum ChannelID {
  CHANNEL_0 = 0,
  CHANNEL_1 = 1,
  CHANNEL_2 = 2,
  TRANSPARENCY_MASK = -1,
  USER_LAYER_MASK = -2,
  REAL_USER_LAYER_MASK = -3,
}

/**
 * Tagged block keys (Tag enum from Python version)
 */
export enum Tag {
  ANIMATION_EFFECTS = 'anFX',
  ANNOTATIONS = 'Anno',
  ARTBOARD_DATA1 = 'artb',
  ARTBOARD_DATA2 = 'artd',
  ARTBOARD_DATA3 = 'abdd',
  BLEND_CLIPPING_ELEMENTS = 'clbl',
  BLEND_INTERIOR_ELEMENTS = 'infx',
  BRIGHTNESS_AND_CONTRAST = 'brit',
  CHANNEL_BLEND_RESTRICTION_SETTING = 'brst',
  CHANNEL_MIXER = 'mixr',
  COLOR_BALANCE = 'blnc',
  COLOR_LOOKUP = 'clrL',
  COMPOSITOR_USED = 'cinf',
  CONTENT_GENERATOR_EXTRA_DATA = 'CgEd',
  CURVES = 'curv',
  EFFECTS_LAYER = 'lrFX',
  EXPOSURE = 'expA',
  FILTER_EFFECTS1 = 'FXid',
  FILTER_EFFECTS2 = 'FEid',
  FILTER_MASK = 'FMsk',
  FOREIGN_EFFECT_ID = 'ffxi',
  GRADIENT_FILL_SETTING = 'GdFl',
  GRADIENT_MAP = 'grdm',
  HUE_SATURATION = 'hue2',
  HUE_SATURATION_PS4 = 'hue ',
  INVERT = 'nvrt',
  KNOCKOUT_SETTING = 'knko',
  LAYER_16 = 'Layr',
  LAYER_32 = 'Lr32',
  LAYER_ID = 'lyid',
  LAYER_MASK_AS_GLOBAL_MASK = 'lmgm',
  LAYER_NAME_SOURCE_SETTING = 'lnsr',
  LAYER_VERSION = 'lyvr',
  LEVELS = 'levl',
  LINKED_LAYER1 = 'lnkD',
  LINKED_LAYER2 = 'lnk2',
  LINKED_LAYER3 = 'lnk3',
  LINKED_LAYER_EXTERNAL = 'lnkE',
  METADATA_SETTING = 'shmd',
  NESTED_SECTION_DIVIDER = 'lsdk',
  OBJECT_BASED_EFFECTS_LAYER_INFO = 'lfx2',
  PATTERNS1 = 'Patt',
  PATTERNS2 = 'Pat2',
  PATTERNS3 = 'Pat3',
  PHOTO_FILTER = 'phfl',
  PIXEL_SOURCE_DATA1 = 'PxSc',
  PIXEL_SOURCE_DATA2 = 'PxSD',
  PLACED_LAYER1 = 'plLd',
  PLACED_LAYER2 = 'PlLd',
  POSTERIZE = 'post',
  PROTECTED_SETTING = 'lspf',
  REFERENCE_POINT = 'fxrp',
  SAVING_MERGED_TRANSPARENCY = 'Mtrn',
  SAVING_MERGED_TRANSPARENCY16 = 'Mt16',
  SAVING_MERGED_TRANSPARENCY32 = 'Mt32',
  SECTION_DIVIDER_SETTING = 'lsct',
  SELECTIVE_COLOR = 'selc',
  SHEET_COLOR_SETTING = 'lclr',
  SMART_OBJECT_LAYER_DATA1 = 'SoLd',
  SMART_OBJECT_LAYER_DATA2 = 'SoLE',
  SOLID_COLOR_SHEET_SETTING = 'SoCo',
  TEXT_ENGINE_DATA = 'Txt2',
  THRESHOLD = 'thrs',
  TRANSPARENCY_SHAPES_LAYER = 'tsly',
  TYPE_TOOL_INFO = 'tySh',
  TYPE_TOOL_OBJECT_SETTING = 'TySh',
  UNICODE_LAYER_NAME = 'luni',
  UNICODE_PATH_NAME = 'pths',
  USER_MASK = 'LMsk',
  USING_ALIGNED_RENDERING = 'sn2P',
  VECTOR_MASK_AS_GLOBAL_MASK = 'vmgm',
  VECTOR_MASK_SETTING1 = 'vmsk',
  VECTOR_MASK_SETTING2 = 'vsms',
  VECTOR_ORIGINATION_DATA = 'vogk',
  VECTOR_STROKE_CONTENT_DATA = 'vscg',
  VECTOR_STROKE_DATA = 'vstk',
  VIBRANCE = 'vibA',
}

/**
 * Section divider types for layer groups
 */
export enum SectionDivider {
  OTHER = 0,
  OPEN_FOLDER = 1,
  CLOSED_FOLDER = 2,
  BOUNDING_SECTION_DIVIDER = 3,
}

/**
 * PSD file signature
 */
export const PSD_SIGNATURE = '8BPS';

/**
 * PSB file signature (large document format)
 */
export const PSB_SIGNATURE = '8BPB';

/**
 * Version for PSD files
 */
export const PSD_VERSION = 1;

/**
 * Version for PSB files
 */
export const PSB_VERSION = 2;
