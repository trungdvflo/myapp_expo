import * as React from 'react';
import { Text, View } from 'react-native';

export default function ThueXe() {
  console.log('New screen Thue Xe');
  React.useEffect(()=>{
    console.log('You are enter Thue Xe');

    return () => {
      console.log('You are left Thue Xe');
    };
  }, []);
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Thue xe!</Text>
    </View>
  );
}
