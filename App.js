import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import SrcInit from './src/screens/ScrInit';
import SrcTabBottom from './src/screens/ScrTabBottom';

export default function App() {
  const [isLoadding, setIsLoadding] = useState(true);
  setTimeout(()=>{
    setIsLoadding(false);
  }, 10);

  if (isLoadding) {
    return (
      <SrcInit></SrcInit>
    );
  } else {
    return (
      <SrcTabBottom></SrcTabBottom>
    );
  }
}

