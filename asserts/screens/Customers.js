// import { View, Text, Image, TouchableOpacity, FlatList, ScrollView,} from 'react-native';
// import React, { useState,useTheme,useEffect } from 'react';
// import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
// import { TextInput,Button } from 'react-native-paper';

// export default function Shops({ navigation }) {
//     const [customers, setCustomers] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [employeeId, setEmployeeId] = useState(null); // State to store employee ID
//     const API_URL = 'https://10.0.2.2:3001/mob/customer/get-all-customer';

//     // Fetching areas
//     const fetchCustomers = async (userID) => {
//         setLoading(true);
//       try {
//         const response = await fetch(API_URL, {
//           method: 'GET',
//           headers: {
//             'Accept': 'application/json',
//             'Content-Type': 'application/json',
//           },
//         });

//         if (response.ok) {
//           const data = await response.json();
//           console.log("Fetched costomers data:", data);
//           if (data.success && data.data.length > 0) {
//             const filteredCategories = data.data.filter((item) =>
//                 item.employee_id=== userID
//               );
//             setCustomers(filteredCategories);
//             // console.log("area_id===>",data.data.area_id)
//           } else if (!data.success) {
//             Alert.alert('Failed to fetch area data');
//           }
//         } else {
//           const errorText = await response.text();
//           console.error('Error fetching area data:', errorText);
//           Alert.alert("Error", "Invalid server response. Please check your connection or try again later.");
//         }
//       } catch (error) {
//         console.error('Error fetching area data:', error.message || error);
//         Alert.alert("Error", "Error fetching data. Please check your connection or try again later.");
//       } finally {
//         setLoading(false);
//       }
//     };

//     const shops = [
//         { id: 1, name: 'Vijay supermarket' },
//         { id: 2, name: 'Prudvi kirana shop' },
//         { id: 3, name: 'Vamsi wholesale shop' },
//         { id: 4, name: 'Srinu wholesale shop' },
//         { id: 5, name: 'Veera wholesale shop' },
//         { id: 6, name: 'Vinay wholesale shop' },
//     ];

//     const renderShop = ({ item }) => (
//         <TouchableOpacity
//             activeOpacity={0.7}
//             onPress={() => navigation.navigate('CustomerDetails')}
//         >
//             <View
//                 style={{
//                     flexDirection: 'row',
//                     alignItems: 'center',
//                     justifyContent: 'space-between',
//                     paddingHorizontal: 20,
//                     borderBottomWidth: 1,
//                     marginHorizontal: 30,
//                     marginTop: 30,
//                     borderColor: 'gray',
//                 }}
//             >
//                 <Text
//                     style={{ color: 'black', fontWeight: 'bold', fontSize: 20, marginBottom: 10 }}
//                 >
//                     {item.name}
//                 </Text>
//                 <Icon name="chevron-right" size={30} color={"black"} />
//             </View>
//         </TouchableOpacity>
//     );
//     useEffect(() => {
//         const getUserID = async () => {
//             const userID = await AsyncStorage.getItem("EMPLOYEE_ID");
//             console.log("userID", userID); // Log the userID correctly
//             // setEmployeeId(userID); // Store the employee ID
//             await fetchCustomers(userID); // Fetch customers after setting employeeId
//         };

//         getUserID();
//     }, []);
//     return (
//         <View style={{ flex: 1 }}>

//             {/* <View
//                 style={{
//                     flexDirection: 'row',
//                     alignItems: 'center',
//                     backgroundColor: 'navy',
//                     padding: 10,
//                     gap: 10,
//                 }}
//             >
//                 <Icon name="arrow-left" size={24} color={"white"} />
//                 <Text style={{ color: 'white', fontSize: 20 }}>Shops</Text>
//             </View> */}
//             <View style={{ alignItems: 'center' }}>
//                 <TextInput
//                     mode="outlined"
//                     textAlign="left"
//                     cursorColor="black"
//                     contentStyle={{
//                         borderRadius: 20,
//                     }}
//                     placeholder="Search Customer"
//                     outlineStyle={{ borderRadius: 20 }}
//                     style={{
//                         fontSize: 15,
//                         width: '95%',
//                         margin: 20,
//                         height: 40,
//                     }}
//                     left={<TextInput.Icon icon="magnify" />}
//                 />
//             </View>
//             <View style={{alignItems:"flex-end",borderRadius:80,borderWidth:1,width:"10%",alignSelf:"flex-end",margin:15,alignItems:'center',backgroundColor:'black'}}>
//             <Icon name="account-multiple-plus" size={34} color={"white"} onPress={()=>navigation.navigate("Registration")} /> 
//             </View>  
//             <ScrollView>
//                 <FlatList
//                     data={customers}
//                     renderItem={renderShop}
//                     keyExtractor={(item) => item.id.toString()}
//                 />
//             </ScrollView>
//         </View>
//     );
// }


 