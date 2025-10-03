import * as React from 'react';
import { Text, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createMaterialBottomTabNavigator } from '@react-navigation/material-bottom-tabs';
// import { MaterialCommunityIcons } from '@expo/vector-icons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

import ThueXe from './ScrThueXe';
import HoTro from './ScrHoTro';
import ChuyenDi from './ScrChuyenDi';
import HopThu from './ScrHopThu';
import TaiKhoanRoot from './ScrTaiKhoanRoot';


const Tab = createMaterialBottomTabNavigator();

function MyTabs() {
  const listItems = [
    { name: 'thue_xe', compo: ThueXe, icon: 'train-car', iconOutline: 'train-car', label: 'Thuê xe' },
    { name: 'chuyen_di', compo: ChuyenDi, icon: 'car-sports', iconOutline: 'car-estate', label: 'Chuyến đi' },
    { name: 'hop_thu', compo: HopThu, icon: 'email', iconOutline: 'email-outline', label: 'Hộp thư' },
    { name: 'ho_tro', compo: HoTro, icon: 'phone-in-talk', iconOutline: 'phone-in-talk-outline', label: 'Hỗ trợ' },
    { name: 'tai_khoan', compo: TaiKhoanRoot, icon: 'account', iconOutline: 'account-outline', label: 'Tài khoản' },
  ];
  return (
    <Tab.Navigator
      initialRouteName={listItems[4].name}
      activeColor="#fff"
      shifting={false}
      labelStyle={{ fontSize: 12}}
      style={{ backgroundColor: 'tomato', padding:0, margin: 0 }}
    >
      {listItems.map((item, i) => {
      return <Tab.Screen
        key={i}
        name={item.name}
        component={item.compo}
        // style={{padding:0, margin: 0}}
        options={{
          tabBarLabel: item.label,
          tabBarIcon: ({ color }) => (
            <MaterialCommunityIcons name={item.icon} color={color} size={30} />
          ),
        }}
      />      
      })}
    </Tab.Navigator>
  );
}

export default function Footer() {
  return (
    <NavigationContainer>
      <MyTabs />
    </NavigationContainer>
  );
}
