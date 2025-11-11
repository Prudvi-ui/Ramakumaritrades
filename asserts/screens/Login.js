import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, Image, Alert, ImageBackground, ActivityIndicator } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import AsyncStorage from '@react-native-async-storage/async-storage';

const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export default function Welcome({ navigation }) {
  const [show, setShow] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const checkLoginStatus = async () => {
      const reLogin = await AsyncStorage.getItem('RELOGIN');
      const lastEmail = await AsyncStorage.getItem('LAST_EMAIL');

      if (lastEmail) {
        setEmail(lastEmail); // Prepopulate email field with the last used email
      }

      if (reLogin) {
        navigation.navigate('Main');
      }
    };
    checkLoginStatus();
  }, []);

  const handleGetStarted = async () => {
    setLoading(true);
    try {
      const payload = {
        email: email,
        password: password,
      };

      console.log('Payload Sent:', JSON.stringify(payload));

      const response = await fetch(
        'https://server.ramakumaritrades.co.in/mob/employee/login-user',
        {
          method: 'POST',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(payload),
        }
      );

      console.log('Response Status:', response.status);
      const responseText = await response.text();
      console.log('Response Text:', responseText);

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const data = JSON.parse(responseText); // Use JSON.parse to handle unexpected responses
      console.log('Parsed Response Data:', data);

      if (data?.data?.employee_id) {
        const userData = data.data;

        // Save user data to AsyncStorage
        await AsyncStorage.setItem('EMPLOYEE_ID', JSON.stringify(userData.employee_id));
        await AsyncStorage.setItem('EMPLOYEE_NAME', userData.employee_name);
        await AsyncStorage.setItem('EMAIL', userData.email);
        await AsyncStorage.setItem('EMPLOYEE_NUMBER', JSON.stringify(userData.mobile_number));
        await AsyncStorage.setItem('ROLE', userData.role);
        await AsyncStorage.setItem('AREA_NAME', userData.area_name);
        await AsyncStorage.setItem('AREA_ID', JSON.stringify(userData.area_id));
        await AsyncStorage.setItem('GENDER', userData.gender);

        if (userData.image) {
          await AsyncStorage.setItem('EMPLOYEE_PIC', userData.image);
        }

        // Mark the user as logged in
        await AsyncStorage.setItem('RELOGIN', JSON.stringify(true));

        console.log('User Data Stored:', userData);

        // Navigate to Main Screen
        navigation.navigate('Main');
      } else {
        Alert.alert('Error', 'Invalid Email or Password');
      }
    } catch (error) {
      Alert.alert('Invalid Email or Password');
      Alert.alert('Error', 'Unable to login. Please check your network or try again later.');
    } finally {
      setLoading(false);
    }
  };




  const handleLogin = () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill out all fields.');
      return;
    }

    if (!validateEmail(email)) {
      Alert.alert('Invalid Email', 'Please enter a valid email address.');
      return;
    }

    handleGetStarted();
  };

  return (
    <View style={{ backgroundColor: 'navy', flex: 1 }}>
      <ImageBackground source={require('../Image/bg1.jpg')} resizeMode='cover' style={{ flex: 1 }}>
        <Image source={require('../Image/RK.png')} resizeMode='contain' style={{ width: 150, height: 150, alignSelf: 'flex-end' }} />

        <View style={{ width: '95%', borderRadius: 40, height: '50%', padding: 30, marginTop: -50 }}>
          <Text style={{ color: 'white', fontSize: 40, marginVertical: 50, textAlign: 'center' }}>Welcome</Text>
          <Text style={{ color: 'white', fontSize: 30, marginVertical: 15, textAlign: 'center', marginTop: -30 }}>Login</Text>

          <View style={{ borderBottomWidth: 1, width: '100%', flexDirection: 'row', borderColor: 'white', alignItems: 'center' }}>
            <Icon name='email-box' size={35} color={"white"} />
            <TextInput
              placeholder='Email'
              placeholderTextColor={'white'}
              onChangeText={setEmail}
              value={email}
              cursorColor={"white"}
              style={{ flex: 1, marginLeft: 10, color: 'white', fontSize: 18 }}
            />
          </View>

          <View style={{ borderBottomWidth: 1, width: '100%', flexDirection: 'row', marginTop: 20, borderColor: 'white' }}>
            <Icon name='lock-outline' size={35} color={'white'} />
            <TextInput
              placeholder='Password'
              placeholderTextColor={'white'}
              secureTextEntry={!show}
              onChangeText={setPassword}
              cursorColor={"white"}
              style={{ flex: 1, marginLeft: 10, color: 'white', fontSize: 18 }}
            />
            <Icon name={show ? 'eye-outline' : 'eye-off-outline'} size={24} color={'white'} onPress={() => setShow(!show)} />
          </View>

          {loading ? (
            <ActivityIndicator size="large" color="white" style={{ marginTop: 30 }} />
          ) : (
            <TouchableOpacity
              onPress={handleLogin}
              activeOpacity={0.7}
              style={{ borderWidth: 1, width: '50%', backgroundColor: 'white', marginTop: 30, alignSelf: 'center', borderRadius: 15, borderColor: 'white' }}
            >
              <Text style={{ color: 'navy', textAlign: 'center', fontSize: 20, fontWeight: 'bold', padding: 10 }}>Login</Text>
            </TouchableOpacity>
          )}
        </View>
      </ImageBackground>
    </View>
  );
}