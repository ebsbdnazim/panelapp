// tests/panelapp.test.js
/**
 * Tests for panelapp module
 */

const { panelapp } = require('../src/panelapp');

describe('panelapp', () => {
    let instance;

    beforeEach(() => {
        instance = new panelapp({ verbose: false });
    });

    test('should create instance with default config', () => {
        expect(instance).toBeDefined();
        expect(instance.timeout).toBe(30000);
        expect(instance.maxRetries).toBe(3);
    });

    test('should execute successfully', async () => {
        const result = await instance.execute();
        expect(result.success).toBe(true);
        expect(result.message).toBeTruthy();
    });

    test('should process data', async () => {
        const result = await instance.process();
        expect(result.processed).toBe(true);
    });
});
