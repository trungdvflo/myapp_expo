import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Text, View, ScrollView, StyleSheet, Button } from 'react-native';

import TaiKhoanMenu from './ScrTaiKhoanMenu';
import XeCuaToi from './ScrXeCuaToi'

const Stack = createNativeStackNavigator();

function TaiKhoan({ navigation, route }) {
  const { user } = route.params;
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>Home Screen Tai KHoan {user.name}</Text>
      <Button
        title="Go to Details"
        onPress={() => navigation.navigate('taikhoanmenu')}
      />
    </View>
  );
}

function XeYeuThich({ navigation }) {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>Home Screen XeYeuThich</Text>
      <Button
        title="Go to Details"
        onPress={() => navigation.navigate('taikhoanmenu')}
      />
    </View>
  );
}

function DiaChiCuaToi({ navigation }) {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>Home Screen DiaChiCuaToi</Text>
      <Button
        title="Go to Details"
        onPress={() => navigation.navigate('taikhoanmenu')}
      />
    </View>
  );
}

function TheCuaToi({ navigation }) {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>Home Screen TheCuaToi</Text>
      <Button
        title="Go to Details"
        onPress={() => navigation.navigate('taikhoanmenu')}
      />
    </View>
  );
}

function QuaTang({ navigation }) {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>Home Screen qua tang</Text>
      <Button
        title="Go to Details"
        onPress={() => navigation.navigate('taikhoanmenu')}
      />
    </View>
  );
}

function GioiThieuBanBe({ navigation }) {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>Home Screen DiaChiCuaToi</Text>
      <Button
        title="Go to Details"
        onPress={() => navigation.navigate('taikhoanmenu')}
      />
    </View>
  );
}
export default function TaiKhoanRoot() {
  return (
      <Stack.Navigator initialRootName = "taikhoanmenu">
        <Stack.Group screenOptions={{headerShown: false}} >
        <Stack.Screen name="taikhoanmenu" component={TaiKhoanMenu}></Stack.Screen>
        <Stack.Screen name="taikhoan" component={TaiKhoan}></Stack.Screen>
        <Stack.Screen name="xecuatoi" component={XeCuaToi}></Stack.Screen>
        <Stack.Screen name="xeyeuthich" component={XeYeuThich}></Stack.Screen>
        <Stack.Screen name="diachicuatoi" component={DiaChiCuaToi}></Stack.Screen>
        <Stack.Screen name="thecuatoi" component={TheCuaToi}></Stack.Screen>
        <Stack.Screen name="quatang" component={QuaTang}></Stack.Screen>
        <Stack.Screen name="gioithieubanbe" component={GioiThieuBanBe}></Stack.Screen>
        </Stack.Group>
        <Stack.Group screenOptions={{ presentation: 'modal',  }}>
          <Stack.Screen name="dangxuat" component={QuaTang} options={{title: 'Dang Xuat'}}></Stack.Screen>
          <Stack.Screen name="xoataikhoan" component={GioiThieuBanBe}></Stack.Screen>
        </Stack.Group>
      </Stack.Navigator>
  );
}