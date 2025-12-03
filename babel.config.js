module.exports = {
  presets: [
    // 1. The standard React Native preset
    'module:@react-native/babel-preset'
  ],
  plugins: [
    // 2. The Worklets plugin is required and MUST be listed LAST.
    'react-native-worklets/plugin',
  ],
};