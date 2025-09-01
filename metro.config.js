const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

const config = getDefaultConfig(__dirname);

// Add custom resolver for Realm
config.resolver.extraNodeModules = {
  ...config.resolver.extraNodeModules,
  realm: require.resolve('realm'),
};

// Add custom resolver for path issues
config.resolver.alias = {
  ...config.resolver.alias,
  '@': path.resolve(__dirname, 'src'),
};

// Ensure proper handling of absolute paths
config.resolver.nodeModulesPaths = [
  path.resolve(__dirname, 'node_modules'),
  ...config.resolver.nodeModulesPaths || [],
];

module.exports = config;
