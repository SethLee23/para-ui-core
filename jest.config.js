module.exports = {
  testEnvironment: "jsdom",
  preset: "ts-jest",
  testTimeout: 10000,
  setupFilesAfterEnv: ["<rootDir>/__tests__/setupTests.ts"],
  moduleNameMapper: {
    "\\.(css|less|scss|sass)$": "identity-obj-proxy",
  },
  testMatch: ["**/__tests__/**/*.test.(js|jsx|ts|tsx)"],
  transform: {
    "^.+\\.(ts|tsx)$": "ts-jest",
    "^.+\\.(js|jsx)$": "babel-jest",
  },
  transformIgnorePatterns: ["<rootDir>/node_modules/(?!@para-ui)/"],
  moduleFileExtensions: ["js", "jsx", "ts", "tsx"]
};

// transformIgnorePatterns: ['<rootDir>/node_modules/(?!(<your-dependency>|@para-ui/icons)/)'],
