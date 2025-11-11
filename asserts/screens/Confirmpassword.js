import { View, Text, Image, ImageBackground, Dimensions, Alert } from 'react-native'
import React, { useEffect, useState } from 'react'
import { TextInput, Button,Card } from 'react-native-paper'
import Icon from 'react-native-vector-icons/MaterialCommunityIcons'
import { useTheme } from 'react-native-paper';

export default function Foodlogin ({ navigation }) {
  const { colors } = useTheme();
  const [visible,setvisible]=useState(true);
  const [visibles,setvisibles]=useState(true);

  const passVisible=()=>{
    setvisible(!visible);
    }
    const passVisibles=()=>{
    setvisibles(!visibles);
    }
    const [password, setpassword] = useState("")
    const passworddetails = (name) => {
      setpassword(name)
      console.log(name);
    }
    const [passwords, setpasswords] = useState("")
    const passwordsdetails = (name) => {
      setpasswords(name)
      console.log(name);
    }
  return (
            
         <View style={{ flex: 1,alignSelf:'center',width:'90%'}}>

     <Image source={require("../Image/lock.png")}  style={{  width: '35%',height:131,   alignSelf:'center',margin:9  }}></Image>
                                      
      <Text style={{ fontSize: 24,color:colors.b,
    fontWeight: 'bold',alignSelf:'center',
    marginBottom: 10,}}>Create New Password</Text>
                                    <View style={{height:100}}></View>

<TextInput textAlign='left' left={<TextInput.Icon icon={'lock'}></TextInput.Icon>} right={<TextInput.Icon icon={visible ? 'eye-off' : 'eye'} onPress={passVisible}></TextInput.Icon>} textColor={colors.text} placeholderTextColor={colors.text} textContentType='name' mode='outlined' secureTextEntry={visible} activeOutlineColor={colors.text} outlineColor={colors.text} placeholder='Password'  onChangeText={passworddetails} value={password} style={{ fontSize: 16, width: '87%', backgroundColor: 'transparent', borderRadius: 5, padding: 5,  marginStart:28,marginTop:20 }}></TextInput>

<TextInput textAlign='left' left={<TextInput.Icon icon={'lock'}></TextInput.Icon>} right={<TextInput.Icon icon={visibles ? 'eye-off' : 'eye'} onPress={passVisibles}></TextInput.Icon>} textColor={colors.text} placeholderTextColor={colors.text} textContentType='name' mode='outlined' secureTextEntry={visibles} activeOutlineColor={colors.text} outlineColor={colors.text} placeholder='Confirm Password'  onChangeText={passwordsdetails} value={passwords} style={{ fontSize: 16, width: '87%', backgroundColor: 'transparent', borderRadius: 5, padding: 5,  marginStart:28,marginTop:20 }}></TextInput>

<Button textColor={colors.primary} buttonColor={colors.e} labelStyle={{ fontSize: 20, }} style={{ width: '50%', height: 50, borderColor: 'white', justifyContent: "center", alignSelf: 'center',margin:9  }} onPress={()=>navigation.navigate('Demologin')}>
          Update
        </Button >

    </View>

  )
}





// import React, { useState } from 'react';
// import { View, Text, TextInput, FlatList } from 'react-native';

// const GroceryApp = () => {
//   const [items, setItems] = useState([
//     { id: 1, name: 'Apple', category: 'Fruit', price: 1.99 },
//     { id: 2, name: 'Banana', category: 'Fruit', price: 0.99 },
//     { id: 3, name: 'Milk', category: 'Dairy', price: 2.49 },
//     // Add more items as needed
//   ]);
//   const [filter, setFilter] = useState('');

//   const filteredItems = items.filter(item =>
//     item.name.toLowerCase().includes(filter.toLowerCase())
//   );

//   const renderItem = ({ item }) => (
//     <View>
//       <Text>{item.name}</Text>
//       <Text>{item.category}</Text>
//       <Text>{item.price}</Text>
//     </View>
//   );

//   return (
//     <View>
//       <TextInput
//         style={{ height: 40, borderColor: 'gray', borderWidth: 1 }}
//         onChangeText={text => setFilter(text)}
//         value={filter}
//         placeholder="Search items..."
//       />
//       <FlatList
//         data={filteredItems}
//         renderItem={renderItem}
//         keyExtractor={item => item.id.toString()}
//       />
//     </View>
//   );
// };

// export default GroceryApp;




// import React, { useState } from 'react';
// import { View, ScrollView, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
// import { Card } from 'react-native-paper';

// const GroceryApp = () => {
//   const [selectedItem, setSelectedItem] = useState('Fruits'); // Default selected category

//   // Sample data for categories and grocery items
//   const categories = ['Fruits', 'Vegetables', 'Meat'];
//   const groceryItems = {
//     Fruits: [
//       { name: 'Apple', type: 'Organic', image: require('./Image/Wheat.jpg') },
//       { name: 'Banana', type: 'Organic', image: require('./Image/Wheat.jpg') },
//       { name: 'Orange', type: 'Organic', image: require('./Image/Wheat.jpg') },
//     ],
//     Vegetables: [
//       { name: 'Carrot', type: 'Organic', image: require('./Image/Wheat.jpg') },
//       { name: 'Tomato', type: 'Organic', image: require('./Image/Wheat.jpg') },
//       { name: 'Potato', type: 'Organic', image: require('./Image/Wheat.jpg') },
//     ],
//     Meat: [
//       { name: 'Chicken', type: 'Organic', image: require('./Image/Wheat.jpg') },
//       { name: 'Beef', type: 'Organic', image: require('./Image/Wheat.jpg') },
//       { name: 'Pork', type: 'Organic', image: require('./Image/Wheat.jpg') },
//     ],
//   };

//   const handleCategoryClick = (category) => {
//     setSelectedItem(category);
//   };

//   const handleItemClick = (item) => {
//     setSelectedItem(item.name);
//     // Perform action on item click, for example, navigate to item details screen
//     // Here, we'll just log the selected item's name
//     console.log("Selected item:", item.name);
//   };

//   return (
//     <View style={styles.container}>
//       <ScrollView style={styles.categories}>
//         {/* Render categories one by one */}
//         {categories.map((category, index) => (
//           <TouchableOpacity
//             key={index}
//             onPress={() => handleCategoryClick(category)} // Set selected category
//           >
//             <Text style={[styles.categoryItem, selectedItem === category && styles.selectedCategory]}>{category}</Text>
//           </TouchableOpacity>
//         ))}
//       </ScrollView>
//       <ScrollView style={styles.items}>
//         {/* Render grocery items based on selected category */}
//         {selectedItem && groceryItems[selectedItem] && groceryItems[selectedItem].map((item, index) => (
//           <TouchableOpacity key={index} onPress={() => handleItemClick(item)}>
//             <View style={styles.itemContainer}>
//               <Image source={item.image} style={styles.itemImage} />
//               <Text style={[styles.item, selectedItem === item.name && styles.selectedItem]}>{item.name} ({item.type})</Text>
//             </View>
//           </TouchableOpacity>
//         ))}
//       </ScrollView>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     flexDirection: 'row', // Arrange side and main views horizontally
//   },
//   categories: {
//     width: '30%',
//     backgroundColor: '#f2f2f2',
//     paddingRight: 10,
//   },
//   categoryItem: {
//     padding: 15,
//     fontSize: 16,
//     borderBottomWidth: 1,
//     borderBottomColor: '#ccc',
//   },
//   selectedCategory: {
//     fontWeight: 'bold',
//     color: '#FF7F0E', // D-Mart orange color
//   },
//   items: {
//     flex: 1, // Take remaining space for main view
//     backgroundColor: '#fff',
//   },
//   itemContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     padding: 15,
//     borderBottomWidth: 1,
//     borderBottomColor: '#ccc',
//   },
//   itemImage: {
//     width: 50,
//     height: 50,
//     marginRight: 10,
//     borderRadius: 25,
//   },
//   item: {
//     fontSize: 18,
//     color: '#333',
//   },
//   selectedItem: {
//     fontWeight: 'bold',
//     color: '#FF7F0E', // D-Mart orange color
//   },
// });

// export default GroceryApp;










