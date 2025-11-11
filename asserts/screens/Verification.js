import { View, Text, Image, ImageBackground, Dimensions, Alert } from 'react-native'
import React, { useEffect, useState } from 'react'
import { TextInput, Button, Card } from 'react-native-paper'
import Icon from 'react-native-vector-icons/MaterialCommunityIcons'
import { useTheme } from 'react-native-paper';

export default function Demoforgot({ navigation }) {
  const { colors } = useTheme();

  const [email, setemail] = useState("")
  const emaildetails = (name) => {
    setemail(name)
    console.log(name);
  }


  return (

    <View style={{ flex: 1, alignSelf: 'center', width: Dimensions.get('window').width }}>

      <Image source={require("../Image/password.jpg")} style={{ width: '35%', height: 151, alignSelf: 'center', margin: 9,justifyContent:'center' }}></Image>
      <Text style={{color:colors.b,alignSelf:'center',fontSize:24,fontWeight:'600',}}>Verification!</Text>
      <View style={{margin:7}}>
      <Text style={{color:colors.text,alignSelf:'center',fontSize:14,fontWeight:'600'}}>We will send you a verification link</Text>
      <Text style={{color:colors.text,alignSelf:'center',fontSize:14,fontWeight:'600'}}>For your Email.</Text>

      </View>
     
      <View style={{ height: 100,alignSelf:'center', }}></View>

      <View style={{ borderWidth: 1, borderColor: colors.text, padding: 1, backgroundColor: colors.primary, borderRadius: 5, justifyContent: 'center',width:'88%',alignSelf:'center' }}>
        <TextInput textAlign='left' textAlignVertical='center' textColor={colors.text} placeholderTextColor={colors.text} textContentType='name' activeUnderlineColor='transparent' underlineColor='transparent' placeholder='Email' onChangeText={emaildetails} value={email} style={{ fontSize: 18, width: '77%', backgroundColor: 'transparent', textAlignVertical: 'center', padding: 5, marginStart: -7 }} keyboardType='email-address'></TextInput>
      </View>

      <Button textColor={colors.primary} buttonColor={colors.e} labelStyle={{ fontSize: 18, }} style={{ width: '50%', height: 50, borderColor: 'white', justifyContent: "center", alignSelf: 'center', margin: 9 }} onPress={()=>navigation.navigate('Confirmpassword')}>
        Send
      </Button >

    </View>

  )
}


