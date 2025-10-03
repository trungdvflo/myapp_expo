import * as React from 'react';
import { Text, View, ScrollView, StyleSheet } from 'react-native';

import MyMenuItem from '../components/MyMenuItem';

export default function TaiKhoanMenu(props) {
  React.useEffect(()=>{
    console.log('You are enter tk menu');

    return () => {
      console.log('You are left tk menu');
    };
  }, []);
  const { style, navigation } = props;
  function gotoScr(name) {
    navigation.navigate(name, {user: {id: 1, name: 'Trung'}});
  }
  return (
    <ScrollView style={styles.container}>
      <View style={styles.topHeader}>
        <Text style={{fontSize: 25}}>Tài khoản</Text>
      </View>
      <View style={{height: 8, borderBottomWidth: 1, borderBottomColor: 'green'}} />
      <View style={style}>
        <MyMenuItem style={{width: '100%', backgroundColor: 'aliceblue', borderBottomWidth: 1, borderBottomColor: 'green',}}  onPress={()=>gotoScr('taikhoan')}
          text="Tai khoan" description="Quản lý thông tin cái nhân" 
          icon="account-outline" iconLeft="chevron-right" />
        <MyMenuItem style={{width: '100%', }} onPress={()=>gotoScr('xecuatoi')} 
          text="Xe của tôi" description="Quản lý xe cho thuê" 
          icon="account-outline" iconLeft="chevron-right" />
        <MyMenuItem style={{width: '100%', }} onPress={()=>gotoScr('xeyeuthich')}
          text="Xe yêu thích" description="Quản lý " 
          icon="account-outline" iconLeft="chevron-right" />
        <MyMenuItem style={{width: '100%', }} onPress={()=>gotoScr('diachicuatoi')} 
          text="Địa chỉ của tôi" description="Quản lý " 
          icon="account-outline" iconLeft="chevron-right" />
        <MyMenuItem style={{width: '100%', }} onPress={()=>gotoScr('thecuatoi')} 
          text="Thẻ của tôi" description="Quản lý " 
          icon="account-outline" iconLeft="chevron-right" />
        <MyMenuItem style={{width: '100%', }} onPress={()=>gotoScr('quatang')} 
          text="Quà tặng" description="Quản lý " 
          icon="account-outline" iconLeft="chevron-right" />
        <MyMenuItem style={{width: '100%',}} onPress={()=>gotoScr('gioithieubanbe')} 
          text="Giới thiệu bạn bè" description="Quản lý " 
          icon="account-outline" iconLeft="chevron-right" />
        <View style={{height: 8, borderBottomWidth: 1, borderBottomColor: 'green'}} />
        <MyMenuItem style={{width: '100%'}} onPress={()=>gotoScr('dangxuat')} 
          text="Đăng xuất" description="Quản lý " 
          icon="account-outline" iconLeft="chevron-right" />
        <MyMenuItem style={{width: '100%', }} onPress={()=>gotoScr('xoataikhoan')} 
          text="Xoá tài khoản" description="Quản lý " 
          icon="account-outline" iconLeft="chevron-right" />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    // alignItems: 'center',
    // justifyContent: 'center',
  },
  topHeader: {
    flexDirection: 'row',
    width: '100%',
    height: 150,
    // borderBottomWidth: 1,
    borderBottomColor: 'gray',
    backgroundColor: 'green',
    alignItems: 'center',
    justifyContent: 'center',
    
  },
});