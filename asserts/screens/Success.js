import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native'
import React from 'react'
import { useTheme, Card, Button } from 'react-native-paper'
import Icon from 'react-native-vector-icons/MaterialCommunityIcons'
import { Dropdown } from 'react-native-element-dropdown';
import { useState, useEffect } from 'react';
import LottieView from 'lottie-react-native';




export default function Success({ navigation }) {
    const { colors } = useTheme();
    const home1 = () => {
        navigation.navigate("Main")
    }

    const home2 = () => {
        navigation.navigate("Track")
    }
    return (

        <View style={{ flex: 1, backgroundColor: colors.primary, justifyContent: 'center' }}>

            <LottieView
                source={require('../sucess1.json')} // Path to your Lottie animation JSON file
                autoPlay
                loop
                style={{ width: 330, height: 330, alignItems: 'center', alignSelf: 'center' }}
            />
            <Text style={{ color: colors.text, justifyContent: 'center', fontSize: 19, fontWeight: 'bold', marginTop: 14, alignSelf: 'center' }}>Order Successfully Placed</Text>
            {/* <Text style={{ color: colors.text, justifyContent: 'center', fontSize: 15, fontWeight: '600', marginTop: 7, alignSelf: 'center' }}>Order ID:323456</Text> */}
            <Button contentStyle={{ flexDirection: 'row' }} buttonColor={colors.icon} labelStyle={{ fontSize: 16, fontWeight: 'bold', color: colors.primary }} style={{ width: '65%', height: 46, borderColor: colors.primary, justifyContent: "center", alignSelf: 'center', borderRadius: 5, margin: 12 }} onPress={home2} >
                Track Order
            </Button >
            <View style={{alignItems:'center'}}>
            <TouchableOpacity onPress={home1}>
            <Icon name='home-circle' size={34} color={"blue"}style={{alignSelf:'center'}}/>
            <Text style={{fontSize:18,alignSelf:'center',color:'blue'}}>Home</Text>
            </TouchableOpacity>
            </View>
        </View>



    )


} 





//   const bottomItem = ({ index, item }) => {
//     const weights = [item.weight_1, item.weight_2, item.weight_3, item.weight_4].filter(Boolean);
//     const costs = [item.price_1, item.price_2, item.price_3].filter(Boolean);

//     const handleSelection = (selectedIndex) => {
//       setSelectedWeight(selectedIndex);
//       const selectedWeight = weights[selectedIndex];
//       const selectedPrice = costs[selectedIndex] || 0;

//       handleAdd1(selectedIndex, item.product_id, item.product_name, selectedPrice, item.product_image, selectedWeight);
//     };

//     return (
//       <View style={{ display: visibility[item.id] ? 'flex' : 'none', borderColor: 'black', padding: 10, width: 400, alignSelf: 'center' }}>
//         <Icon name="close-circle-outline" color="black" size={30} style={{ alignSelf: 'flex-end', marginRight: 10 }} onPress={() => setVisibility({ ...visibility, [item.id]: false })} />
//         <View style={{ borderBottomWidth: 1, borderColor: 'lightgray' }}>
//           <View style={{ flexDirection: 'row', gap: 20, paddingBottom: 10, margin: 10 }}>
//             <Image source={{ uri: `https://10.0.2.2:3001/storage/userdp/${item.product_image}` }} resizeMode="cover" style={{ width: 70, height: 70, borderWidth: 1, borderColor: 'lightgray', borderRadius: 10 }} />
//             <View>
//               <Text style={{ color: 'black', fontSize: 16 }}>{item.product_name}</Text>
//               <Text style={{ color: 'gray', fontSize: 13 }}>{item.status}</Text>
//             </View>
//           </View>
//         </View>
//         <Text style={{ fontSize: 14, marginLeft: 10, marginVertical: 2 }}>Choose a Pack Size</Text>

//         {weights.map((weight, idx) => (
//           <Card key={idx} style={{ borderWidth: 1, borderColor: 'gray', margin: 10, paddingHorizontal: 15 }}>
//             <View style={{ flexDirection: 'row', justifyContent: "space-between", alignItems: 'center' }}>

//               <View style={{ alignItems: 'center', margin: 10 }}>
//                 <Text style={{ color: 'black', fontSize: 16, marginBottom: 5 }}>{weight}</Text>
//                 <Text style={{ color: 'black', fontSize: 16 }}>£{costs[idx] || 'N/A'}</Text>
//               </View>
//               <RadioButton
//                 value={idx}
//                 status={selectedWeight === idx ? 'checked' : 'unchecked'}
//                 onPress={() => handleSelection(idx)}
//                 color="green"
//                 style={{ alignSelf: "center", marginTop: 20 }}
//               />
//             </View>
//           </Card>
//         ))}
//       </View>
//     );
//   };