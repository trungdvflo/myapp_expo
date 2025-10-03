import { useState } from 'react';
import { View, Text, StatusBar, StyleSheet, TouchableOpacity } from 'react-native';
import { CommonStyles } from '../js/CommonStyles';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

export default function MyButton(props) {
  const {text, icon, onPress, style} = props;
  const txColor = style.color? style.color:'white';

  return (
    <TouchableOpacity
      style={[CommonStyles.button, style]}
      onPress={onPress}
    >
      <MaterialCommunityIcons name={icon} size={26} color={txColor} />
      <Text style={[CommonStyles.buttonText, {color: txColor}]}> {text} </Text>
    </TouchableOpacity>
  );
}
