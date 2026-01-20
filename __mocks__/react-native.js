// Mock React Native module
const React = require('react');

const View = ({ children, style, ...props }) => 
  React.createElement('View', { style, ...props }, children);

const Text = ({ children, style, ...props }) =>
  React.createElement('Text', { style, ...props }, children);

const TouchableOpacity = ({ children, onPress, style, ...props }) =>
  React.createElement('TouchableOpacity', { onPress, style, ...props }, children);

const FlatList = ({ data, renderItem, keyExtractor, ...props }) => {
  const items = data?.map((item, index) => renderItem({ item, index })) || [];
  return React.createElement('FlatList', props, ...items);
};

const StyleSheet = {
  create: (styles) => styles,
  absoluteFillObject: {},
};

const ActivityIndicator = (props) =>
  React.createElement('ActivityIndicator', props);

const TextInput = (props) =>
  React.createElement('TextInput', props);

const ScrollView = ({ children, ...props }) =>
  React.createElement('ScrollView', props, children);

const Modal = ({ children, visible, ...props }) =>
  visible ? React.createElement('Modal', props, children) : null;

const Animated = {
  View: View,
  Value: class {
    constructor(val) {
      this._value = val;
    }
  },
  timing: () => ({
    start: (cb) => cb && cb(),
  }),
  spring: () => ({
    start: (cb) => cb && cb(),
  }),
  parallel: (animations) => ({
    start: (cb) => cb && cb(),
  }),
};

const Dimensions = {
  get: () => ({ width: 375, height: 812 }),
};

const Platform = {
  OS: 'ios',
  select: (obj) => obj.ios || obj.default,
};

const StatusBar = (props) =>
  React.createElement('StatusBar', props);

const RefreshControl = (props) =>
  React.createElement('RefreshControl', props);

const KeyboardAvoidingView = ({ children, ...props }) =>
  React.createElement('KeyboardAvoidingView', props, children);

module.exports = {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  TextInput,
  ScrollView,
  Modal,
  Animated,
  Dimensions,
  Platform,
  StatusBar,
  RefreshControl,
  KeyboardAvoidingView,
};
