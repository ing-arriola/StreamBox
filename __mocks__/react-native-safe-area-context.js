import React from 'react';
import { View } from 'react-native';

export const SafeAreaProvider = ({ children }) => children;
export const SafeAreaView = ({ children, style }) => {
  return React.createElement(View, { style }, children);
};
export const useSafeAreaInsets = () => ({ top: 0, bottom: 0, left: 0, right: 0 });

export default {
  SafeAreaProvider,
  SafeAreaView,
  useSafeAreaInsets,
};
