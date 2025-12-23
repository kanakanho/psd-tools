/**
 * Example demonstrating Layer functionality
 * 
 * This shows how to work with layers similar to the Python version's api/layers
 */

import { PixelLayer, Group, TypeLayer, LayerRecord } from '../src/api/Layer.js';
import { BlendMode } from '../src/constants.js';

// Helper to create a mock layer record
function createLayerRecord(
  name: string,
  left: number,
  top: number,
  width: number,
  height: number
): LayerRecord {
  return {
    name,
    left,
    top,
    right: left + width,
    bottom: top + height,
    opacity: 255,
    blendMode: BlendMode.NORMAL,
    flags: {
      visible: true,
    },
  };
}

async function main() {
  console.log('=== Layer API Examples ===\n');

  // Example 1: Basic Layer Properties
  console.log('--- Example 1: Basic Layer Properties ---');
  const layerRecord = createLayerRecord('Background', 0, 0, 1920, 1080);
  const layer = new PixelLayer(layerRecord);

  console.log(`Name: ${layer.name}`);
  console.log(`Kind: ${layer.kind}`);
  console.log(`Visible: ${layer.visible}`);
  console.log(`Opacity: ${layer.opacity}/255`);
  console.log(`Blend Mode: ${layer.blendMode}`);
  console.log(`Size: ${layer.width}x${layer.height}`);
  console.log(`Position: (${layer.left}, ${layer.top})`);
  console.log(`Bounding Box: ${layer.bbox.join(', ')}`);

  // Example 2: Modifying Layer Properties
  console.log('\n--- Example 2: Modifying Layer Properties ---');
  const modifiableLayer = new PixelLayer(createLayerRecord('Layer 1', 10, 20, 500, 300));
  console.log(`Original: ${modifiableLayer}`);

  modifiableLayer.name = 'Renamed Layer';
  modifiableLayer.visible = false;
  modifiableLayer.opacity = 128;
  modifiableLayer.blendMode = BlendMode.MULTIPLY;

  console.log(`After modifications:`);
  console.log(`  Name: ${modifiableLayer.name}`);
  console.log(`  Visible: ${modifiableLayer.visible}`);
  console.log(`  Opacity: ${modifiableLayer.opacity}/255`);
  console.log(`  Blend Mode: ${modifiableLayer.blendMode}`);

  // Example 3: Working with Groups
  console.log('\n--- Example 3: Working with Groups ---');
  const child1 = new PixelLayer(createLayerRecord('Child Layer 1', 10, 10, 200, 100));
  const child2 = new PixelLayer(createLayerRecord('Child Layer 2', 50, 50, 150, 120));
  const child3 = new TypeLayer(createLayerRecord('Text Layer', 100, 100, 300, 50));

  const groupRecord = createLayerRecord('My Group', 0, 0, 500, 300);
  const group = new Group(groupRecord, undefined, [child1, child2, child3]);

  console.log(`Group: ${group.name}`);
  console.log(`Is Group: ${group.isGroup()}`);
  console.log(`Number of children: ${group.length}`);

  console.log('\nIterating through children:');
  for (const child of group) {
    console.log(`  - ${child.name} (${child.kind}): ${child.width}x${child.height}`);
  }

  // Example 4: Finding Layers
  console.log('\n--- Example 4: Finding Layers ---');
  const layer1 = new PixelLayer(createLayerRecord('Button', 10, 10, 100, 50));
  const layer2 = new TypeLayer(createLayerRecord('Label', 20, 20, 80, 30));
  const layer3 = new PixelLayer(createLayerRecord('Button', 200, 10, 100, 50));

  const rootGroup = new Group(
    createLayerRecord('Root', 0, 0, 1000, 1000),
    undefined,
    [layer1, layer2, layer3]
  );

  const foundLayers = rootGroup.findByName('Button');
  console.log(`Found ${foundLayers.length} layers named "Button":`);
  foundLayers.forEach((layer, index) => {
    console.log(`  ${index + 1}. Position: (${layer.left}, ${layer.top})`);
  });

  // Example 5: Nested Groups and Descendants
  console.log('\n--- Example 5: Nested Groups and Descendants ---');
  const deepChild = new PixelLayer(createLayerRecord('Deep Child', 5, 5, 50, 50));
  const subGroup = new Group(
    createLayerRecord('Sub Group', 0, 0, 100, 100),
    undefined,
    [deepChild]
  );
  const mainGroup = new Group(
    createLayerRecord('Main Group', 0, 0, 200, 200),
    undefined,
    [subGroup]
  );

  console.log(`Main Group: ${mainGroup.name}`);
  const allDescendants = mainGroup.descendants();
  console.log(`Total descendants: ${allDescendants.length}`);
  allDescendants.forEach((desc, index) => {
    const indent = '  '.repeat(index);
    console.log(`${indent}- ${desc.name} (${desc.kind})`);
  });

  // Example 6: Layer Types
  console.log('\n--- Example 6: Different Layer Types ---');
  const layers = [
    new PixelLayer(createLayerRecord('Photo', 0, 0, 500, 500)),
    new TypeLayer(createLayerRecord('Title Text', 10, 10, 300, 50)),
    new Group(createLayerRecord('Effects Group', 0, 0, 500, 500)),
  ];

  layers.forEach((layer) => {
    console.log(`${layer.name}:`);
    console.log(`  Type: ${layer.constructor.name}`);
    console.log(`  Kind: ${layer.kind}`);
    console.log(`  Is Group: ${layer.isGroup()}`);
  });

  // Example 7: Positioning and Sizing
  console.log('\n--- Example 7: Positioning and Sizing ---');
  const posLayer = new PixelLayer(createLayerRecord('Movable', 100, 100, 200, 150));
  console.log(`Original position: (${posLayer.left}, ${posLayer.top})`);
  console.log(`Original size: ${posLayer.width}x${posLayer.height}`);

  // Move layer
  posLayer.offset = [200, 250];
  console.log(`After move: (${posLayer.left}, ${posLayer.top})`);
  console.log(`Size preserved: ${posLayer.width}x${posLayer.height}`);

  // Adjust individual coordinates
  posLayer.left = 50;
  posLayer.top = 75;
  console.log(`Final position: (${posLayer.left}, ${posLayer.top})`);
  console.log(`Size still: ${posLayer.width}x${posLayer.height}`);

  console.log('\n✅ Layer examples completed successfully!');
}

main().catch((error) => {
  console.error('Error:', error);
  process.exit(1);
});
