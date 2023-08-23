module.exports = {
  testEnvironment: "jsdom",
  preset: "ts-jest",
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
  moduleFileExtensions: ["js", "jsx", "ts", "tsx"],
  "timers": "fake"
};

// transformIgnorePatterns: ['<rootDir>/node_modules/(?!(<your-dependency>|@para-ui/icons)/)'],
