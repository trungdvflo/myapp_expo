import React from 'react';
import { Text, View, StyleSheet, ScrollView, Image } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Constants from 'expo-constants';

import MyButton from '../components/MyButton';
import MyHeaderWithBack from '../components/MyHeaderWithBack';
import MyMenuItem from '../components/MyMenuItem';

export default function XeCuaToi(props) {
  const { navigation } = props;
  function gotoScr(name) {
    navigation.navigate(name, {user: {id: 1, name: 'Trung'}});
  }
  return (<ScrollView style={styles.container}>
    <MyHeaderWithBack icon='chevron-left' style={{color:'green'}} navigation={navigation} text='XE CỦA TÔI'/>
    <View style={styles.paragraph}>
      <Text style={{fontSize: 15, padding: 15}}>
        Cần hỗ trợ nhanh vui lòng gọi 0933 xxx 819 (8:00 đến 20:00) hoặc gởi tin nhắn vào Fanpage
      </Text>
    </View>
    <View style={{}}>
      <MyMenuItem style={{width: '100%', }} onPress={()=>gotoScr('xecuatoi')} 
        text="Danh sách xe" description="Quản lý xe cho thuê" 
        icon="account-outline" iconLeft="chevron-right" />
      <MyMenuItem style={{width: '100%', }} onPress={()=>gotoScr('xeyeuthich')}
        text="Định vị GPS" description="Quản lý " 
        icon="account-outline" iconLeft="chevron-right" />
      <MyMenuItem style={{width: '100%', }} onPress={()=>gotoScr('diachicuatoi')} 
        text="Ví chủ xe" description="Quản lý " 
        icon="account-outline" iconLeft="chevron-right" />
      <MyMenuItem style={{width: '100%', }} onPress={()=>gotoScr('thecuatoi')} 
        text="Hợp đồng mẫu" description="Quản lý " 
        icon="account-outline" iconLeft="chevron-right" />
      <MyMenuItem style={{width: '100%', }} onPress={()=>gotoScr('quatang')} 
        text="Đăng ký cho thuê" description="Quản lý " 
        icon="account-outline" iconLeft="chevron-right" />

    </View>
    </ScrollView>);
  }

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  paragraph: {
    margin: 8,
    fontSize: 13,
    fontWeight: 'bold',
    textAlign: 'center',
    alignContent: 'center',
    justifyContent: 'center',
    borderColor: 'green',
    borderWidth: 1,
    borderRadius: 5,
    padding: Constants.statusBarHeight,
  },
})