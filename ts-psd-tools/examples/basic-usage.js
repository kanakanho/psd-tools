/**
 * Example usage of @psd-tools/core
 *
 * This file demonstrates how to use the library to read and inspect PSD files.
 */
import { PSDImage, ColorMode } from '../src/index.js';
async function main() {
    // Example 1: Open a PSD file (if you have one)
    // Uncomment the following lines if you have a PSD file to test with:
    /*
    const psd = await PSDImage.open('./example.psd');
    
    console.log('=== PSD File Information ===');
    console.log(psd.toString());
    console.log('\n=== Detailed Info ===');
    console.log(psd.info());
    
    console.log('\n=== Properties ===');
    console.log(`Width: ${psd.width}px`);
    console.log(`Height: ${psd.height}px`);
    console.log(`Bit Depth: ${psd.depth}`);
    console.log(`Channels: ${psd.channels}`);
    console.log(`Color Mode: ${psd.colorModeName}`);
    console.log(`Is PSB: ${psd.isPSB}`);
    */
    // Example 2: Create a mock PSD structure (for testing without a file)
    console.log('=== Creating Mock PSD ===');
    const { FileHeader } = await import('../src/psd/FileHeader.js');
    const { PSD } = await import('../src/psd/PSD.js');
    const header = new FileHeader('8BPS', // signature
    1, // version (PSD)
    3, // channels (RGB)
    1080, // height
    1920, // width
    8, // depth
    ColorMode.RGB);
    const psd = new PSD(header);
    const psdImage = new PSDImage(psd);
    console.log('\nMock PSD created:');
    console.log(psdImage.toString());
    console.log('\nInfo:', psdImage.info());
    console.log('\n✅ Examples completed successfully!');
}
main().catch((error) => {
    console.error('Error:', error);
    process.exit(1);
});
//# sourceMappingURL=basic-usage.js.map