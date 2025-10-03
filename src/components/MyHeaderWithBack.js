import { useState } from 'react';
import { View, Text, StatusBar, StyleSheet, TouchableOpacity, Button } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

export default function MyHeaderWithBack(props) {
  const { navigation, style, text, icon } = props;

  return (
    <TouchableOpacity style={[styles.default, style]} onPress={()=>navigation.goBack()}>
      <View style={{height: '100%', width: 60, justifyContent: 'center', alignItems: 'center'}}>
        <MaterialCommunityIcons name={icon} size={50} color={style.color} />
      </View>
      <View style={{flex: 1, height: '100%', justifyContent: 'center', alignItems: 'center'}}>
        <Text style={{fontWeight: 'bold', fontSize: 15}}>{text}</Text>
      </View>
      <View style={{height: '100%', width: 60, justifyContent: 'center'}}>
        {/* <MaterialCommunityIcons name={iconLeft} size={50} color={style.color} /> */}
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
