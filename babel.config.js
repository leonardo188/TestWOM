module.exports = {
  presets: ['module:@react-native/babel-preset', 'nativewind/babel'],
  plugins: [
    '@babel/plugin-transform-export-namespace-from',
    
    [
      'module-resolver',
      {
        root: ['./src'], // folder utama
        alias: {
          '@': './src',   // alias @ -> src
        },
      },
    ],

    'react-native-reanimated/plugin', 
   ],
};
