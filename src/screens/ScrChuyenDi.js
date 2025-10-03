import * as React from 'react';
import { Text, View, StyleSheet, TouchableOpacity, Image, ScrollView } from 'react-native';
import { CommonStyles } from '../js/CommonStyles';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import MyButton from '../components/MyButton';
import MyMenuItem from '../components/MyMenuItem';
// import { NavigationContainer } from '@react-navigation/native';
// import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';

function HomeScreen(props) {
  const { style } = props
  return (
    <View style={style}>
      <Text style={{padding: 15}}>Hiện tại bạn không có chuyến nào</Text>
      <Image style={{width: 390, height: 290}} source={require('../../assets/chuyenxe.jpeg')} />
      <MyButton icon="history" text="Xem lịch sử chuyến" style={{backgroundColor: 'green', color: 'white', margin: 15}} />
    </View>
  );
}

function SettingsScreen(props) {
  const { style } = props;
  return (<ScrollView style={{flex: 1, width: '100%', paddingTop: 55}}>
    <View style={style}>
      <MyMenuItem style={{width: '100%', backgroundColor: 'aliceblue', borderBottomWidth: 1, borderBottomColor: 'green',}} 
        text="Tai khoan" description="Ql thong tin ca nhan" 
        icon="account-outline" iconLeft="chevron-right" />
      <MyMenuItem style={{width: '100%', }} 
        text="Tai khoan" description="Ql thong tin ca nhan" 
        icon="account-outline" iconLeft="chevron-right" />
      <MyMenuItem style={{width: '100%', }} 
        text="Tai khoan" description="Ql thong tin ca nhan" 
        icon="account-outline" iconLeft="chevron-right" />
      <MyMenuItem style={{width: '100%', }} 
        text="Tai khoan" description="Ql thong tin ca nhan" 
        icon="account-outline" iconLeft="chevron-right" />
      <MyMenuItem style={{width: '100%', }} 
        text="Tai khoan" description="Ql thong tin ca nhan" 
        icon="account-outline" iconLeft="chevron-right" />
      <MyMenuItem style={{width: '100%', }} 
        text="Tai khoan" description="Ql thong tin ca nhan" 
        icon="account-outline" iconLeft="chevron-right" />
      <MyMenuItem style={{width: '100%', }} 
        text="Tai khoan" description="Ql thong tin ca nhan" 
        icon="account-outline" iconLeft="chevron-right" />
      <MyMenuItem style={{width: '100%', }} 
        text="Tai khoan" description="Ql thong tin ca nhan" 
        icon="account-outline" iconLeft="chevron-right" />
      <MyMenuItem style={{width: '100%', }} 
        text="Tai khoan" description="Ql thong tin ca nhan" 
        icon="account-outline" iconLeft="chevron-right" />
      <MyMenuItem style={{width: '100%', }} 
        text="Tai khoan" description="Ql thong tin ca nhan" 
        icon="account-outline" iconLeft="chevron-right" />
      <MyMenuItem style={{width: '100%', }} 
        text="Tai khoan" description="Ql thong tin ca nhan" 
        icon="account-outline" iconLeft="chevron-right" />
      <MyMenuItem style={{width: '100%', }} 
        text="Tai khoan" description="Ql thong tin ca nhan" 
        icon="account-outline" iconLeft="chevron-right" />
      <MyMenuItem style={{width: '100%', }} 
        text="Tai khoan" description="Ql thong tin ca nhan" 
        icon="account-outline" iconLeft="chevron-right" />
      <MyMenuItem style={{width: '100%', }} 
        text="Tai khoan" description="Ql thong tin ca nhan" 
        icon="account-outline" iconLeft="chevron-right" />
      <MyMenuItem style={{width: '100%', }} 
        text="Tai khoan" description="Ql thong tin ca nhan" 
        icon="account-outline" iconLeft="chevron-right" />
    </View></ScrollView>
  );
}

export default function ChuyenDi() {
  const listSrcs = [
    {component: HomeScreen, label: 'Thuê'},
    {component: SettingsScreen, label: 'Cho Thuê'},
  ];
  const [item, setItem] = React.useState({
    key: 1,
    component: listSrcs[1].component
  });
  function onPress(i, com) {
    setItem({
      key: i,
      component: com.component
    });
  }
  function getButtonViewActive(i) {
    return (item.key===i)? styles.buttonTextActive : {}
  }
  function getButtonTextActive(i) {
    return (item.key===i)? styles.buttonTextActive : {}
  }
  return (
    <View style={styles.container}>
      <View style={styles.topTap}>
        {listSrcs.map((com, i)=>{
          return <View style={[styles.buttonView, getButtonViewActive(i)]} key={i}>
            <TouchableOpacity
              style={styles.buttonTouch}
              onPress={()=>{onPress(i, com)}}
            >
              <Text style={[styles.buttonText, getButtonTextActive(i)]}> {com.label} </Text>
            </TouchableOpacity>
          </View>;
        })}
      </View>
      <item.component style={{ flex: 1, justifyContent: 'center', alignItems: 'center', width: '100%' }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  topTap: {
    flexDirection: 'row',
    position: 'absolute',
    top: 0,
    width: '100%',
    borderBottomWidth: 1,
    borderBottomColor: 'gray',
    zIndex: 1000
  },
  buttonView: {
    width: '50%',
    alignItems: 'center',
    alignContent: 'center',
  },
  buttonText: {
    width: '100%',
    textAlign: 'center',
    padding: 15,
    color: 'green',
  },
  buttonTextActive: {
    borderBottomWidth: 2,
    borderBottomColor: 'green',
    fontWeight: 'bold'
  },
  buttonTouch: {
    width: '100%',
    justifyContent: 'center', 
    alignItems: 'center'
  },
});
