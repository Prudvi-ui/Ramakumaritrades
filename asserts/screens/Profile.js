import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, Image, ImageBackground } from 'react-native';
import { useTheme, Button } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { launchImageLibrary } from 'react-native-image-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Profile({ navigation }) {
    const { colors } = useTheme();
    const [url, setUrl] = useState('');
    const [Ename, setEname] = useState('');
    const [Pic, setPic] = useState('');
    const [Emails, setEmails] = useState('');
    const [phoneNumbers, setPhoneNumbers] = useState('');

    const option = {
        mediaType: 'photo',
        quality: 1,
        title: 'Select Image',
    };

    const image = async () => {
        console.log('Image Pressed!');

        try {
            const response = await launchImageLibrary(option);
            if (response.didCancel) {
                console.log('User cancelled image picker');
            } else if (response.errorCode) {
                console.log('ImagePicker Error: ', response.errorMessage);
            } else {
                const uri = response.assets && response.assets[0].uri;
                if (uri) setUrl(uri);
            }
        } catch (error) {
            console.error('Error picking image:', error);
        }
    };

    const handleSignout = async () => {
        Alert.alert(
            'Confirm Signout',
            'Are you sure you want to sign out?',
            [
                {
                    text: 'Cancel',
                    onPress: () => console.log('Signout Cancelled'),
                    style: 'cancel',
                },
                {
                    text: 'OK',
                    onPress: async () => {
                        // Save email to AsyncStorage before logging out
                        const storedEmail = await AsyncStorage.getItem('EMAIL');
                        if (storedEmail) {
                            await AsyncStorage.setItem('LAST_EMAIL', storedEmail);
                        }

                        // Clear login-related data
                        await AsyncStorage.removeItem('EMAIL');
                        await AsyncStorage.removeItem('PASSWORD');
                        await AsyncStorage.removeItem('RELOGIN');

                        // Reset navigation stack and go to Login screen
                        navigation.reset({
                            index: 0,
                            routes: [{ name: 'Login' }],
                        });
                    },
                },
            ],
            { cancelable: false }
        );
    };

    const loadProfileData = async () => {
        const userName = await AsyncStorage.getItem("EMPLOYEE_NAME");
        console.log(userName)
        setEname(userName || '');

        const PhoneNumber = await AsyncStorage.getItem('EMPLOYEE_NUMBER');
        setPhoneNumbers(PhoneNumber || '');
        console.log(PhoneNumber)

        const Email = await AsyncStorage.getItem('EMAIL');
        setEmails(Email || '');
        console.log(Email)

        const Pic = await AsyncStorage.getItem('EMPLOYEE_PIC');
        setPic(Pic || '');
        console.log(Pic)

    };

    useEffect(() => {
        loadProfileData();
    }, []);

    return (
        <View style={{ flex: 1, backgroundColor: colors.primary, justifyContent: 'center' }}>
            <ImageBackground source={require("../Image/bgcolor.jpg")} style={{ flex: 1, justifyContent: 'center' }}>
                <View style={{ flex: 1, marginVertical: 89 }}>
                    {/* <TouchableOpacity onPress={image}>
                        {url ? (
                            <Image source={{ uri: url }} style={styles.profileImage} />
                        ) : (
                        )}
                    </TouchableOpacity> */}
                        <Image
                            source={{ uri: `https://server.ramakumaritrades.co.in/storage/userdp/${Pic}` }}
                            style={styles.defaultImage}
                        />
                    <View style={{alignSelf:'center'}}>
                    <Text style={styles.text}>Name: {Ename}</Text>
                    <Text style={[styles.text, { color: colors.primary }]}>Phone Number: {phoneNumbers}</Text>
                    <Text style={[styles.text, { color: colors.primary }]}>Email: {Emails}</Text>
                    </View>

                    <Button
                        contentStyle={{ flexDirection: 'row' }}
                        buttonColor={colors.primary}
                        labelStyle={{ fontSize: 20, fontWeight: 'bold', color: colors.text }}
                        style={{ width: '30%', height: 50, borderColor: colors.primary, justifyContent: "center", alignSelf: 'center', borderRadius: 25, marginTop: 20, marginBottom: 30 }}
                        onPress={handleSignout}
                    >
                        Logout
                    </Button>
                </View>
            </ImageBackground>
        </View>
    );
}

const styles = StyleSheet.create({
    profileImage: {
        justifyContent: 'center',
        alignSelf: 'center',
        borderRadius: 50,
        height: 95,
        width: 95,
        marginTop: 60,
    },
    defaultImage: {
        justifyContent: 'center',
        padding: 10,
        alignSelf: 'center',
        alignItems:"center",
        // bottom: 35,
        borderRadius: 60,
        height: 120,
        width: 120,
        marginTop: 60,
    },
    text: {
        fontSize: 18,
        fontWeight: 'bold',
        marginTop: 5,
        marginLeft: 35,
        color: 'white',
    },
});
