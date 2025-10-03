import { useState } from 'react';
import { View, Text, StatusBar, StyleSheet, Animated, Image } from 'react-native';
import { Colors, ProgressBar } from 'react-native-paper';
import MyProgress from '../components/MyProgressBar';

export default function Init() {
  return (
    <View style={styles.container}>
      {/* <ProgressBar progress={0.5} color="#46FF33" /> */}
      <MyProgress style={styles.progressBar} animColor="#46FF33" ></MyProgress>
      {/* <Image source={require('../../assets/loading.gif')} ></Image> */}
      <Text style={{color:'#fff'}}>Loading...</Text>
      <StatusBar style="auto"/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressBar: {
    width: '90%',
    height: 10,
    backgroundColor: '#fff',
    borderRadius: 5,
    borderColor: '#555',
    flexDirection:"row"
  },
});