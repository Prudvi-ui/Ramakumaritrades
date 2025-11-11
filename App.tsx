import React, { useEffect, useState } from 'react';
import { View, Text, Image, Keyboard } from 'react-native';
// import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import 'react-native-gesture-handler';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Splash from './asserts/screens/Splash.js';
import Registration from './asserts/screens/Registration.js';
import Verification from './asserts/screens/Verification';
import Brands from './asserts/screens/Brands.js';
import Confirmpassword from './asserts/screens/Confirmpassword';
import Home from './asserts/screens/Home';
import Success from './asserts/screens/Success';
import Orders from './asserts/screens/Orders';
// import Brandareas from './asserts/screens/Brandareas.js';
import Products from './asserts/screens/Products.js';
// import CustomerDetails from './asserts/screens/Customerdetails.js';
import Login from './asserts/screens/Login.js';
import Cart from './asserts/screens/cart.js';
import Casio from './asserts/screens/Casio.js';
import Profile from './asserts/screens/Profile.js';
import Editeprofile from './asserts/screens/Editprofile.js';
import Personprofile from './asserts/screens/Personprofile.js';
import Customerorders from './asserts/screens/Customerorders.js';
import customerbrands from './asserts/screens/customerbrands.js';
import Allproducts from './asserts/screens/Allproducts.js';
import areacustomers from './asserts/screens/areacustomers.js';
import areacustomerdetails from './asserts/screens/areacustomerdetails.js';
import Editcart from './asserts/screens/Editcart.js'
import Invoice from './asserts/screens/Invoice.js';
import Nointernet from './asserts/screens/Nointernet.js';
import Mainproduct from './asserts/screens/Mainproduct.js'
import { NavigationContainer, createNavigationContainerRef } from '@react-navigation/native';

const navigationRef = createNavigationContainerRef();
const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer ref={navigationRef}>
      <Stack.Navigator
        initialRouteName='Splash'
        screenOptions={{
          headerStyle: {
            backgroundColor: '#000080',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Stack.Screen name='Splash' component={Splash} options={{ headerShown: false }} />
        <Stack.Screen name='Registration' component={Registration} options={{ headerShown: false }} />
        <Stack.Screen name='Verification' component={Verification} options={{ headerShown: true }} />
        <Stack.Screen name='Brands' component={Brands} options={{ headerShown: true }} />
        <Stack.Screen name='Confirmpassword' component={Confirmpassword} options={{ headerShown: true }} />
        <Stack.Screen name='Home' component={Home} options={{ headerShown: true }} />
        {/* <Stack.Screen name='Brandareas' component={Brandareas} options={{ headerShown: false }} /> */}
        <Stack.Screen name='Success' component={Success} options={{ headerShown: false }} />
        <Stack.Screen name='Orders' component={Orders} options={{ headerShown: false }} />
        <Stack.Screen name='Products' component={Products} options={{ headerShown: false }} />
        {/* <Stack.Screen name='CustomerDetails' component={CustomerDetails} options={{ headerShown: true }} /> */}
        <Stack.Screen name='Login' component={Login} options={{ headerShown: false }} />
        <Stack.Screen name='Cart' component={Cart} options={{ headerShown: true }} />
        <Stack.Screen name='Casio' component={Casio} options={{ headerShown: true }} />
        <Stack.Screen name="Main" component={TabStackNav} options={{ headerShown: false }} />
        <Stack.Screen name='Profile' component={Profile} options={{ headerShown: true }} />
        <Stack.Screen name='Editeprofile' component={Editeprofile} options={{ headerShown: true }} />
        <Stack.Screen name='Personprofile' component={Personprofile} options={{ headerShown: true }} />
        <Stack.Screen name='Customerorders' component={Customerorders} options={{ headerShown: false }} />
        <Stack.Screen name='Allproducts' component={Allproducts} options={{ headerShown: false }} />
        <Stack.Screen name='customerbrands' component={customerbrands} options={{ headerShown: false }} />
        <Stack.Screen name='areacustomers' component={areacustomers} options={{ headerShown: false }} />
        <Stack.Screen name='areacustomerdetails' component={areacustomerdetails} options={{ headerShown: false }} />
        <Stack.Screen name='Editcart' component={Editcart} options={{ headerShown: false }} />
        <Stack.Screen name='Invoice' component={Invoice} options={{ headerShown: false }} />
        <Stack.Screen name='Nointernet' component={Nointernet} options={{ headerShown: false }} />
        <Stack.Screen name='Mainproduct' component={Mainproduct} options={{ headerShown: false }} />

      </Stack.Navigator>
    </NavigationContainer>
  );
}


const TabStackNav = () => {
  const [isKeyboardVisible, setKeyboardVisible] = useState(false);

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      () => setKeyboardVisible(true) // Hide tabs when keyboard is open
    );
    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      () => setKeyboardVisible(false) // Show tabs when keyboard is closed
    );

    return () => {
      keyboardDidShowListener.remove();
      keyboardDidHideListener.remove();
    };
  }, []);

  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={{
        tabBarShowLabel: false, // Hides the label
        tabBarStyle: isKeyboardVisible
          ? { display: 'none' }
          : {
              height: '7.8%',
              backgroundColor: '#333',
              borderTopWidth: 0,
              borderRadius: 25,
              position: 'absolute',
              left: 10,
              right: 10,
              bottom: 15,
              elevation: 5,
              shadowColor: '#000',
              shadowOpacity: 0.3,
              shadowRadius: 15,
            },
        tabBarItemStyle: {
          justifyContent: 'center',
          alignItems: 'center',
        },
        tabBarIconStyle: {
          justifyContent: 'center',
          alignItems: 'center',
        },
        tabBarActiveTintColor: '#fff',
        tabBarInactiveTintColor: '#aaa',
      }}
    >
      <Tab.Screen
        name="Orders"
        component={Orders}
        options={{
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <Icon name="clipboard-list" size={35} color={focused ? '#fff' : '#aaa'} />
          ),
        }}
      />
      <Tab.Screen
        name="Home"
        component={Home}
        options={{
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <Icon name="home" size={35} color={focused ? '#fff' : '#aaa'} />
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={Profile}
        options={{
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <Icon name="account-circle" size={35} color={focused ? '#fff' : '#aaa'} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

