import * as React from 'react';
import { Text, View, ScrollView, StyleSheet } from 'react-native';

import MyLetterItem from '../components/MyLetterItem';

export default function HopThu(props) {
  React.useEffect(()=>{
    console.log('You are enter Thue Xe');

    return () => {
      console.log('You are left Thue Xe');
    };
  }, []);
  const { style } = props;
  return (
  <View style={styles.container}>
    <View style={styles.topHeader}>
      <Text style={{fontSize: 25}}>Hộp thư thông báo</Text>
    </View>
    <ScrollView style={{flex: 1, width: '100%', paddingTop: 55}}>
      <View style={style}>
        <MyLetterItem style={{width: '100%', backgroundColor: 'aliceblue', borderBottomWidth: 1, borderBottomColor: 'green',}} 
          text="Tai khoan" description="Ql thong tin ca nhan" time={"ba ngay truoc"}
          icon="account-outline" avatar="chevron-right" />
        <MyLetterItem style={{width: '100%', }} 
          text="Tai khoan" description="Ql thong tin ca nhan" 
          icon="account-outline" avatar="chevron-right" />
        <MyLetterItem style={{width: '100%', }} 
          text="Tai khoan" description="Ql thong tin ca nhan" 
          icon="account-outline" avatar="chevron-right" />
        <MyLetterItem style={{width: '100%', }} 
          text="Tai khoan" description="Ql thong tin ca nhan" 
          icon="account-outline" avatar="chevron-right" />
        <MyLetterItem style={{width: '100%', }} 
          text="Tai khoan" description="Ql thong tin ca nhan" 
          icon="account-outline" avatar="chevron-right" />
        <MyLetterItem style={{width: '100%', }} 
          text="Tai khoan" description="Ql thong tin ca nhan" 
          icon="account-outline" avatar="chevron-right" />
        <MyLetterItem style={{width: '100%', }} 
          text="Tai khoan" description="Ql thong tin ca nhan" 
          icon="account-outline" avatar="chevron-right" />
        <MyLetterItem style={{width: '100%', }} 
          text="Tai khoan" description="Ql thong tin ca nhan" 
          icon="account-outline" avatar="chevron-right" />
        <MyLetterItem style={{width: '100%', }} 
          text="Tai khoan" description="Ql thong tin ca nhan" 
          icon="account-outline" avatar="chevron-right" />
        <MyLetterItem style={{width: '100%', }} 
          text="Tai khoan" description="Ql thong tin ca nhan" 
          icon="account-outline" avatar="chevron-right" />
        <MyLetterItem style={{width: '100%', }} 
          text="Tai khoan" description="Ql thong tin ca nhan" 
          icon="account-outline" avatar="chevron-right" />
        <MyLetterItem style={{width: '100%', }} 
          text="Tai khoan" description="Ql thong tin ca nhan" 
          icon="account-outline" avatar="chevron-right" />
        <MyLetterItem style={{width: '100%', }} 
          text="Tai khoan" description="Ql thong tin ca nhan" 
          icon="account-outline" avatar="chevron-right" />
        <MyLetterItem style={{width: '100%', }} 
          text="Tai khoan" description="Ql thong tin ca nhan" 
          icon="account-outline" avatar="chevron-right" />
        <MyLetterItem style={{width: '100%', }} 
          text="Tai khoan" description="Ql thong tin ca nhan" 
          icon="account-outline" avatar="chevron-right" />
      </View>
    </ScrollView>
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
  topHeader: {
    flexDirection: 'row',
    position: 'absolute',
    top: 0,
    width: '100%',
    height: 50,
    // borderBottomWidth: 1,
    borderBottomColor: 'gray',
    backgroundColor: 'green',
    zIndex: 1000,
    alignItems: 'center',
    justifyContent: 'center',
  },
});