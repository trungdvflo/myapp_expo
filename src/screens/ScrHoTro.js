import React from 'react';
import { Text, View, StyleSheet, ScrollView, Image } from 'react-native';
// import { MaterialCommunityIcons, MaterialIcons } from '@expo/vector-icons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Constants from 'expo-constants';

import MyButton from '../components/MyButton';

export default function HoTro(props) {

  return (<ScrollView style={styles.container}>
    <View style={styles.paragraph}>
      <Text style={{fontSize: 15, padding: 15}}>
        Cần hỗ trợ nhanh vui lòng gọi 0933 xxx 819 (8:00 đến 20:00) hoặc gởi tin nhắn vào Fanpage
      </Text>
      <View style={{flexDirection: 'row', paddingBottom: 15, alignSelf: 'center', justifyContent: 'space-between', width: '80%'}} >
        <MyButton icon="phone-in-talk" text=" Gọi " style={{...styles.button, backgroundColor: 'green'}}
        // onPress={onPress}
        />
        <MyButton icon="chat-outline" text=" Nhắn tin" style={{...styles.button, borderColor: 'green', color: 'green', borderWidth: 1}}
        // onPress={onPress}
        />
        {/* <TouchableOpacity
          style={[styles.button, {borderColor: 'green', borderWidth: 1}]}
          // onPress={onPress}
        >
          <MaterialCommunityIcons name="chat-outline" size={22} color="green" />
          <Text style={styles.buttonChatText}>Nhắn tin</Text>
        </TouchableOpacity> */}
      </View>
    </View>
    <View>
      <Text style={styles.titleCard}>HƯỚNG DẪN</Text>
      <View style={{flexDirection: 'row'}}>
        <View style={[styles.viewArea, {paddingRight: 3}]}>
          <Image style={{width: '100%', height: '100%', borderRadius: 10}} source={require('../../assets/hoi-dap-nhanh.jpeg')} />
        </View>
        <View style={[styles.viewArea, {paddingLeft: 3}]}>
        <Image style={{width: '100%', height: '100%', borderRadius: 10}} source={require('../../assets/hoi-dap-nhanh.jpeg')} />
        </View>
      </View>
    </View>
    <View>
      <Text style={styles.titleCard}>THÔNG TIN</Text>
      <View style={{flexDirection: 'row'}}>
        <View style={[styles.viewArea, {}]}>
          <Image style={styles.thongTinImage} source={require('../../assets/hoi-dap-nhanh.jpeg')} />
          <Text>Thông tin công ty</Text>
        </View>
        <View style={[styles.viewArea, {}]}>
          <Image style={styles.thongTinImage} source={require('../../assets/hoi-dap-nhanh.jpeg')} />
          <Text>Chính sách và quy định</Text>
        </View>
      </View>
      <View style={{flexDirection: 'row'}}>
        <View style={[styles.viewArea, {}]}>
          <Image style={styles.thongTinImage} source={require('../../assets/hoi-dap-nhanh.jpeg')} />
          <Text>Thông tin công ty</Text>
        </View>
        <View style={[styles.viewArea, {}]}>
          <Image style={styles.thongTinImage} source={require('../../assets/hoi-dap-nhanh.jpeg')} />
          <Text>Chính sách và quy định</Text>
        </View>
      </View>
      <View style={{flexDirection: 'row'}}>
        <View style={[styles.viewArea, {}]}>
          <Image style={styles.thongTinImage} source={require('../../assets/hoi-dap-nhanh.jpeg')} />
          <Text>Thông tin công ty</Text>
        </View>
        <View style={[styles.viewArea, {}]}>
          <Image style={styles.thongTinImage} source={require('../../assets/hoi-dap-nhanh.jpeg')} />
          <Text>Chính sách và quy định</Text>
        </View>
      </View>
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
  button: {
    alignItems: "center",
    backgroundColor: "#DDDDDD",
    padding: 10,
    borderRadius: 25,
    flexDirection: 'row',
  },
  titleCard: {
    padding: 8,
    marginTop: 10,
    fontSize: 18,
  },
  viewArea: {
    width: '50%',
    height: 150,
    textAlign: 'center',
    alignContent: 'center',
    textAlignVertical: 'center',
    alignItems: 'center',
    justifyContent: 'center',
  },
  thongTinImage: {
    width: '50%',
    height: '50%',
    borderRadius: 30,
    marginBottom: 10
  },
})