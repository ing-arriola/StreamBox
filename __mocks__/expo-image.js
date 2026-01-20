import React from 'react';
import { View } from 'react-native';

export const Image = ({ style, ...props }) => {
  return React.createElement(View, { style, ...props });
};

export default { Image };
