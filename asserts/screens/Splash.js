// import React, { useEffect, useRef,useState } from 'react';
// import { StyleSheet, View, Image, Animated,Text } from 'react-native';
// import AsyncStorage from '@react-native-async-storage/async-storage';

// const  Demosplash= ({ navigation }) => {
//   const [Login, setLogin] = useState(null);
//   const scaleValue = useRef(new Animated.Value(0)).current;
//   let timer; // Declare timer outside

//   useEffect(() => {
//     const scaleAnimation = Animated.timing(scaleValue, {
//       toValue: 1,
//       duration: 1000, // Adjust duration as needed
//       useNativeDriver: true,
//     });

//     const timer = setTimeout(() => {
//     navigation.navigate('Login'); 
//     }, 2000);

//     Animated.parallel([scaleAnimation.start(), timer]);

//     return () => {
//       clearTimeout(timer);
//     };
//   }, []);


//   useEffect(() => {
//     const checkLoginStatus = async () => {
//       const login = await AsyncStorage.getItem('RELOGIN');
//       const parsedLogin = login ? JSON.parse(login) : null; // Handle null/undefined cases
//       setLogin(parsedLogin);

//       const scaleAnimation = Animated.timing(scaleValue, {
//         toValue: 1,
//         duration: 1000, // Adjust duration as needed
//         useNativeDriver: true,
//       });

//       timer = setTimeout(() => { // Use the declared timer variable
//         if (parsedLogin) {
//           navigation.navigate('Main');
//         } else {
//           navigation.navigate('Login');
//         }
//       }, 2000);

//       Animated.parallel([scaleAnimation.start(), timer]);
//     };

//     checkLoginStatus();

//     return () => {
//       if (timer) {
//         clearTimeout(timer); // Clear the timer on unmount
//       }
//     };
//   }, [navigation, scaleValue]);

//   return (
    
//     <View style={styles.container}>
//       <Animated.View
//         style={[
//           styles.logoContainer,
//           {
//             transform: [{ scale: scaleValue }],
//           },
//         ]}>
//         <Image
//           source={require('../Image/slaeslogobgrvm.png')}
//           style={styles.logo}
//         />
        
//       </Animated.View>
//       <Text style={{alignSelf:'center',fontSize:12,color:'white',fontWeight:'bold',marginTop:-80}}>POWERED BY</Text>
//       <Text style={{alignSelf:'center',fontSize:12,color:'white',fontWeight:'bold'}}>MABERU CREATIONS PVT LTD</Text>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#000080',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   logoContainer: {
//     width: '90%',
//     height: '100%',
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor:"#000080"
//   },
//   logo: {
//     width: 380,
//     height: 380,
//     // resizeMode: 'cover',
//     borderRadius:250
//   },
// });

// export default Demosplash;


import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet, View, Image, Animated, Text } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Demosplash = ({ navigation }) => {
  const scaleValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const checkLoginStatus = async () => {
      const login = await AsyncStorage.getItem('RELOGIN');
      const parsedLogin = login ? JSON.parse(login) : null;

      // Animate the logo
      Animated.timing(scaleValue, {
        toValue: 1,
        duration: 1000, // Adjust duration as needed
        useNativeDriver: true,
      }).start();

      // Navigate after 2 seconds based on login status
      setTimeout(() => {
        if (parsedLogin) {
          navigation.navigate('Main');
        } else {
          navigation.navigate('Login');
        }
      }, 2000);
    };

    checkLoginStatus(); // Check login status on mount
  }, [navigation]);

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.logoContainer,
          {
            transform: [{ scale: scaleValue }],
          },
        ]}>
        <Image
          source={require('../Image/slaeslogobgrvm.png')}
          style={styles.logo}
        />
      </Animated.View>
      <Text style={styles.poweredBy}>POWERED BY</Text>
      <Text style={styles.company}>MABERU CREATIONS PVT LTD</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000080',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoContainer: {
    width: '90%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: "#000080",
  },
  logo: {
    width: 380,
    height: 380,
    borderRadius: 250,
  },
  poweredBy: {
    alignSelf: 'center',
    fontSize: 12,
    color: 'white',
    fontWeight: 'bold',
    marginTop: -80,
  },
  company: {
    alignSelf: 'center',
    fontSize: 12,
    color: 'white',
    fontWeight: 'bold',
  },
});

export default Demosplash;
