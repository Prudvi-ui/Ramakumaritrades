import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import React, { useEffect, useState } from 'react';
import { useTheme, Button } from 'react-native-paper';
import { launchImageLibrary } from 'react-native-image-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Profile({ navigation }) {
  const [url, setUrl] = useState('');
  const [userIDs, setUserIDs] = useState('');
  const [userNames, setUserNames] = useState('');
  const [Emails, setEmails] = useState('');
  const [phoneNumbers, setPhoneNumbers] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const Profile = async () => {
    const userID = await AsyncStorage.getItem("ID");
    setUserIDs(userID);
    const userName = await AsyncStorage.getItem("USERNAME");
    setUserNames(userName);
    const PhoneNumber = await AsyncStorage.getItem('PHONENUMBER');
    setPhoneNumbers(PhoneNumber);
    const Email = await AsyncStorage.getItem('EMAIL');
    setEmails(Email);
  }
//   const handleGetStarted = async () => {

//     setIsLoading(true); // Start loading
//     try {
//       const userID = await AsyncStorage.getItem('ID');
//       if (!userID) {
//         console.error('User ID is null');
//         return;
//       }
//       console.log('Fetched user ID from AsyncStorage:', userID);
//       setUserIDs(userID);

//       const response = await fetch('https://10.0.2.2:3000/user/get-user-by-id', {
//         method: 'POST',
//         body: JSON.stringify({
//           user_id: userID,
//         }),
//         headers: {
//           'Accept': 'application/json',
//           'Content-Type': 'application/json',
//         },
//       });

//       if (!response.ok) {
//         throw new Error('Failed to fetch profile data. Status: ' + response.status);
//       }
//       const data = await response.json();
//       if (data.success) {
       
//       }
//     } catch (error) {
//       console.error('Error fetching data:', error);
//     } finally {
//       setIsLoading(false); // Stop loading
//     }
//   };

  const option = {
    mediaType: 'photo',
    quality: 1,
    title: 'Select Image',
  };

  const image = async () => {
    console.log('Image Pressed!');

    try {
      const response = await launchImageLibrary(option);
      console.log('========>', response);

      if (response.didCancel) {
        console.log('User cancelled image picker');
      } else if (response.errorCode) {
        console.log('ImagePicker Error: ', response.errorMessage);
      } else {
        const uri = response.assets && response.assets[0].uri;
        setUrl(uri);
        // You need to define what UpdatedUserData does or comment it out if not used.
        // UpdatedUserData(image); // Uncomment or define this if needed.
      }
    } catch (error) {
      console.error('Error picking image:', error);
    }
  };

//   useEffect(() => {
//     handleGetStarted();
//     Profile()
//   }, []);

  const { colors } = useTheme();

  return (
    <View style={{ flex: 1, backgroundColor: colors.primary }}>
      <TouchableOpacity onPress={image}>
        {url ? (
          <Image source={{ uri: url }} style={styles.profileImage} />
        ) : (
          <Image
            source={require('../Image/profile.png')}
            style={styles.defaultImage}
          />
        )}
      </TouchableOpacity>
      <Text style={[styles.text, { color: colors.text, marginLeft: 30 }]}>Name:Prudvi</Text>
      <Text style={[styles.text, { color: colors.text }]}>Phone Number: 6305929127</Text>
      <Text style={[styles.text, { color: colors.text }]}>Email: prudvi@gmail.com</Text>

      <Button
        contentStyle={{ flexDirection: 'row' }}
        buttonColor={colors.e}
        labelStyle={{ fontSize: 20, fontWeight: 'bold', color: colors.primary }}
        style={styles.editButton}
        onPress={() => navigation.navigate('Editprofile')}
      >
        Edit
      </Button>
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
    bottom: 35,
    borderRadius: 50,
    height: 95,
    width: 95,
    marginTop: 60,
  },
  text: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 3,
    alignSelf: 'center',
    justifyContent: 'center',
  },
  editButton: {
    width: '44%',
    height: 50,
    borderColor: 'primary',
    justifyContent: 'center',
    alignSelf: 'center',
    borderRadius: 5,
    margin: 9,
  },
});


