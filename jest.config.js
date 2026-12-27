// test environment config
module.exports = {
    testEnvironment: 'jsdom',
    setupFilesAfterEnv: ["<rootDir>/tests/setupTests.js"],
    testMatch: ["**/tests/**/*.test.js"],
};
