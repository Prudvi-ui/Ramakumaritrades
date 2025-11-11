import { StyleSheet, View, Text, Image, Dimensions, ScrollView, Alert, FlatList, ImageBackground } from 'react-native';
import { useTheme, Card, Button, TextInput } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { SafeAreaView } from 'react-native-safe-area-context';
import React, { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Student({ navigation }) {
    const [isLoading, setIsLoading] = useState(false);
    const [Id, setId] = useState('');
    const [Ename, setEname] = useState('');
    const [Pic, setPic] = useState('');
    const [Emails, setEmails] = useState('');
    const [phoneNumbers, setPhoneNumbers] = useState('');
    const { colors } = useTheme();



    const Profile = async () => {
        try {
            const employeeId = await AsyncStorage.getItem('EMPLOYEE_ID');
            setId(employeeId || '');
            const employeeName = await AsyncStorage.getItem('EMPLOYEE_NAME');
            setEname(employeeName || '');

            const phoneNumber = await AsyncStorage.getItem('EMPLOYEE_NUMBER');
            setPhoneNumbers(phoneNumber || '');

            const email = await AsyncStorage.getItem('EMAIL');
            setEmails(email || '');
        } catch (error) {
            console.error('Error fetching profile data:', error);
        }
    };

    const handleGetStarted = async () => {
        setIsLoading(true);
        try {
            const response = await fetch('https://10.0.2.2:3001/mob/employee/update-user', {
                method: 'POST',
                body: JSON.stringify({
                    employee_id: Id,
                    employee_name: Ename,
                    email: Emails,
                    mobile_number: phoneNumbers,
                }),
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json',
                },
            });

            console.log('Response Status:', response.status); // Log the response status

            if (!response.ok) {
                // Log the response text to understand the error
                const errorResponse = await response.text();
                console.error('Failed to update profile. Response:', errorResponse);
                throw new Error('Failed to update profile. Status: ' + response.status);
            }

            const data = await response.json();
            console.log("User updated successfully:", data);

            if (data.success) {
                const userData = data.data;

                // Save updated profile data in AsyncStorage if available
                if (userData.email) await AsyncStorage.setItem('EMAIL', userData.email);
                if (userData.employee_id) await AsyncStorage.setItem('EMPLOYEE_ID', userData.employee_id);
                if (userData.employee_name) await AsyncStorage.setItem('EMPLOYEE_NAME', userData.employee_name);
                if (userData.mobile_number) await AsyncStorage.setItem('EMPLOYEE_NUMBER', userData.mobile_number);
                
                navigation.goBack();
            }
        } catch (error) {
            console.error('Error updating user data:', error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        Profile();
    }, []);

    useEffect(() => {
        Profile();
    }, []);

    return (

        <SafeAreaView style={{ flex: 1, }}>
            <ImageBackground source={require("../Image/bgcolor.jpg")} style={{ flex: 1, justifyContent: 'center' }}>
                <ScrollView>
                    <View style={{ marginVertical: 80, margin: 30 }}>

                        <TextInput textAlign='left' textColor={colors.text} placeholderTextColor={colors.text} textContentType='name' mode='outlined' activeOutlineColor={colors.text} outlineColor={colors.e} placeholder='Name' contentStyle={{ borderRadius: 20, marginLeft: 10 }}
                            outlineStyle={{ borderRadius: 20 }}
                            value={Ename}
                            onChangeText={setEname}
                            style={{ fontSize: 18, width: '100%', marginTop: 20 }}></TextInput>

                        <TextInput textAlign='left' textColor={colors.text} placeholderTextColor={colors.text} textContentType='name' mode='outlined' activeOutlineColor={colors.text} outlineColor={colors.e} placeholder='Phone Number' contentStyle={{ borderRadius: 20, marginLeft: 10 }}
                            outlineStyle={{ borderRadius: 20 }}
                            value={phoneNumbers}
                            onChangeText={setPhoneNumbers}
                            style={{ fontSize: 18, width: '100%', marginTop: 20 }}></TextInput>
                        <TextInput textAlign='left' textColor={colors.text} placeholderTextColor={colors.text} textContentType='name' mode='outlined' activeOutlineColor={colors.text} outlineColor={colors.e} placeholder='Email' contentStyle={{ borderRadius: 20, marginLeft: 10 }}
                            outlineStyle={{ borderRadius: 20 }}
                            value={Emails}
                            onChangeText={setEmails}
                            style={{ fontSize: 18, width: '100%', marginTop: 20 }}></TextInput>

                        <Button contentStyle={{ flexDirection: 'row' }} buttonColor={colors.primary} labelStyle={{ fontSize: 20, fontWeight: 'bold', color: colors.text }} style={{ width: '30%', height: 50, borderColor: colors.primary, justifyContent: "center", alignSelf: 'center', borderRadius: 15, marginTop: 20, marginBottom: 30 }} onPress={handleGetStarted}>Save</Button >


                    </View>


                </ScrollView>

            </ImageBackground>
        </SafeAreaView>

    )
}


