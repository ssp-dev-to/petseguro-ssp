module.exports = {
  presets: ['module:@react-native/babel-preset', 'nativewind/babel'],
  plugins: [
    // Deve ser o último plugin (Reanimated 4 / worklets).
    'react-native-worklets/plugin',
  ],
};
