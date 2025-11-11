// import { View, Text, ScrollView, SafeAreaView, Alert, Dimensions, Image, ImageBackground } from 'react-native';
// import React, { useEffect, useState } from 'react';
// import { TextInput as PaperTextInput, Button, useTheme } from 'react-native-paper';
// import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { useNavigation, useRoute } from '@react-navigation/native';

// export default function Demoregistration({ navigation, route }) {
//   const { colors } = useTheme();
//   const [isLoading, setIsLoading] = useState(false);

//   // const route = useRoute(); // Access route
//   const [ShopName, setShopName] = useState("");
//   const [ShopNumber, setShopNumber] = useState('');
//   const [PhoneNumber, setPhoneNumber] = useState("");
//   const [UserName, setUserName] = useState("");
//   const [Email, setEmail] = useState('');
//   const [address, setAddress] = useState("");
//   const [Id,setId]=useState("");
//   const [name,setname]=useState("");
//   const [eId,seteId]=useState("")
//   const [ename,setEname]=useState("")




//   // const [postalcode, setPostalcode] = useState('');
//   const handleGetStarted = async () => {

//     setIsLoading(true);

//     try {
//       const response = await fetch('http://localhost:3000/mob/customer/create-customer', {
//         method: 'POST',
//         body: JSON.stringify({
//           employee_id: Id,
//           employee_name:ename,
//           area_id: eId,
//           customer_name: UserName,
//           email: Email,
//           phonenumber: PhoneNumber,
//           address: address,
//           shop_name: ShopName,
//           shop_number: ShopNumber,
//           area_name: name,
//         }),
//         headers: {
//           'Accept': 'application/json',
//           'Content-Type': 'application/json',
//         },
//       });

//       if (!response.ok) {
//         throw new Error('Failed to login. Status: ' + response.status);
//       }

//       const data = await response.json();
//       console.log("Stored data successfully ===> ", data);

//       if (data.success) {
//         navigation.goBack()
//       } else {
//         alert("");
//       }
//     } catch (error) {
//       Alert.alert(
//         "Email Already Registered",
//         "The email address you entered is already associated with an account. Please try logging in or use a different email.",
//         [{ text: "OK", onPress: () => console.log("OK Pressed") }]
//       );
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   useEffect(() => {
//     const fetchData = async () => {
//       const userID = await AsyncStorage.getItem("EMPLOYEE_ID");
//       console.log("userID",userID)
//       setId(userID);
//       const en = await AsyncStorage.getItem("EMPLOYEE_NAME");
//       setEname(en)
//       const areaName = await AsyncStorage.getItem("AreaName");
//       setname(areaName);
//       console.log("userID",areaName)

//       const areaid = await AsyncStorage.getItem("AreaId");
//       seteId(areaid);
//       console.log("userID",areaid)
//     };

//     fetchData();
//   }, []);


//   return (
//     <SafeAreaView style={{ flex: 1 }}>
//       <ImageBackground source={require("../Image/bgcolor.jpg")} style={{ flex: 1, justifyContent: 'center' }}>
//         <View style={{ flexDirection: 'row' }}>
//           <Icon name='arrow-left' size={35} color={'white'} style={{ marginLeft: 10, marginTop: 10 }} onPress={() => navigation.goBack()} />
//           {/* <Image source={require('../Image/Logoblack.png')} style={{ height: 30, width: 50, marginTop: 10, marginBottom: 10 }} /> */}
//         </View>
//         <View style={{ flex: 1, height: Dimensions.get('window').height }}>
//           <ScrollView>
//             <View style={{ alignItems: 'center', marginTop: 10 }}>
//               <Text style={{ fontSize: 35, color: "white", fontWeight: 'bold' }}>Add New Customer</Text>
//             </View>
//             <View style={{ margin: 40 }}>
//               <PaperTextInput
//                 mode="outlined"
//                 placeholder="Full Name"
//                 cursorColor='black'
//                 value={UserName}
//                 onChangeText={setUserName}
//                 contentStyle={{ borderRadius: 20, marginLeft: 10 }}
//                 outlineStyle={{ borderRadius: 20 }}
//                 style={{ fontSize: 18, width: '100%', }}
//               />
//               <PaperTextInput
//                 mode="outlined"
//                 placeholder="Email"
//                 cursorColor='black'
//                 value={Email}
//                 onChangeText={setEmail}
//                 contentStyle={{ borderRadius: 20, marginLeft: 10 }}
//                 outlineStyle={{ borderRadius: 20 }}
//                 style={{ fontSize: 18, width: '100%', marginTop: 20 }}
//               />
//               <PaperTextInput
//                 mode="outlined"
//                 placeholder="Phone Number"
//                 value={PhoneNumber}
//                 cursorColor='black'
//                 onChangeText={setPhoneNumber}
//                 contentStyle={{ borderRadius: 20, marginLeft: 10 }}
//                 outlineStyle={{ borderRadius: 20 }}
//                 style={{ fontSize: 18, width: '100%', marginTop: 20 }}
//               />
//               <PaperTextInput
//                 mode="outlined"
//                 placeholder="Shop Name"
//                 cursorColor='black'
//                 value={ShopName}
//                 onChangeText={setShopName}
//                 contentStyle={{ borderRadius: 20, marginLeft: 10 }}
//                 outlineStyle={{ borderRadius: 20 }}
//                 style={{ fontSize: 18, width: '100%', marginTop: 20 }}
//               />
//               <PaperTextInput
//                 mode="outlined"
//                 placeholder="Shop No"
//                 cursorColor='black'
//                 value={ShopNumber}
//                 onChangeText={setShopNumber}
//                 contentStyle={{ borderRadius: 35, marginLeft: 10 }}
//                 outlineStyle={{ borderRadius: 35 }}
//                 style={{ fontSize: 18, width: '100%', marginTop: 20 }}
//               />
//               <PaperTextInput
//                 mode="outlined"
//                 placeholder="Address"
//                 // value={address}
//                 cursorColor='black'
//                 // onChangeText={setAddress}
//                 contentStyle={{ borderRadius: 20, marginLeft: 10 }}
//                 outlineStyle={{ borderRadius: 20 }}
//                 style={{ fontSize: 18, width: '100%', marginTop: 20 }}
//               />
//               <Button
//                 contentStyle={{ flexDirection: 'row' }}
//                 buttonColor={"white"}
//                 labelStyle={{ fontSize: 20, fontWeight: 'bold', color: "black" }}
//                 style={{ width: '45%', height: 50, borderColor: colors.primary, justifyContent: "center", alignSelf: 'center', borderRadius: 10, marginTop: 40 }}
//                 onPress={handleGetStarted}
//                 loading={isLoading}
//                 disabled={isLoading}
//               >
//                 CREATE
//               </Button>
//             </View>
//           </ScrollView>
//         </View>
//       </ImageBackground>
//     </SafeAreaView>
//   );
// }



import { View, Text, ScrollView, SafeAreaView, Alert, Dimensions, ImageBackground } from 'react-native';
import React, { useEffect, useState } from 'react';
import { TextInput as PaperTextInput, Button, useTheme } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Demoregistration({ navigation }) {
  const { colors } = useTheme();
  const [isLoading, setIsLoading] = useState(false);

  const [ShopName, setShopName] = useState("");
  const [ShopNumber, setShopNumber] = useState('');
  const [PhoneNumber, setPhoneNumber] = useState("");
  const [UserName, setUserName] = useState("");
  const [Email, setEmail] = useState('');
  const [address, setAddress] = useState(""); // Ensure this is used properly
  const [Id, setId] = useState("");
  const [name, setname] = useState("");
  const [eId, seteId] = useState("");
  const [empname, setempname] = useState("");


  const handleGetStarted = async () => {
    if (!UserName || !address) {
      Alert.alert(
        "Missing Fields",
        "Please fill out all fields before proceeding.",
        [{ text: "OK" }]
      );
      return;
    }
  
   
    setIsLoading(true);
  
    try {
      const response = await fetch('https://server.ramakumaritrades.co.in/mob/customer/create-customer', {
        method: 'POST',
        body: JSON.stringify({
          employee_id: Id,
          employee_name:empname,
          area_id: eId,
          area_name: name,
          customer_name: UserName,
          email: Email || "", 
          phonenumber: PhoneNumber || "",
          address: address,
          shop_name: ShopName,
          shop_number: ShopNumber,
        }), 
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },    
      });
  
      const data = await response.json()
  
      if (!response.ok) {
        if (data.message === "Email Already Registered") {
          Alert.alert(
            "Email Already Registered",
            "The email address you entered is already associated with an account. Please try logging in or use a different email.",
            [{ text: "OK" }]
          );
        } else {
          Alert.alert("Error", data.message || "An unknown error occurred.", [{ text: "OK" }]);
        }
        return;
      }
  
      Alert.alert("Success", "Customer created successfully.", [
        { text: "OK", onPress: () => navigation.goBack() },
      ]);
    } catch (error) {
      // console.error("Error:", error);
      // Alert.alert(
      //   "Error",
      //   "Something went wrong. Please try again later.",
      //   [{ text: "OK" }]
      // );
      navigation.navigate("Nointernet");
    } finally {
      setIsLoading(false);
    }
  };
  

  useEffect(() => {
    const fetchData = async () => {
      const userID = await AsyncStorage.getItem("EMPLOYEE_ID");
      console.log("userID", userID);
      setId(userID);
      const username = await AsyncStorage.getItem("EMPLOYEE_NAME");
      setempname(username)

      const areaName = await AsyncStorage.getItem("AreaName");
      setname(areaName);
      console.log("areaName", areaName);

      const areaid = await AsyncStorage.getItem("AreaId");
      seteId(areaid);
      console.log("areaid", areaid);
    };

    fetchData();
  }, []);

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ImageBackground source={require("../Image/bgcolor.jpg")} style={{ flex: 1, justifyContent: 'center' }}>
        <View style={{ flexDirection: 'row' }}>
          <Icon name='arrow-left' size={35} color={'white'} style={{ marginLeft: 10, marginTop: 10 }} onPress={() => navigation.goBack()} />
        </View>
        <View style={{ flex: 1, height: Dimensions.get('window').height }}>
          <ScrollView>
            <View style={{ alignItems: 'center', marginTop: 10 }}>
              <Text style={{ fontSize: 35, color: "white", fontWeight: 'bold' }}>Add New Customer</Text>
            </View>
            <View style={{ margin: 40 }}>
              <PaperTextInput
                mode="outlined"
                placeholder="Full Name"
                cursorColor='black'
                value={UserName}
                onChangeText={setUserName}
                contentStyle={{ borderRadius: 20, marginLeft: 10 }}
                outlineStyle={{ borderRadius: 20 }}
                style={{ fontSize: 18, width: '100%' }}
              />
              <PaperTextInput
                mode="outlined"
                placeholder="Email"
                cursorColor='black'
                value={Email}
                onChangeText={setEmail}
                contentStyle={{ borderRadius: 20, marginLeft: 10 }}
                outlineStyle={{ borderRadius: 20 }}
                style={{ fontSize: 18, width: '100%', marginTop: 20 }}
              />
              <PaperTextInput
                mode="outlined"
                placeholder="Phone Number"
                value={PhoneNumber}
                cursorColor='black'
                onChangeText={setPhoneNumber}
                contentStyle={{ borderRadius: 20, marginLeft: 10 }}
                outlineStyle={{ borderRadius: 20 }}
                style={{ fontSize: 18, width: '100%', marginTop: 20 }}
              />
              <PaperTextInput
                mode="outlined"
                placeholder="Shop Name"
                cursorColor='black'
                value={ShopName}
                onChangeText={setShopName}
                contentStyle={{ borderRadius: 20, marginLeft: 10 }}
                outlineStyle={{ borderRadius: 20 }}
                style={{ fontSize: 18, width: '100%', marginTop: 20 }}
              />
              <PaperTextInput
                mode="outlined"
                placeholder="Shop No"
                cursorColor='black'
                value={ShopNumber}
                onChangeText={setShopNumber}
                contentStyle={{ borderRadius: 35, marginLeft: 10 }}
                outlineStyle={{ borderRadius: 35 }}
                style={{ fontSize: 18, width: '100%', marginTop: 20 }}
              />
              <PaperTextInput
                mode="outlined"
                placeholder="Address"
                value={address} // Bind value
                cursorColor='black'
                onChangeText={setAddress} // Update address state
                contentStyle={{ borderRadius: 20, marginLeft: 10 }}
                outlineStyle={{ borderRadius: 20 }}
                style={{ fontSize: 18, width: '100%', marginTop: 20 }}
              />
              <Button
                contentStyle={{ flexDirection: 'row' }}
                buttonColor={"white"}
                labelStyle={{ fontSize: 20, fontWeight: 'bold', color: "black" }}
                style={{ width: '45%', height: 50, borderColor: colors.primary, justifyContent: "center", alignSelf: 'center', borderRadius: 10, marginTop: 40 }}
                onPress={handleGetStarted}
                loading={isLoading}
                disabled={isLoading}
              >
                CREATE
              </Button>
            </View>
          </ScrollView>
        </View>
      </ImageBackground>
    </SafeAreaView>
  );
}