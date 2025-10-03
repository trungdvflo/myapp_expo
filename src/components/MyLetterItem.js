import { useState } from 'react';
import { View, Text, StatusBar, StyleSheet, TouchableOpacity } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

export default function MyLetterItem(props) {
  const { onPress, style, text, description, time, icon, avatar } = props;
  return (
    <TouchableOpacity style={[styles.default, style]} onPress={onPress}>
      <View style={{height: '100%', width: 70, justifyContent: 'center', alignItems: 'center'}}>
        <MaterialCommunityIcons name={icon} size={50} color={style.color} />
      </View>
      <View style={{flex: 1, height: '100%'}}>
        <Text style={{padding: 10, fontWeight: 'bold'}}>{text}</Text>
        <Text style={{padding: 10, paddingTop: 0}}>{description}</Text>
        <Text style={{padding: 10, paddingTop: 0, fontStyle: 'italic'}}>{time}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  default: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: 'aliceblue',
    borderBottomWidth: 1,
    borderBottomColor: 'green',
  }
});
