// //allproducts 
// import { View, Text, TouchableOpacity, FlatList, Image, Alert, StyleSheet } from 'react-native';
// import React, { useState, useEffect ,useCallback } from 'react';
// import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
// import { useTheme, Card, Button, TextInput, ActivityIndicator, RadioButton, Modal, Portal } from 'react-native-paper';
// import { useNavigation, useRoute } from '@react-navigation/native';
// import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
// import AsyncStorage from '@react-native-async-storage/async-storage'; // Ensure AsyncStorage is imported
// import { useFocusEffect } from '@react-navigation/native';
// import LottieView from 'lottie-react-native';

// const Tab = createMaterialTopTabNavigator();


// export function HideModal({ visible, back, selectedItem, updateCart, deleteItem }) {
//   const [localItem, setLocalItem] = useState(selectedItem || {});

//   useEffect(() => {
//     setLocalItem(selectedItem || {});
//   }, [selectedItem]);

//   const handleChange = (field, value) => {
//     setLocalItem((prev) => ({ ...prev, [field]: value }));
//   };

//   const handleSave = () => {
//     updateCart(localItem);
//     back();
//   };

//   const handleDelete = () => {
//     deleteItem(localItem.id);
//     back();
//   };

//   return (
//     <Portal>
//       <Modal visible={visible} onDismiss={back}>
//         <View style={{ width: '90%', alignSelf: 'center' }}>
//           <Card style={{ backgroundColor: 'white', padding: 15, margin: 7 }}>
//             {localItem.product_image && (
//               <View>
//                 <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
//                   <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
//                     <Image source={{ uri: `https://10.0.2.2:3001/storage/userdp/${localItem.product_image}`}} resizeMode='contain' style={{ width: 80, height: 80, borderRadius: 10 }} />
//                     <View>
//                       <Text style={{ color: 'black', fontWeight: '400' }}>{localItem.product_name}</Text>
//                       <Text style={{ color: 'black', fontWeight: '400' }}>Quantity: {localItem.product_quantity}</Text>
//                     </View>
//                   </View>
//                 </View>
//                 <View style={{ marginLeft: 20 }}>
//                   <TextInput
//                     mode="outlined"
//                     label="saleprice"
//                     cursorColor='navy'
//                     value={String("256")}
//                     onChangeText={(text) => handleChange('qty', text)}
//                     style={{ marginVertical: 10 }}
//                   />
//                   <TextInput
//                     mode="outlined"
//                     label="Quantity"
//                     cursorColor='navy'
//                     value={String(localItem.qty)}
//                     onChangeText={(text) => handleChange('qty', text)}
//                     style={{ marginVertical: 10 }}
//                   />
//                   <TextInput
//                     mode="outlined"
//                     label="Total Price"
//                     value={String(localItem.price)}
//                     onChangeText={(text) => handleChange('price', text)}
//                     style={{ marginVertical: 10 }}
//                   />
//                 </View>
//               </View>
//             )}
//             <View style={{ flexDirection: 'row', justifyContent: 'flex-end', marginTop: 20, gap: 20 }}>
//               <TouchableOpacity style={{ backgroundColor: 'red', borderRadius: 5, padding: 5 }} onPress={handleDelete}>
//                 <Text style={{ color: 'white', paddingHorizontal: 10, textAlign: 'center', fontWeight: 'bold' }}>Delete</Text>
//               </TouchableOpacity>
//               <TouchableOpacity style={{ backgroundColor: 'navy', borderRadius: 5, padding: 5 }} onPress={handleSave}>
//                 <Text style={{ color: 'white', paddingHorizontal: 10, textAlign: 'center', fontWeight: 'bold' }}>Save</Text>
//               </TouchableOpacity>
//             </View>
//           </Card>
//         </View>
//       </Modal>
//     </Portal>
//   );
// }




// function TabOne({ route }) {
//   const [quantities, setQuantities] = useState({});
//   const [quantities1, setQuantities1] = useState({});
//   const [totalAmounts, setTotalAmounts] = useState({});
//   const [totalAmounts1, setTotalAmounts1] = useState({});

//   const [visible_A, setVisible_A] = useState(false);
//   const [selectedItem, setSelectedItem] = useState(null);
//   const [visibility, setVisibility] = useState({});
//   const [categories, setCategories] = useState([]);
//   // const { cartItems, addToCart, removeFromCart, notificationCount } = useCart();
//   const [isLoading, setIsLoading] = useState(false);
//   const [selectedWeight, setSelectedWeight] = useState(null); // State to track selected weight
//   // const { customerId } = route.params;
//   const [employeeId, setEmployeeId] = useState(" "); // State to store employee ID
//   const [customerId, setCustomerId] = useState(" "); // State to store employee ID
//   const [totalweight, setTotalweight] = useState({});
//   const [brandId, setBrandId] = useState(null); // State to store employee ID
//   const [searchQuery, setSearchQuery] = useState('');



//   const API_URL = 'https://10.0.2.2:3001/mob/products/get-all-products';
//   const fetchCategories = async () => {
//     // console.log("BID received in fetchCategories:", BID); // Log BID to confirm its value
//     setIsLoading(true);
  
//     try {
//       const response = await fetch(API_URL, {
//         method: 'GET',
//         headers: {
//           'Accept': 'application/json',
//           'Content-Type': 'application/json',
//         },
//       });
  
//       // if (!response.ok) {
//       //   throw new Error(HTTP error! status: ${response.status});
//       // }
  
//       const contentType = response.headers.get('content-type');
//       if (contentType && contentType.includes('application/json')) {
//         const data = await response.json();
//         console.log("API response:", data); // Log the entire response to confirm structure
  
//         if (data && Array.isArray(data.data)) {
//           console.log("Received product data:", data.data);
  
//           // // Filter by brand ID if available
//           // let filteredCategories = BID
//           //   ? data.data.filter((item) => String(item.brand_id) === String(BID))
//           //   : data.data; // If no BID, use all products
  
//           // // If BID was provided but no matches found, set all products
//           // if (BID && filteredCategories.length === 0) {
//           //   console.log("No products found for BID, showing all products.");
//           //   filteredCategories = data.data;
//           // }
  
//           setCategories(data.data);
//           // console.log("Categories to display:", filteredCategories);
//         } else {
//           Alert.alert("Error", "Fetched data is not an array.");
//         }
//       } else {
//         const text = await response.text();
//         Alert.alert("Error", "Server did not return JSON. Response: " + text);
//       }
//     } catch (error) {
//       Alert.alert("Error", `Error fetching data: ${error.message}. Please check your connection or try again later.`);
//     } finally {
//       setIsLoading(false);
//     }
//   };
  
  


  

//   const addOrUpdateCart = async (productId, name, price, totalAmount, quantity, image, cost, weight, salePrice, totalWeight) => {
//     if (!employeeId || !customerId) {
//       console.error("Missing user or customer ID.");
//       return;
//     }

//     setIsLoading(true);
//     const response = await fetch('https://10.0.2.2:3001/mob/cart/create-cart', {
//       method: 'POST',
//       body: JSON.stringify({
//         employee_id: employeeId,
//         customer_id: customerId,
//         product_id: productId,
//         product_image: image,
//         product_name: name,
//         cost: price,
//         total_price: totalAmount,
//         quantity: quantity,
//         weight: weight,         // Include weight
//         total_weight: totalWeight,
//         SalePrice: salePrice
//       }),
//       headers: {
//         Accept: 'application/json',
//         'Content-Type': 'application/json',
//       },
//     });

//     const contentType = response.headers.get('content-type');
//     if (contentType && contentType.includes('application/json')) {
//       const data = await response.json();
//       if (!data.success) {
//         Alert.alert('Error', `Server error: ${data.message}`);
//         console.error('Error details:', data.error);
//       } else {
//         console.log("Cart created or updated successfully:", data);
//       }
//     } else {
//       const errorText = await response.text();
//       console.error('Unexpected response:', errorText);
//       Alert.alert('Error', 'Unexpected response from server. Please try again.');
//     }
//     // } catch (error) {
//     //   console.error('Error adding to cart:', error);
//     //   Alert.alert('Error', 'Failed to add to cart. Please check your connection and try again.');
//     // } finally {
//     //   setIsLoading(false);
//     // }
//   };



//   const handleAdd = async (index, productId, name, price, image, weight, salePrice) => {
//     const newTotalWeight = (parseFloat(totalweight[index]) || 0) + parseFloat(weight);

//     setQuantities((prevQuantities) => ({
//       ...prevQuantities,
//       [index]: (prevQuantities[index] || 0) + 1,
//     }));

//     setTotalAmounts((prevAmounts) => ({
//       ...prevAmounts,
//       [index]: (prevAmounts[index] || 0) + price,
//     }));

//     setTotalweight((prevweights) => ({
//       ...prevweights,
//       [index]: newTotalWeight,
//     }));

//     await addOrUpdateCart(productId, name, price, price, 1, image, price, weight, salePrice, newTotalWeight);
//   };

//   const handleSubtract = async (index, productId, name, price, image, weight, salePrice) => {
//     const currentQuantity = quantities[index] || 0;
//     if (currentQuantity <= 0) return; // Ensure quantity doesn’t go negative

//     const newQuantity = currentQuantity - 1;
//     const newTotalAmount = (parseFloat(totalAmounts[index]) || 0) - parseFloat(price);
//     const newTotalWeight = (parseFloat(totalweight[index]) || 0) - parseFloat(weight);

//     setQuantities((prevQuantities) => ({
//       ...prevQuantities,
//       [index]: newQuantity,
//     }));

//     setTotalAmounts((prevAmounts) => ({
//       ...prevAmounts,
//       [index]: newTotalAmount >= 0 ? newTotalAmount : 0,
//     }));

//     setTotalweight((prevweights) => ({
//       ...prevweights,
//       [index]: newTotalWeight >= 0 ? newTotalWeight : 0,
//     }));

//     // // Call addOrUpdateCart or removeFromCart based on the new quantity
//     // if (newQuantity > 0) {
//     //   await addOrUpdateCart(productId, name, price, newTotalAmount, newQuantity, image, price, weight, salePrice, newTotalWeight);
//     // } else {
//     //   await removeFromCart(productId, name, price, salePrice, 1, image); // Removes item if quantity is zero
//     // }
// };

//   // if (quantities[index] > 1) {
//   //   await removeFromCart(productId, name, price, price, -1, image);
//   // } else if (quantities[index] === 1) {
//   //   await removeFromCart(productId, name, price, price, -1, image);
//   //   // Optionally, remove the item completely from the cart if needed.
//   // }
//   // };

//   const filteredItems = categories.filter((item) =>
//     item.product_name && item.product_name.toLowerCase().includes(searchQuery.toLowerCase())
//   );

//   const renderProduct = ({ item, index }) => {
//     const quantity = quantities[index] || 0;
//     const statusColor = item.stock_status === 'In stock' ? 'green' : 'red';
//     const isOutOfStock = item.stock_status === 'Out of stock';

//     return (
//       <View style={{ backgroundColor: 'white' }}> 
//         <Card style={{ backgroundColor: '#ebeded', padding: 13, margin: 7, overflow: 'hidden', width: '95%', alignSelf: 'center' }}>
//           <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
//             <View style={{ flexDirection: 'row', flex: 1, alignItems: 'center', gap: 5 }}>
//               <Image
//                 source={{ uri: `https://10.0.2.2:3001/storage/userdp/${item.product_image}` }}
//                 resizeMode="contain"
//                 style={{ width: 70, height: 70, borderRadius: 10 }}
//               />
//               <View>
//                 <Text style={{ color: 'black', fontWeight: 'bold' }}>{item.product_name}</Text>
//                 <Text style={{ color: 'black', fontWeight: 'bold' }}>Sale Price: ₹ {item.sale_price}</Text>
//                 <Text style={{ color: 'black', fontWeight: 'bold' }}>Current Price: ₹ {item.price}</Text>
//                 <Text style={{ color: statusColor, fontWeight: 'bold' }}>{item.stock_status}</Text>
//               </View>
//             </View>

//             <View style={{ alignSelf: 'flex-end', marginRight: 5, marginTop: -30, alignItems: 'center' }}>
//               <Icon
//                 name="weight-kilogram"
//                 size={28}
//                 color="navy"
//                 style={{ marginBottom: 15 }}
//                 onPress={() => {
//                   setVisibility({ ...visibility, [item.id]: !visibility[item.id] });
//                 }}
//               />

//               {!isOutOfStock && (
//                 quantity === 0 ? (
//                   <Button
//                     mode="contained"
//                     onPress={() => handleAdd(index, item.product_id, item.product_name, item.price, item.product_image, item.weight, item.sale_price)}
//                     style={{ height: 38, borderRadius: 4, justifyContent: 'center', alignSelf: 'center', backgroundColor: 'navy' }}
//                     labelStyle={{ color: 'white', fontSize: 13 }}
//                   >
//                     Add +
//                   </Button>
//                 ) : (
//                   <View style={{ flexDirection: 'row', alignItems: 'center', gap: 3 }}>
//                     <TouchableOpacity onPress={() => handleSubtract(index, item.product_id, item.product_name, item.price, item.product_image, item.weight, item.sale_price)} activeOpacity={0.6}>
//                       <Icon
//                         name="minus"
//                         color="black"
//                         size={20}
//                         style={{
//                           width: 25,
//                           height: 25,
//                           borderRadius: 4,
//                           justifyContent: 'center',
//                           textAlign: 'center',
//                           textAlignVertical: 'center',
//                           borderColor: 'navy',
//                           borderWidth: 2,
//                           backgroundColor: 'white',
//                         }}
//                       />
//                     </TouchableOpacity>
//                     <Text style={{ fontSize: 20, textAlign: 'center', textAlignVertical: 'center', color: 'white', width: 25, height: 25, backgroundColor: 'navy' }}>{quantity}</Text>
//                     <TouchableOpacity onPress={() => handleAdd(index, item.product_id, item.product_name, item.price, item.product_image, item.weight, item.sale_price)} activeOpacity={0.6}>
//                       <Icon
//                         name="plus"
//                         color="black"
//                         size={20}
//                         style={{
//                           width: 25,
//                           height: 25,
//                           borderRadius: 4,
//                           justifyContent: 'center',
//                           textAlign: 'center',
//                           textAlignVertical: 'center',
//                           borderColor: 'navy',
//                           borderWidth: 2,
//                           backgroundColor: 'white',
//                         }}
//                       />
//                     </TouchableOpacity>
//                   </View>
//                 )
//               )}
//             </View>
//           </View>
//         </Card>
//       </View>
//     );
// };


//   useFocusEffect(
//     useCallback(() => {
//       setQuantities({});
//       setTotalAmounts({});
//       setTotalweight({});
//       setSelectedWeight(null);
//       setVisibility({});
//     }, [])
//   );

//   useEffect(() => {
//     const getUserID = async () => {
//       const userID = await AsyncStorage.getItem("EMPLOYEE_ID");
//       console.log("userId======>", userID);
      
//       const cId = await AsyncStorage.getItem("customerId");
//       const BID = await AsyncStorage.getItem("brandId");
  
//       setEmployeeId(userID);
//       setCustomerId(cId);
  
//       if (BID) {
//         console.log("brandId======>>", BID);
//         setBrandId(BID);
//       } else {
//         console.log("brandId is not set in AsyncStorage.");
//         setBrandId(null);
//       }
  
//       // Await fetch operations if needed
//       // await fetchCustomers(userID);
//       await fetchCategories();
//     };
  
//     // Call the async function
//     getUserID();
  
//     // Empty array dependency to ensure this only runs on mount
//   }, []);
  
//   // useEffect(async() => {
//   //   const getUserID = async () => {
//   //     const userID = await AsyncStorage.getItem("EMPLOYEE_ID");
//   //     // console.log("userID", userID); // Log the userID correctly
//   //     console.log("userId======>", userID)
//   //     console.log("customerId======>", cId)
//   //     console.log("brandId======>", BID)
//   //     setEmployeeId(userID); // Store the employee ID
//   //     const cId = await AsyncStorage.getItem('customerid');
//   //     const BID = await AsyncStorage.getItem("brandId");
//   //     if (BID) {
//   //         console.log("brandId======>>", BID); // Log brandId only if it exists
//   //         setBrandId(BID);
//   //       } else {
//   //         console.log("brandId is not set in AsyncStorage."); // Handle the case where brandId is null
//   //         setBrandId(null); // Optionally set a default value
//   //       }
//   //       setCustomerId(cId);
//   //       // await fetchCustomers(userID); // Fetch customers after setting employeeId
//   //       await fetchCategories(BID)
//   //   };
//   //   getUserID();
//   // }, []);



//   return (
//     <View  style={{ backgroundColor:'white',flex:1,}}>
//       {/* Search Section */}
//       <TextInput
//         mode="outlined"
//         placeholder="Search Products"
//         cursorColor='black'
//         outlineStyle={{ borderRadius: 20,borderWidth:2,borderColor:'lightgray', }}
//         style={{
//             fontSize: 15,
//             width: '95%',
//             margin: 20,
//             alignSelf:'center',
//             height: 40,}}        
//             left={<TextInput.Icon icon="magnify" />}
//         value={searchQuery}
//         onChangeText={(text) => setSearchQuery(text)}
//       />



//       {/* <View style={{ width: '100%', alignItems: "center" }}>
//         <FlatList
//           data={categories}
//           renderItem={bottomItem}
//           horizontal={true}
//           keyExtractor={item => item.product_id.toString()}
//         />
//       </View> */}
//             <View style={{marginBottom:90}}>
//       <FlatList
//         data={filteredItems}
//         renderItem={renderProduct}
//         keyExtractor={(item) => item.product_id.toString()} />
//         </View>
//       <HideModal
//         visible={visible_A}
//         back={() => setVisible_A(false)}
//         selectedItem={selectedItem}
//         updateCart={(updatedItem) => {
//           // Update cart logic
//           setVisible_A(false);
//         }}
//         deleteItem={(id) => {
//           // Delete item logic
//           setVisible_A(false);
//         }}
//       />

//     </View>
//   );
// }







// function TabTwo() {
//   const [quantities, setQuantities] = useState({});
//   const [visible_A, setVisible_A] = useState(false);
//   const [selectedItem, setSelectedItem] = useState(null);
//   const [visibility, setVisibility] = useState({});
//   const [quantities1, setQuantities1] = useState({});
//   const [totalAmounts, setTotalAmounts] = useState({});
//   const [totalAmounts1, setTotalAmounts1] = useState({});
//   const [categories, setCategories] = useState([]);
//   // const { cartItems, addToCart, removeFromCart, notificationCount } = useCart();
//   const [isLoading, setIsLoading] = useState(false);
//   const [selectedWeight, setSelectedWeight] = useState(null); // State to track selected weight
//   // const { customerId } = route.params;
//   const [employeeId, setEmployeeId] = useState(" "); // State to store employee ID
//   const [customerId, setCustomerId] = useState(" "); // State to store employee ID
//   const [totalweight, setTotalweight] = useState({});
//   const [brandId, setBrandId] = useState(null); // State to store employee ID
//   const [searchQuery, setSearchQuery] = useState('');



//   const API_URL = 'https://10.0.2.2:3001/mob/boxproduct/get-all-boxproduct';
//   const fetchCategories = async () => {
//     setIsLoading(true);
    
//     try {
//       const response = await fetch(API_URL, {
//         method: 'GET',
//         headers: {
//           Accept: 'application/json',
//           'Content-Type': 'application/json',
//         },
//       });
  
//       console.log("Response status:", response.status);
  
//       if (!response.ok) {
//         throw new Error(`HTTP error! status: ${response.status}`);
//       }
  
//       const contentType = response.headers.get('content-type');
//       if (contentType && contentType.includes('application/json')) {
//         const data = await response.json();
//         console.log("API response:", data);
  
//         if (data && Array.isArray(data.data)) {
//           setCategories(data.data);
//           console.log("Categories to display:", data.data);
//         } else {
//           Alert.alert("Error", "Fetched data is not an array or is missing 'data'.");
//         }
//       } else {
//         const text = await response.text();
//         Alert.alert("Error", `Server did not return JSON. Response: ${text}`);
//       }
//     } catch (error) {
//       Alert.alert("Error", `Error fetching data: ${error.message}`);
//     } finally {
//       setIsLoading(false);
//     }
//   };
  
  
//   // Product data as per your requirement
//   const products = [
//     { id: 1, name: 'aashirvaad idli', image: require('../Image/idly.jpg'), price: '₹ 564', status: 'Out of Stock', qty: 1, weight: '1kg' },
//     { id: 2, name: 'Dettol hand wash', image: require('../Image/dettol.jpg'), price: '₹ 564', status: 'Available', qty: 1, weight: '1kg' },
//     { id: 3, name: 'Detergents', image: require('../Image/Surfexcel.png'), price: '₹ 564', status: 'Available', qty: 1, weight: '1kg' },
//     { id: 4, name: 'aashirvaad idli', image: require('../Image/idly.jpg'), price: '₹ 564', status: 'Out of Stock', qty: 1, weight: '1kg' },
//     { id: 5, name: 'Dettol hand wash', image: require('../Image/dettol.jpg'), price: '₹ 564', status: 'Available', qty: 1, weight: '1kg' },
//     { id: 6, name: 'Detergents', image: require('../Image/Surfexcel.png'), price: '₹ 564', status: 'Available', qty: 1, weight: '1kg' },
//     { id: 7, name: 'Dettol hand wash', image: require('../Image/dettol.jpg'), price: '₹ 564', status: 'Available', qty: 1, weight: '1kg' },
//     { id: 8, name: 'Detergents', image: require('../Image/Surfexcel.png'), price: '₹ 564', status: 'Available', qty: 1, weight: '1kg' },
//   ];

//   const addOrUpdateCart = async (productId, name, price, totalAmount, quantity, image, cost, weight, salePrice, totalWeight) => {
//     // if (!employeeId || !customerId) {
//     //   console.error("Missing employee or customer ID.", { employeeId, customerId });
//     //   return;
//     // }
  
//     setIsLoading(true);
//     try {
//       const response = await fetch('https://10.0.2.2:3001/mob/cart/create-cart-by-Boxes', {
//         method: 'POST',
//         body: JSON.stringify({
//         employee_id: employeeId,
//         customer_id: customerId,
//         product_id: productId,
//         product_image: image,
//         product_name: name,
//         box_Price: price,
//         total_price: totalAmount,
//         quantity: quantity,
//         box_Weight: weight,         // Include weight
//         SalePrice: salePrice,
//         total_weight: totalWeight
//         }),
//         headers: {
//           Accept: 'application/json',
//           'Content-Type': 'application/json',
//         },
//       });
  
//       const contentType = response.headers.get('content-type');
//       if (contentType && contentType.includes('application/json')) {
//         const data = await response.json();
//         if (!data.success) {
//           Alert.alert('Error', `Server error: ${data.message}`);
//           console.error('Server Error:', data.error);
//         } else {
//           console.log("Cart created or updated successfully:", data);
//         }
//       } else {
//         const errorText = await response.text();
//         console.error('Unexpected response:', errorText);
//         Alert.alert('Error', 'Unexpected response from server. Please try again.');
//       }
//     } catch (error) {
//       console.error('Error adding to cart:', error);
//       Alert.alert('Error', 'Failed to add to cart. Please check your connection and try again.');
//     } finally {
//       setIsLoading(false);
//     }
//   };


//   const handleAdd = async (index, productId, name, price, image, weight, salePrice) => {
//     const newTotalWeight = (parseFloat(totalweight[index]) || 0) + parseFloat(weight);
  
//     setQuantities((prevQuantities) => ({
//       ...prevQuantities,
//       [index]: (prevQuantities[index] || 0) + 1,
//     }));
  
//     setTotalAmounts((prevAmounts) => ({
//       ...prevAmounts,
//       [index]: (prevAmounts[index] || 0) + price,
//     }));
  
//     setTotalweight((prevweights) => ({
//       ...prevweights,
//       [index]: newTotalWeight,
//     }));
  
//     await addOrUpdateCart(productId, name, price, price, 1, image, price, weight, salePrice, newTotalWeight);
//   };
  
//   const handleSubtract = async (index, productId, name, price, image, weight, salePrice) => {
//     const currentQuantity = quantities[index] || 0;
//     if (currentQuantity <= 0) return; // Ensure quantity doesn’t go negative
  
//     const newQuantity = currentQuantity - 1;
//     const newTotalAmount = (parseFloat(totalAmounts[index]) || 0) - parseFloat(price);
//     const newTotalWeight = (parseFloat(totalweight[index]) || 0) - parseFloat(weight);
  
//     setQuantities((prevQuantities) => ({
//       ...prevQuantities,
//       [index]: newQuantity,
//     }));
  
//     setTotalAmounts((prevAmounts) => ({
//       ...prevAmounts,
//       [index]: newTotalAmount >= 0 ? newTotalAmount : 0,
//     }));
  
//     setTotalweight((prevweights) => ({
//       ...prevweights,
//       [index]: newTotalWeight >= 0 ? newTotalWeight : 0,
//     }));
  
//     if (newQuantity > 0) {
//       await addOrUpdateCart(productId, name, price, newTotalAmount, newQuantity, image, price, weight, salePrice, newTotalWeight);
//     } else {
//       console.log(`Quantity is zero for product ${productId}. You can optionally implement a removeFromCart method here.`);
//     }
//   };

//   const filteredItems = categories.filter((item) =>
//     item.product_name && item.product_name.toLowerCase().includes(searchQuery.toLowerCase())
//   );
  

//   const renderProduct = ({ item, index }) => {
//     const quantity = quantities[index] || 0;
//     const statusColor = item.stock_status === 'in stock ' ? 'green' : 'red';
//     return (
//       <View>
//         <Card style={{ backgroundColor: '#ebeded', padding: 13, margin: 7, overflow: 'hidden', width: '95%', alignSelf: 'center' }}>
//           <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
//             <View style={{ flexDirection: 'row', flex: 1, alignItems: 'center', gap: 20 }}>
//               <Image source={{ uri: `https://10.0.2.2:3001/storage/userdp/${item.product_image}` }} resizeMode='contain' style={{ width: 80, height: 80, borderRadius: 10 }} />
//               <View>
//                 <Text style={{ color: 'black', fontWeight: 'bold' }}>{item.product_name}</Text>
//                 <Text style={{ color: 'black', fontWeight: 'bold' }}>saleprice: ₹ {item.sale_price}</Text>
//                 <Text style={{ color: 'black', fontWeight: 'bold' }}>Weight: {item.box_weight}</Text>
//                   <Text style={{ color: 'black', fontWeight: 'bold' }}>current price: ₹ {item.box_price}</Text>
//                 {/* <View style={{ flexDirection: 'row', alignItems: 'center' }}>
//                   <Icon
//                     name='file-edit-outline'
//                     size={24}
//                     color={'black'}
//                     style={{ marginLeft: 10, marginTop: 10 }}
//                     onPress={() => {
//                       setSelectedItem(item);
//                       setVisible_A(true);
//                     }}
//                   />
//                 </View> */}
//                 <Text style={{ color: statusColor, fontWeight: 'bold' }}>{item.stock_status}</Text>
//               </View>
//             </View>

//             <View style={{ alignSelf: 'flex-end', marginRight: 5, marginTop: -30 }}>
//               {/* <Icon name='weight-kilogram' size={28} color='navy' style={{ marginLeft: 30, marginBottom: 30 }} onPress={() => { setVisibility({ ...visibility, [item.id]: !visibility[item.id] }) }} /> */}

//               {quantity === 0 ? (
//                 <Button
//                   mode="contained"
//                   onPress={() => handleAdd(index, item.boxproduct_id, item.product_name, item.box_price, item.product_image, item.box_weight, item.sale_price,console.log("item.product_id",item.product_id))}
//                   style={{ height: 38, borderRadius: 4, justifyContent: 'center', alignSelf: 'center', backgroundColor: 'navy' }}
//                   labelStyle={{ color: 'white', fontSize: 13 }}
//                 >
//                   Add +
//                 </Button>
//               ) : (
//                 <View style={{ flexDirection: 'row', alignItems: 'center', gap: 3 }}>
//                   <TouchableOpacity onPress={() => handleSubtract(index, item.boxproduct_id, item.product_name, item.box_price, item.product_image, item.box_weight, item.sale_price)} activeOpacity={0.6}>
//                     <Icon name='minus' color={'black'} size={20} style={{
//                           width: 25,
//                           height: 25,
//                           borderRadius: 4,
//                           justifyContent: 'center',
//                           textAlign: 'center',
//                           textAlignVertical: 'center',
//                           borderColor: 'navy',
//                           borderWidth: 2,
//                           backgroundColor: 'white',
//                         }} />
//                   </TouchableOpacity>
//                   <Text style={{ fontSize: 20, textAlign: 'center', textAlignVertical: 'center', color: 'white', width: 25, height: 25, backgroundColor: 'navy' }}>{quantity}</Text>
//                   <TouchableOpacity onPress={() => handleAdd(index, item.boxproduct_id, item.product_name, item.box_price, item.product_image, item.box_weight, item.sale_price)} activeOpacity={0.6}>
//                     <Icon name='plus' color={'black'} size={20} style={{
//                           width: 25,
//                           height: 25,
//                           borderRadius: 4,
//                           justifyContent: 'center',
//                           textAlign: 'center',
//                           textAlignVertical: 'center',
//                           borderColor: 'navy',
//                           borderWidth: 2,
//                           backgroundColor: 'white',
//                         }}/>
//                   </TouchableOpacity>
//                 </View>
//               )}
//             </View>
//           </View>
//         </Card>
//       </View>
//     );
//   };


//   useFocusEffect(
//     useCallback(() => {
//       setQuantities({});
//       setTotalAmounts({});
//       setTotalweight({});
//       setSelectedWeight(null);
//       setVisibility({});
//     }, [])
//   );

//   useEffect(() => {
//     const getUserID = async () => {
//       const userID = await AsyncStorage.getItem("EMPLOYEE_ID");
//       console.log("userId======>", userID);
      
//       const cId = await AsyncStorage.getItem("customerId");
//       const BID = await AsyncStorage.getItem("brandId");
  
//       setEmployeeId(userID);
//       setCustomerId(cId);
  
//       if (BID) {
//         console.log("brandId======>>", BID);
//         setBrandId(BID);
//       } else {
//         console.log("brandId is not set in AsyncStorage.");
//         setBrandId(null);
//       }
  
//       // Await fetch operations if needed
//       // await fetchCustomers(userID);
//       await fetchCategories(BID);
//     };
  
//     // Call the async function
//     getUserID();
  
//     // Empty array dependency to ensure this only runs on mount
//   }, []);


//   return (
//     <View style={{ backgroundColor:'white',flex:1}}>
//       {/* Search Section */}
//       <TextInput
//         mode="outlined"
//         placeholder="Search Products"
//         outlineStyle={{ borderRadius: 20,borderWidth:2,borderColor:'lightgray' }}
//         style={{
//             fontSize: 15,
//             width: '95%',
//             margin: 20,
//             alignSelf:'center',
//             height: 40,}}        
//             left={<TextInput.Icon icon="magnify" />}
//         value={searchQuery}
//         onChangeText={(text) => setSearchQuery(text)}
//       />
//       <View style={{marginBottom:90}}>
//       <FlatList
//         data={filteredItems}
//         renderItem={renderProduct}
//         keyExtractor={(item) => item.boxproduct_id.toString()}
//       />
//       </View>
//       {/* <View style={{ width: '100%', alignItems: "center" }}>
//         <FlatList
//           data={products}
//           renderItem={bottomItem}
//           horizontal={true}
//           keyExtractor={item => item.id}
//         />
//       </View> */}
//       <HideModal
//         visible={visible_A}
//         back={() => setVisible_A(false)}
//         selectedItem={selectedItem}
//         updateCart={(updatedItem) => {
//           // Update cart logic
//           setVisible_A(false);
//         }}
//         deleteItem={(id) => {
//           // Delete item logic
//           setVisible_A(false);
//         }}
//       />

//     </View>
//   );
// }
// function TabThree() {
//   const [quantities, setQuantities] = useState({});
//   const [visible_A, setVisible_A] = useState(false);
//   const [selectedItem, setSelectedItem] = useState(null);
//   const [visibility, setVisibility] = useState({});
//   const [quantities1, setQuantities1] = useState({});
//   const [totalAmounts, setTotalAmounts] = useState({});
//   const [totalAmounts1, setTotalAmounts1] = useState({});
//   const [categories, setCategories] = useState([]);
//   // const { cartItems, addToCart, removeFromCart, notificationCount } = useCart();
//   const [isLoading, setIsLoading] = useState(false);
//   const [selectedWeight, setSelectedWeight] = useState(null); // State to track selected weight
//   // const { customerId } = route.params;
//   const [employeeId, setEmployeeId] = useState(" "); // State to store employee ID
//   const [customerId, setCustomerId] = useState(" "); // State to store employee ID
//   const [totalweight, setTotalweight] = useState({});
//   const [brandId, setBrandId] = useState(" "); // State to store employee ID
//   const [searchQuery, setSearchQuery] = useState('');



//   const API_URL = 'https://10.0.2.2:3001/mob/dozenproduct/get-all-dozenproducts';
//   const fetchCategories = async () => {
//     // console.log("BID received in fetchCategories:", BID); // Log BID to confirm its value
//     setIsLoading(true);
  
//     try {
//       const response = await fetch(API_URL, {
//         method: 'GET',
//         headers: {
//           'Accept': 'application/json',
//           'Content-Type': 'application/json',
//         },
//       });
  
//       // if (!response.ok) {
//       //   throw new Error(HTTP error! status: ${response.status});
//       // }
  
//       const contentType = response.headers.get('content-type');
//       if (contentType && contentType.includes('application/json')) {
//         const data = await response.json();
//         console.log("API response:", data); // Log the entire response to confirm structure
  
//         if (data && Array.isArray(data.data)) {
//           console.log("Received product data:", data.data);
  
//           // Filter by brand ID if available
//           // let filteredCategories = BID
//           //   ? data.data.filter((item) => String(item.brand_id) === String(BID))
//           //   : data.data; // If no BID, use all products
  
//           // // If BID was provided but no matches found, set all products
//           // if (BID && filteredCategories.length === 0) {
//           //   console.log("No products found for BID, showing all products.");
//           //   filteredCategories = data.data;
//           // }
  
//           setCategories(data.data);
//           // console.log("Categories to display:", filteredCategories);
//         } else {
//           Alert.alert("Error", "Fetched data is not an array.");
//         }
//       } else {
//         const text = await response.text();
//         Alert.alert("Error", "Server did not return JSON. Response: " + text);
//       }
//     } catch (error) {
//       Alert.alert("Error", `Error fetching data: ${error.message}. Please check your connection or try again later.`);
//     } finally {
//       setIsLoading(false);
//     }
//   };
  
//   // Product data as per your requirement
//   const products = [
//     { id: 1, name: 'aashirvaad idli', image: require('../Image/idly.jpg'), price: '₹ 564', status: 'Out of Stock', qty: 1, weight: '1kg' },
//     { id: 2, name: 'Dettol hand wash', image: require('../Image/dettol.jpg'), price: '₹ 564', status: 'Available', qty: 1, weight: '1kg' },
//     { id: 3, name: 'Detergents', image: require('../Image/Surfexcel.png'), price: '₹ 564', status: 'Available', qty: 1, weight: '1kg' },
//     { id: 4, name: 'aashirvaad idli', image: require('../Image/idly.jpg'), price: '₹ 564', status: 'Out of Stock', qty: 1, weight: '1kg' },
//     { id: 5, name: 'Dettol hand wash', image: require('../Image/dettol.jpg'), price: '₹ 564', status: 'Available', qty: 1, weight: '1kg' },
//     { id: 6, name: 'Detergents', image: require('../Image/Surfexcel.png'), price: '₹ 564', status: 'Available', qty: 1, weight: '1kg' },
//     { id: 7, name: 'Dettol hand wash', image: require('../Image/dettol.jpg'), price: '₹ 564', status: 'Available', qty: 1, weight: '1kg' },
//     { id: 8, name: 'Detergents', image: require('../Image/Surfexcel.png'), price: '₹ 564', status: 'Available', qty: 1, weight: '1kg' },
//   ];

//   const addOrUpdateCart = async (productId, name, price, totalAmount, quantity, image, cost, weight, salePrice, totalWeight) => {
//     if (!employeeId || !customerId) {
//       console.error("Missing user or customer ID.");
//       return;
//     }

//     setIsLoading(true);
//     const response = await fetch('https://10.0.2.2:3001/mob/cart/create-cart-by-Dozens', {
//       method: 'POST',
//       body: JSON.stringify({
//         employee_id: employeeId,
//         customer_id: customerId,
//         product_id: productId,
//         product_image: image,
//         product_name: name,
//         cost: price,
//         total_price: totalAmount,
//         quantity: quantity,
//         dozens: weight,         // Include weight
//         SalePrice: salePrice,
//         total_weight: totalWeight
//       }),
//       headers: {
//         Accept: 'application/json',
//         'Content-Type': 'application/json',
//       },
//     });

//     const contentType = response.headers.get('content-type');
//     if (contentType && contentType.includes('application/json')) {
//       const data = await response.json();
//       if (!data.success) {
//         Alert.alert('Error', `Server error: ${data.message}`);
//         console.error('Error details:', data.error);
//       } else {
//         console.log("Cart created or updated successfully:", data);
//       }
//     } else {
//       const errorText = await response.text();
//       console.error('Unexpected response:', errorText);
//       Alert.alert('Error', 'Unexpected response from server. Please try again.');
//     }
//     // } catch (error) {
//     //   console.error('Error adding to cart:', error);
//     //   Alert.alert('Error', 'Failed to add to cart. Please check your connection and try again.');
//     // } finally {
//     //   setIsLoading(false);
//     // }
//   };



//   const handleAdd = async (index, productId, name, price, image, weight, salePrice) => {
//     const newTotalWeight = (parseFloat(totalweight[index]) || 0) + parseFloat(weight);

//     setQuantities((prevQuantities) => ({
//       ...prevQuantities,
//       [index]: (prevQuantities[index] || 0) + 1,
//     }));

//     setTotalAmounts((prevAmounts) => ({
//       ...prevAmounts,
//       [index]: (prevAmounts[index] || 0) + price,
//     }));

//     setTotalweight((prevweights) => ({
//       ...prevweights,
//       [index]: newTotalWeight,
//     }));

//     await addOrUpdateCart(productId, name, price, price, 1, image, price, weight, salePrice, newTotalWeight);
//   };

//   const handleSubtract = async (index, productId, name, price, image, weight, salePrice) => {
//     const currentQuantity = quantities[index] || 0;
//     if (currentQuantity <= 0) return; // Ensure quantity doesn’t go negative

//     const newQuantity = currentQuantity - 1;
//     const newTotalAmount = (parseFloat(totalAmounts[index]) || 0) - parseFloat(price);
//     const newTotalWeight = (parseFloat(totalweight[index]) || 0) - parseFloat(weight);

//     setQuantities((prevQuantities) => ({
//       ...prevQuantities,
//       [index]: newQuantity,
//     }));

//     setTotalAmounts((prevAmounts) => ({
//       ...prevAmounts,
//       [index]: newTotalAmount >= 0 ? newTotalAmount : 0,
//     }));

//     setTotalweight((prevweights) => ({
//       ...prevweights,
//       [index]: newTotalWeight >= 0 ? newTotalWeight : 0,
//     }));

//     // // Call addOrUpdateCart or removeFromCart based on the new quantity
//     // if (newQuantity > 0) {
//     //   await addOrUpdateCart(productId, name, price, newTotalAmount, newQuantity, image, price, weight, salePrice, newTotalWeight);
//     // } else {
//     //   await removeFromCart(productId, name, price, salePrice, 1, image); // Removes item if quantity is zero
//     // }
// };


//   const filteredItems = categories.filter((item) =>
//     item.product_name && item.product_name.toLowerCase().includes(searchQuery.toLowerCase())
//   );
//   const renderProduct = ({ item, index }) => {
//     const quantity = quantities[index] || 0;
//     const statusColor = item.stock_status === 'in stock ' ? 'green' : 'red';
//     return (
//       <View>
//         <Card style={{ backgroundColor: '#ebeded', padding: 13, margin: 7, overflow: 'hidden', width: '95%', alignSelf: 'center' }}>
//           <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
//             <View style={{ flexDirection: 'row', flex: 1, alignItems: 'center', gap: 20 }}>
//               <Image source={{ uri: `https://10.0.2.2:3001/storage/userdp/${item.product_image}` }} resizeMode='contain' style={{ width: 80, height: 80, borderRadius: 10 }} />
//               <View>
//                 <Text style={{ color: 'black', fontWeight: 'bold' }}>{item.product_name}</Text>
//                 <Text style={{ color: 'black', fontWeight: 'bold' }}>saleprice:{item.sale_price}</Text>
//                 <Text style={{ color: 'black', fontWeight: 'bold' }}>wight: {item.dozen_weight}</Text>

//                 <View style={{ flexDirection: 'row', alignItems: 'center' }}>
//                   <Text style={{ color: 'black', fontWeight: 'bold' }}>current price: {item.dozen_price}</Text>
//                   {/* <Icon
//                     name='file-edit-outline'
//                     size={24}
//                     color={'black'}
//                     style={{ marginLeft: 10, marginTop: 10 }}
//                     onPress={() => {
//                       setSelectedItem(item);
//                       setVisible_A(true);
//                     }}
//                   /> */}
//                 </View>
//                 <Text style={{ color: statusColor, fontWeight: 'bold' }}>{item.stock_status}</Text>
//               </View>
//             </View>

//             <View style={{ alignSelf: 'flex-end', marginRight: 5, marginTop: -30 }}>
//               {/* <Icon name='weight-kilogram' size={28} color='navy' style={{ marginLeft: 30, marginBottom: 30 }} onPress={() => { setVisibility({ ...visibility, [item.id]: !visibility[item.id] }) }} /> */}

//               {quantity === 0 ? (
//                 <Button
//                   mode="contained"
//                   onPress={() => handleAdd(index, item.dozenProduct_id, item.product_name, item.dozen_price, item.product_image, item.dozen_weight, item.sale_price)}
//                   style={{ height: 38, borderRadius: 4, justifyContent: 'center', alignSelf: 'center', backgroundColor: 'navy' }}
//                     labelStyle={{ color: 'white', fontSize: 13 }}
//                 >
//                   Add +
//                 </Button>
//               ) : (
//                 <View style={{ flexDirection: 'row', alignItems: 'center', gap: 3 }}>
//                   <TouchableOpacity onPress={() => handleSubtract(index, item.dozenProduct_id, item.product_name, item.dozen_price, item.product_image, item.dozen_weight, item.sale_price)} activeOpacity={0.6}>
//                     <Icon name='minus' color={'black'} size={20} style={{
//                           width: 25,
//                           height: 25,
//                           borderRadius: 4,
//                           justifyContent: 'center',
//                           textAlign: 'center',
//                           textAlignVertical: 'center',
//                           borderColor: 'navy',
//                           borderWidth: 2,
//                           backgroundColor: 'white',
//                         }} />
//                   </TouchableOpacity>
//                   <Text style={{ fontSize: 20, textAlign: 'center', textAlignVertical: 'center', color: 'white', width: 25, height: 25, backgroundColor: 'navy' }}>{quantity}</Text>
//                   <TouchableOpacity onPress={() => handleAdd(index, item.dozenProduct_id, item.product_name, item.dozen_price, item.product_image, item.dozen_weight, item.sale_price)} activeOpacity={0.6}>
//                     <Icon name='plus' color={'black'} size={20} style={{
//                           width: 25,
//                           height: 25,
//                           borderRadius: 4,
//                           justifyContent: 'center',
//                           textAlign: 'center',
//                           textAlignVertical: 'center',
//                           borderColor: 'navy',
//                           borderWidth: 2,
//                           backgroundColor: 'white',
//                         }} />
//                   </TouchableOpacity>
//                 </View>
//               )}
//             </View>
//           </View>
//         </Card>
//       </View>
//     );
//   };



//   useFocusEffect(
//     useCallback(() => {
//       setQuantities({});
//       setTotalAmounts({});
//       setTotalweight({});
//       setSelectedWeight(null);
//       setVisibility({});
//     }, [])
//   );

//    useEffect(() => {
//     const getUserID = async () => {
//       const userID = await AsyncStorage.getItem("EMPLOYEE_ID");
//       console.log("userId======>", userID);
      
//       const cId = await AsyncStorage.getItem("customerId");
//       const BID = await AsyncStorage.getItem("brandId");
  
//       setEmployeeId(userID);
//       setCustomerId(cId);
  
//       if (BID) {
//         console.log("brandId======>>", BID);
//         setBrandId(BID);
//       } else {
//         console.log("brandId is not set in AsyncStorage.");
//         setBrandId(null);
//       }
  
//       // Await fetch operations if needed
//       // await fetchCustomers(userID);
//       await fetchCategories();
//     };
  
//     // Call the async function
//     getUserID();
  
//     // Empty array dependency to ensure this only runs on mount
//   }, []);




//   return (
//     <View  style={{ backgroundColor:'white'}}>
//       {/* Search Section */}
//       <TextInput
//         mode="outlined"
//         placeholder="Search Products"
//         outlineStyle={{ borderRadius: 20,borderWidth:2,borderColor:'lightgray' }}
//         style={{
//             fontSize: 15,
//             width: '95%',
//             margin: 20,
//             alignSelf:'center',
//             height: 40,}}        
//             left={<TextInput.Icon icon="magnify" />}
//         value={searchQuery}
//         onChangeText={(text) => setSearchQuery(text)}
//       />
//       <View style={{marginBottom:90}}>
//       <FlatList
//         data={filteredItems}
//         renderItem={renderProduct}
//         keyExtractor={(item) => item.dozenProduct_id.toString()}
//       />
//       </View>
//       {/* <View style={{ width: '100%', alignItems: "center" }}>
//         <FlatList
//           data={products}
//           renderItem={bottomItem}
//           horizontal={true}
//           keyExtractor={item => item.id}
//         />
//       </View> */}
//       <HideModal
//         visible={visible_A}
//         back={() => setVisible_A(false)}
//         selectedItem={selectedItem}
//         updateCart={(updatedItem) => {
//           // Update cart logic
//           setVisible_A(false);
//         }}
//         deleteItem={(id) => {
//           // Delete item logic
//           setVisible_A(false);
//         }}
//       />

//     </View>
//   );
// }

// //allproducts 
// function TabFour() {
//   const [quantities, setQuantities] = useState({});
//   const [visible_A, setVisible_A] = useState(false);
//   const [selectedItem, setSelectedItem] = useState(null);
//   const [visibility, setVisibility] = useState({});
//   const [quantities1, setQuantities1] = useState({});
//   const [totalAmounts, setTotalAmounts] = useState({});
//   const [totalweight, setTotalweight] = useState({});
//   const [categories, setCategories] = useState([]);
//   // const { cartItems, addToCart, removeFromCart, notificationCount } = useCart();
//   const [isLoading, setIsLoading] = useState(false);
//   const [selectedWeight, setSelectedWeight] = useState(null); // State to track selected weight
//   // const { customerId } = route.params;
//   const [employeeId, setEmployeeId] = useState(" "); // State to store employee ID
//   const [customerId, setCustomerId] = useState(" "); // State to store employee ID
//   const [brandId, setBrandId] = useState(null); // State to store employee ID
//   const [searchQuery, setSearchQuery] = useState('');



//   const API_URL = 'https://10.0.2.2:3001/mob/bagproduct/get-all-bagproduct';
//   const fetchCategories = async () => {
//     console.log("BID received in fetchCategories:", ); // Log BID to confirm its value
//     setIsLoading(true);
  
//     try {
//       const response = await fetch(API_URL, {
//         method: 'GET',
//         headers: {
//           'Accept': 'application/json',
//           'Content-Type': 'application/json',
//         },
//       });
  
//       // if (!response.ok) {
//       //   throw new Error(HTTP error! status: ${response.status});
//       // }
  
//       const contentType = response.headers.get('content-type');
//       if (contentType && contentType.includes('application/json')) {
//         const data = await response.json();
//         console.log("API response:", data); // Log the entire response to confirm structure
  
//         if (data && Array.isArray(data.data)) {
//           console.log("Received product data:", data.data);
  
//           // Filter by brand ID if available
//           // let filteredCategories = BID
//           //   ? data.data.filter((item) => String(item.brand_id) === String(BID))
//           //   : data.data; // If no BID, use all products
  
//           // // If BID was provided but no matches found, set all products
//           // if (BID && filteredCategories.length === 0) {
//           //   console.log("No products found for BID, showing all products.");
//           //   filteredCategories = data.data;
//           // }
  
//           setCategories(data.data);
//           // console.log("Categories to display:", filteredCategories);
//         } else {
//           Alert.alert("Error", "Fetched data is not an array.");
//         }
//       } else {
//         const text = await response.text();
//         Alert.alert("Error", "Server did not return JSON. Response: " + text);
//       }
//     } catch (error) {
//       Alert.alert("Error", `Error fetching data: ${error.message}. Please check your connection or try again later.`);
//     } finally {
//       setIsLoading(false);
//     }
//   };
  

//   // Product data as per your requirement
//   const products = [
//     { id: 1, name: 'aashirvaad idli', image: require('../Image/idly.jpg'), price: '₹ 564', status: 'Out of Stock', qty: 1, weight: '1kg' },
//     { id: 2, name: 'Dettol hand wash', image: require('../Image/dettol.jpg'), price: '₹ 564', status: 'Available', qty: 1, weight: '1kg' },
//     { id: 3, name: 'Detergents', image: require('../Image/Surfexcel.png'), price: '₹ 564', status: 'Available', qty: 1, weight: '1kg' },
//     { id: 4, name: 'aashirvaad idli', image: require('../Image/idly.jpg'), price: '₹ 564', status: 'Out of Stock', qty: 1, weight: '1kg' },
//     { id: 5, name: 'Dettol hand wash', image: require('../Image/dettol.jpg'), price: '₹ 564', status: 'Available', qty: 1, weight: '1kg' },
//     { id: 6, name: 'Detergents', image: require('../Image/Surfexcel.png'), price: '₹ 564', status: 'Available', qty: 1, weight: '1kg' },
//     { id: 7, name: 'Dettol hand wash', image: require('../Image/dettol.jpg'), price: '₹ 564', status: 'Available', qty: 1, weight: '1kg' },
//     { id: 8, name: 'Detergents', image: require('../Image/Surfexcel.png'), price: '₹ 564', status: 'Available', qty: 1, weight: '1kg' },
//   ];


//   const addOrUpdateCart = async (productId, name, price, totalAmount, quantity, image, cost, weight, salePrice, totalWeight) => {
//     if (!employeeId || !customerId) {
//       console.error("Missing user or customer ID.");
//       return;
//     }

//     setIsLoading(true);
//     const response = await fetch('https://10.0.2.2:3001/mob/cart/create-cart-by-Bags', {
//       method: 'POST',
//       body: JSON.stringify({
//         employee_id: employeeId,
//         customer_id: customerId,
//         product_id: productId,
//         product_image: image,
//         product_name: name,
//         cost: price,
//         total_price: totalAmount,
//         quantity: quantity,
//         bag_weight: weight,         // Include weight
//         SalePrice: salePrice,
//         total_weight: totalWeight
//       }),
//       headers: {
//         Accept: 'application/json',
//         'Content-Type': 'application/json',
//       },
//     });

//     const contentType = response.headers.get('content-type');
//     if (contentType && contentType.includes('application/json')) {
//       const data = await response.json();
//       if (!data.success) {
//         Alert.alert('Error', `Server error: ${data.message}`);
//         console.error('Error details:', data.error);
//       } else {
//         console.log("Cart created or updated successfully:", data);
//       }
//     } else {
//       const errorText = await response.text();
//       console.error('Unexpected response:', errorText);
//       Alert.alert('Error', 'Unexpected response from server. Please try again.');
//     }
//     // } catch (error) {
//     //   console.error('Error adding to cart:', error);
//     //   Alert.alert('Error', 'Failed to add to cart. Please check your connection and try again.');
//     // } finally {
//     //   setIsLoading(false);
//     // }
//   };



//   const handleAdd = async (index, productId, name, price, image, weight, salePrice) => {
//     const newTotalWeight = (parseFloat(totalweight[index]) || 0) + parseFloat(weight);

//     setQuantities((prevQuantities) => ({
//       ...prevQuantities,
//       [index]: (prevQuantities[index] || 0) + 1,
//     }));

//     setTotalAmounts((prevAmounts) => ({
//       ...prevAmounts,
//       [index]: (prevAmounts[index] || 0) + price,
//     }));

//     setTotalweight((prevweights) => ({
//       ...prevweights,
//       [index]: newTotalWeight,
//     }));

//     await addOrUpdateCart(productId, name, price, price, 1, image, price, weight, salePrice, newTotalWeight);
//   };

//   const handleSubtract = async (index, productId, name, price, image, weight, salePrice) => {
//     const currentQuantity = quantities[index] || 0;
//     if (currentQuantity <= 0) return; // Ensure quantity doesn’t go negative

//     const newQuantity = currentQuantity - 1;
//     const newTotalAmount = (parseFloat(totalAmounts[index]) || 0) - parseFloat(price);
//     const newTotalWeight = (parseFloat(totalweight[index]) || 0) - parseFloat(weight);

//     setQuantities((prevQuantities) => ({
//       ...prevQuantities,
//       [index]: newQuantity,
//     }));

//     setTotalAmounts((prevAmounts) => ({
//       ...prevAmounts,
//       [index]: newTotalAmount >= 0 ? newTotalAmount : 0,
//     }));

//     setTotalweight((prevweights) => ({
//       ...prevweights,
//       [index]: newTotalWeight >= 0 ? newTotalWeight : 0,
//     }));

//     // // Call addOrUpdateCart or removeFromCart based on the new quantity
//     // if (newQuantity > 0) {
//     //   await addOrUpdateCart(productId, name, price, newTotalAmount, newQuantity, image, price, weight, salePrice, newTotalWeight);
//     // } else {
//     //   await removeFromCart(productId, name, price, salePrice, 1, image); // Removes item if quantity is zero
//     // }
// };



//   const filteredItems = categories.filter((item) =>
//     item.product_name && item.product_name.toLowerCase().includes(searchQuery.toLowerCase())
//   );
//   const renderProduct = ({ item, index }) => {
//     const quantity = quantities[index] || 0;
//     const statusColor = item.stock_status === 'in stock ' ? 'green' : 'red';
//     return (
//       <View>
//         <Card style={{ backgroundColor: '#ebeded', padding: 13, margin: 7, overflow: 'hidden', width: '95%', alignSelf: 'center' }}>
//           <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
//             <View style={{ flexDirection: 'row', flex: 1, alignItems: 'center', gap: 20 }}>
//               <Image source={{ uri: `https://10.0.2.2:3001/storage/userdp/${item.product_image}` }} resizeMode='contain' style={{ width: 80, height: 80, borderRadius: 10 }} />
//               <View>
//                 <Text style={{ color: 'black', fontWeight: 'bold' }}>{item.product_name}</Text>
//                 <Text style={{ color: 'black', fontWeight: 'bold' }}>saleprice: ₹ {item.sale_price}</Text>
//                 <Text style={{ color: 'black', fontWeight: 'bold' }}>wight: {item.bag_weight}</Text>
//                 <Text style={{ color: 'black', fontWeight: 'bold' }}>current price: ₹ {item.bag_price}</Text>

//                 {/* <View style={{ flexDirection: 'row', alignItems: 'center' }}>
//                   <Icon
//                     name='file-edit-outline'
//                     size={24}
//                     color={'black'}
//                     style={{ marginLeft: 10, marginTop: 10 }}
//                     onPress={() => {
//                       setSelectedItem(item);
//                       setVisible_A(true);
//                     }}
//                   />
//                 </View> */}
//                 <Text style={{ color: statusColor, fontWeight: 'bold' }}>{item.stock_status}</Text>
//               </View>
//             </View>

//             <View style={{ alignSelf: 'flex-end', marginRight: 5, marginTop: -30 }}>
//               {/* <Icon name='weight-kilogram' size={28} color='navy' style={{ marginLeft: 30, marginBottom: 30 }} onPress={() => { setVisibility({ ...visibility, [item.id]: !visibility[item.id] }) }} /> */}

//               {quantity === 0 ? (
//                 <Button
//                   mode="contained"
//                   onPress={() => handleAdd(index, item.bagproduct_id, item.product_name, item.bag_price, item.product_image, item.bag_weight, item.SalePrice)}
//                   style={{ height: 38, borderRadius: 4, justifyContent: 'center', alignSelf: 'center', backgroundColor: 'navy' }}
//                     labelStyle={{ color: 'white', fontSize: 13 }}
//                 >
//                   Add +
//                 </Button>
//               ) : (
//                 <View style={{ flexDirection: 'row', alignItems: 'center', gap: 3 }}>
//                   <TouchableOpacity onPress={() => handleSubtract(index, item.bagproduct_id, item.product_name, item.bag_price, item.product_image, item.bag_weight, item.SalePrice)} activeOpacity={0.6}>
//                     <Icon name='minus' color={'black'} size={20} style={{
//                           width: 25,
//                           height: 25,
//                           borderRadius: 4,
//                           justifyContent: 'center',
//                           textAlign: 'center',
//                           textAlignVertical: 'center',
//                           borderColor: 'navy',
//                           borderWidth: 2,
//                           backgroundColor: 'white',
//                         }} />
//                   </TouchableOpacity>
//                   <Text style={{ fontSize: 20, textAlign: 'center', textAlignVertical: 'center', color: 'white', width: 25, height: 25, backgroundColor: 'navy' }}>{quantity}</Text>
//                   <TouchableOpacity onPress={() => handleAdd(index, item.bagproduct_id, item.product_name, item.bag_price, item.product_image, item.bag_weight, item.SalePrice)} activeOpacity={0.6}>
//                     <Icon name='plus' color={'black'} size={20} style={{
//                           width: 25,
//                           height: 25,
//                           borderRadius: 4,
//                           justifyContent: 'center',
//                           textAlign: 'center',
//                           textAlignVertical: 'center',
//                           borderColor: 'navy',
//                           borderWidth: 2,
//                           backgroundColor: 'white',
//                         }} />
//                   </TouchableOpacity>
//                 </View>
//               )}
//             </View>
//           </View>
//         </Card>
//       </View>
//     );
//   };

//   useFocusEffect(
//     useCallback(() => {
//       setQuantities({});
//       setTotalAmounts({});
//       setTotalweight({});
//       setSelectedWeight(null);
//       setVisibility({});
//     }, [])
//   );

//    useEffect(() => {
//     const getUserID = async () => {
//       const userID = await AsyncStorage.getItem("EMPLOYEE_ID");
//       console.log("userId======>", userID);
//       console.log("customerid======>", customerId);

      
//       const cId = await AsyncStorage.getItem("customerId");
//       const BID = await AsyncStorage.getItem("brandId");
  
//       setEmployeeId(userID);
//       setCustomerId(cId);
  
//       if (BID) {
//         console.log("brandId======>>", BID);
//         setBrandId(BID);
//       } else {
//         console.log("brandId is not set in AsyncStorage.");
//         setBrandId(null);
//       }
  
//       // Await fetch operations if needed
//       // await fetchCustomers(userID);
//       await fetchCategories();
//     };
  
//     // Call the async function
//     getUserID();
  
//     // Empty array dependency to ensure this only runs on mount
//   }, []);

//   return (
//     <View  style={{ backgroundColor:'white',flex:1}}>
//       {/* Search Section */}
//       <TextInput
//         mode="outlined"
//         placeholder="Search  Products"
//         outlineStyle={{ borderRadius: 20,borderWidth:2,borderColor:'lightgray' }}
//         style={{
//             fontSize: 15,
//             width: '95%',
//             alignSelf:'center',
//             margin: 20,
//             height: 40,}}
//         left={<TextInput.Icon icon="magnify" />}
//         value={searchQuery}
//         onChangeText={(text) => setSearchQuery(text)}
//       />

// <View style={{marginBottom:90}}>
//       <FlatList
//         data={filteredItems}
//         renderItem={renderProduct}
//         keyExtractor={(item) => item.bagproduct_id.toString()}
//       />
//       </View>
//       {/* <View style={{ width: '100%', alignItems: "center" }}>
//         <FlatList
//           data={products}
//           renderItem={bottomItem}
//           horizontal={true}
//           keyExtractor={item => item.id}
//         />
//       </View> */}
//       <HideModal
//         visible={visible_A}
//         back={() => setVisible_A(false)}
//         selectedItem={selectedItem}
//         updateCart={(updatedItem) => {
//           // Update cart logic
//           setVisible_A(false);
//         }}
//         deleteItem={(id) => {
//           // Delete item logic
//           setVisible_A(false);
//         }}
//       />

//     </View>
//   );
// } 
// export default function Products({ navigation }) {
//   const [employeeId, setEmployeeId] = useState(" "); // State to store employee ID
//   const [customerId, setCustomerId] = useState(null); // State to store employee ID
//   // const [brandId, setBrandId] = useState(null); // State to store employee ID
//   const [customerName, setCustomerName] = useState(null);
//   // const [brandName, setBrandName] = useState(null);

//   const { colors } = useTheme();
//   useEffect(() => {
//     const getUserID = async () => {
//       const userID = await AsyncStorage.getItem("EMPLOYEE_ID");
//       console.log("userId======>", userID);
//       console.log("customerId======<>", customerId);
//       console.log("customerName======<>",customerName);


//       const cnm = await AsyncStorage.getItem("customername");
//       const cId = await AsyncStorage.getItem("customerId");
//       const BID = await AsyncStorage.getItem("brandId");
//       // const Bn = await AsyncStorage.getItem("brandname");
//       // setBrandName(Bn)
//       setCustomerName(cnm)
//       setEmployeeId(userID);
//       setCustomerId(cId);
//       console.log("brandname======>>",Bn );

//       // if (BID) {
//       //   console.log("brandId======>>", brandId);
//       //   setBrandId(BID);
//       // } else {
//       //   console.log("brandId is not set in AsyncStorage.");
//       //   setBrandId(null);
//       // }
  
//       // Await fetch operations if needed
//       // await fetchCustomers(userID);
//     };
  
//     // Call the async function
//     getUserID();
  
//     // Empty array dependency to ensure this only runs on mount
//   }, []);

// const CID=customerId
// const CNM=customerName
// console.log("CID=>",CID)
// console.log("CNM=>",CNM)

//   return (
//     <View style={{ flex: 1, }}>
//       {/* Header Section */}
//       <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: 'navy', justifyContent: "space-between", padding: 10 }}>
//         <View style={{ flexDirection: 'row', alignItems: 'center', padding: 10 }}>
//           <Icon name='arrow-left' size={34} color={"white"} onPress={() => navigation.goBack()} />
//           {/* <Text style={{ color: 'white', fontSize: 20, marginLeft: 10 }}>{brandName}</Text> */}

//         </View>
//         <View>
//           <Icon name='cart-check' size={34} color={"white"} onPress={() => navigation.navigate("Cart",AsyncStorage.setItem("customerId",CID),AsyncStorage.setItem("customername",CNM),console.log("customerId===>",CID),console.log("cnf===>",CNM))} />
//           {/* <Image source={require("../Image/basket.jpg")} style={{height:50,width:50}}></Image> */}
          
//         </View>
//       </View>


//       {/* Tab Navigator Section */}
//       <View style={{ flex: 1 }}>
//         <Tab.Navigator
//           screenOptions={{
//             tabBarLabelStyle: { fontSize: 14, fontWeight: 'bold' },
//             tabBarIndicatorStyle: { backgroundColor: 'navy' },
//             tabBarScrollEnabled: true,
//             tabBarItemStyle: { width: 130 },
//           }}
//         >
//           <Tab.Screen name="Kilograms" component={TabOne} />
//           <Tab.Screen name="Boxes" component={TabTwo} />
//           <Tab.Screen name="Dozens" component={TabThree} />
//           <Tab.Screen name="Bags" component={TabFour} />
//         </Tab.Navigator>
//       </View>
//     </View>
//   );
// }


import React, { useState, useEffect } from 'react';
import {
  View,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { TextInput, Provider as PaperProvider, Text } from 'react-native-paper';

const AllProducts = ({ navigation }) => {
  // States
  const [itemDropdownVisible, setItemDropdownVisible] = useState(false);
  const [unitDropdownVisible, setUnitDropdownVisible] = useState(false);
  const [itemSearchText, setItemSearchText] = useState('');
  const [unitSearchText, setUnitSearchText] = useState('');
  const [selectedItem, setSelectedItem] = useState('');
  const [Unit, setUnit] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [discount, setDiscount] = useState(0);
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [employeeId, setEmployeeId] = useState('');
  const [customerId, setCustomerId] = useState('');
  const [salePrice, setSalePrice] = useState('');
  const [totalPrice, setTotalPrice] = useState(0);
  const [filteredItems, setFilteredItems] = useState([]);
  const [filteredUnits, setFilteredUnits] = useState(['Boxes', 'Dozens', 'Bags', 'Pieces']);
  const [description, setDescription] = useState(''); // New state for description
  const [Purchaseprice,setPurchaseprice] = useState('');

  const API_URL = 'https://10.0.2.2:3001/mob/products/get-all-products';

  const theme = {
    colors: {
      primary: 'blue',
      text: 'gray',
      placeholder: 'gray',
      background: 'white',
    },
  };

  // Fetch Categories
  const fetchCategories = async () => {
    setIsLoading(true);
    try {
      const response = await fetch(API_URL, {
        method: 'GET',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      });

      const contentType = response.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        const data = await response.json();
        if (Array.isArray(data.data)) {
          setCategories(data.data);
          setFilteredItems(data.data);
        } else {
          Alert.alert('Error', 'Fetched data is not an array.');
        }
      } else {
        const text = await response.text();
        Alert.alert('Error', `Server did not return JSON. Response: ${text}`);
      }
    } catch (error) {
      Alert.alert('Error', `Error fetching data: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  // Handle Add/Update Cart
  // const addOrUpdateCart = async () => {
  //   if (!employeeId || !customerId || !selectedItem || Unit || !salePrice || quantity <= 0) {
  //     Alert.alert('Error', 'Please fill all fields before adding to the cart.');
  //     return;
  //   }

  //   setIsLoading(true);
  //   try {
  //     const response = await fetch('https://localhost:3001/mob/cart/create-cart', {
  //       method: 'POST',
  //       body: JSON.stringify({
  //         employee_id: employeeId,
  //         customer_id: customerId,
  //         product_name: selectedItem,
  //         Units: Unit,
  //         discount:discount,
  //         sale_price: salePrice,
  //         quantity: quantity,
  //         total_price: totalPrice,
  //         description:description
  //       }),
  //       headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
  //     });

  //     const contentType = response.headers.get('content-type');
  //     if (contentType && contentType.includes('application/json')) {
  //       const data = await response.json();
  //       if (data.success) {
  //         Alert.alert('Success', 'Cart created/updated successfully!');
  //         console.log("create data",data)
  //       } else {
  //         Alert.alert('Error', Server error: ${data.message});
  //       }
  //     } else {
  //       const errorText = await response.text();
  //       Alert.alert('Error', Unexpected response from server: ${errorText});
  //     }
  //   } catch (error) {
  //     Alert.alert('Error', Failed to add to cart: ${error.message});
  //   } finally {
  //     setIsLoading(false);
  //   }
  // };

  const addOrUpdateCart = async () => {
    if (!employeeId || !customerId || !selectedItem || !Unit || !salePrice || quantity <= 0) {
      Alert.alert('Error', 'Please fill all fields before adding to the cart.');
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch('https://10.0.2.2:3001/mob/cart/create-cart', {
        method: 'POST',
        body: JSON.stringify({
          employee_id: employeeId,
          customer_id: customerId,
          product_name: selectedItem,
          Units: Unit,
          discount:discount,
          sale_price: salePrice,
          purchase_price:Purchaseprice,
          quantity: quantity,
          total_price: totalPrice,
          description:description
        }),
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      });

      const contentType = response.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        const data = await response.json();
        if (data.success) {
          Alert.alert('Success', 'Cart created/updated successfully!');
          navigation.navigate("Cart")
          console.log("create data",data)
        } else {
          Alert.alert('Error',` Server error: ${data.message}`);
        }
      } else {
        const errorText = await response.text();
        Alert.alert('Error', `Unexpected response from server: ${errorText}`);
      }
    } catch (error) {
      Alert.alert('Error', `Failed to add to cart: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  // Handle Item and Unit Search
  const handleSearch = (type, text) => {
    if (type === 'item') {
      setItemSearchText(text);
      setFilteredItems(categories.filter(item =>
        item.product_name.toLowerCase().includes(text.toLowerCase())
      ));
    } 
  };

  // Select Item and Unit
  const selectItem = (item) => {
    setSelectedItem(item.product_name);
    setSalePrice(item.sale_price);
    setPurchaseprice(item.purchase_price)
    setUnit(item.Units);
     // Set sale price based on the selected item
    setItemDropdownVisible(false);
    setItemSearchText('');
  };

  // const selectUnit = (unit) => {
  //   setSelectedUnit(unit);
  //   setUnitDropdownVisible(false);
  //   setUnitSearchText('');
  // };

  // Fetch Employee and Customer Data
  useEffect(() => {
    const fetchData = async () => {
      try {
        const userID = await AsyncStorage.getItem('EMPLOYEE_ID');
        const cId = await AsyncStorage.getItem('customerId');
        setEmployeeId(userID);
        setCustomerId(cId);
        await fetchCategories();
      } catch (error) {
        console.error('Error fetching user data:', error);
      }
    };

    fetchData();
  }, []);

  // Recalculate Total Price
  useEffect(() => {
    const total = quantity * salePrice;
    const totalWithDiscount = total - (total * discount) / 100;
    setTotalPrice(totalWithDiscount);
  }, [quantity, discount, salePrice]);

   const creatorder=async()=>{
  addOrUpdateCart()
   }
  return (
    <PaperProvider theme={theme}>
      <View style={{ flex: 1, backgroundColor: 'white' }}>
        <View style={styles.header}>
          <Icon name="chevron-left" size={35} color="white" onPress={() => navigation.goBack()} />
          <Text variant="titleMedium" style={styles.headerText}>Add Product</Text>
        </View>

        <View style={{ margin: 15, gap: 7 }}>
          {/* Item Name */}
          <View style={{position: 'relative', marginBottom: 5}}>
            <TextInput
              label="Item Name"
              mode="outlined"
              editable={false}
              value={selectedItem}
              onFocus={() => setItemDropdownVisible(true)}
              right={<TextInput.Icon icon={itemDropdownVisible ? 'chevron-up' : 'chevron-down'} size={30} onPress={() => setItemDropdownVisible(!itemDropdownVisible)} />}
            />
            {itemDropdownVisible && (
              <View style={styles.dropdownContainer}>
                <TextInput
                  placeholder="Search Items"
                  value={itemSearchText}
                  onChangeText={(text) => handleSearch('item', text)}
                  style={styles.searchInput}
                />
                <FlatList
                  data={filteredItems}
                  keyExtractor={(item) => item.product_id.toString()}
                  renderItem={({ item }) => (
                    <TouchableOpacity style={styles.dropdownItem} onPress={() => selectItem(item)}>
                      <Text>{item.product_name}</Text>
                    </TouchableOpacity>
                  )}
                />
              </View>
            )}
          </View>

          {/* Units */}
          <TextInput
            label="Units"
            mode="outlined"
            value={Unit}
            onChangeText={setUnit}
            style={styles.inputField}
            keyboardType="numeric"
          />
          {/* <View style={{position: 'relative', marginBottom: 5}}>
            <TextInput
              label="Units"
              mode="outlined"
              editable={false}
              value={selectedUnit}
              onFocus={() => setUnitDropdownVisible(true)}
              right={<TextInput.Icon icon={unitDropdownVisible ? 'chevron-up' : 'chevron-down'} size={30} onPress={() => setUnitDropdownVisible(!unitDropdownVisible)} />}
            />
            {unitDropdownVisible && (
              <View style={styles.dropdownContainer}>
                <TextInput
                  placeholder="Search Units"
                  value={unitSearchText}
                  onChangeText={(text) => handleSearch('unit', text)}
                  style={styles.searchInput}
                />
                <FlatList
                  data={filteredUnits}
                  keyExtractor={(unit, index) => index.toString()}
                  renderItem={({ item }) => (
                    <TouchableOpacity style={styles.dropdownItem} onPress={() => selectUnit(item)}>
                      <Text>{item}</Text>
                    </TouchableOpacity>
                  )}
                />
              </View>
            )}
          </View> */}
          <TextInput
            label="Purchase Price"
            mode="outlined"
            value={Purchaseprice}
            onChangeText={setPurchaseprice}
            style={styles.inputField}
            keyboardType="numeric"
          />
          {/* Sale Price */}
          <TextInput
            label="Sale Price"
            mode="outlined"
            value={salePrice}
            onChangeText={setSalePrice}
            style={styles.inputField}
            keyboardType="numeric"
          />

          {/* Quantity */}
          <TextInput
            label="Quantity"
            mode="outlined"
            value={String(quantity)}
            onChangeText={(text) => setQuantity(parseInt(text) || 0)}
            style={styles.inputField}
            keyboardType="numeric"
          />

          {/* Discount */}
          <TextInput
            label="Discount %"
            mode="outlined"
            value={String(discount)}
            onChangeText={(text) => setDiscount(parseInt(text) || 0)}
            style={styles.inputField}
            keyboardType="numeric"
          />
          {/* Description */}
        <TextInput
          label="Description (Optional)"
          mode="outlined"
          multiline
          numberOfLines={4}
          placeholder="Add a description for this product"
          style={{ backgroundColor: 'white' }}
          outlineStyle={{ borderColor: 'gray', borderRadius: 10 }}
          value={description}
          onChangeText={setDescription}
        />

        <View style={styles.priceContainer}>
          <Text variant="bodyLarge">Total Price:</Text>
          <Text variant="bodyLarge" style={styles.priceText}>
            {totalPrice}
          </Text>
        </View>

        <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between',marginHorizontal:10}}>
        <TouchableOpacity style={styles.addButton} onPress={addOrUpdateCart}>
          <Text style={styles.addButtonText}>Add More</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.addButton} onPress={creatorder} >
          <Text style={styles.addButtonText}>Done</Text>
        </TouchableOpacity>
        </View>
        </View>
      </View>
    </PaperProvider>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'navy',
    padding: 10,
    marginBottom: 20,
  },
  headerText: {
    color: 'white',
    fontWeight: 'bold',
    flex: 1,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderWidth: 1,
    borderColor: 'gray',
    padding: 12,
    borderRadius: 10,
  },
  priceText: {
    fontWeight: 'bold',
    color: 'green',
  },
  addButton: {
    backgroundColor: 'navy',
    marginTop: 20,
    borderRadius: 5,
  },
  addButtonText: {
    color: 'white',
    textAlign: 'center',
    padding: 10,
    fontWeight: 'bold',
    fontSize: 18,
  },
  dropdownContainer: {
    position: 'absolute',
    top: 65,
    width: '100%',
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: 'gray',
    zIndex: 1000,
    maxHeight: 200,
    borderRadius: 10,
    padding: 5,
  },
  searchInput: {
    // padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'gray',
  },
  dropdownItem: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'gray',
  },
  dropdownText: {
    fontSize: 16,
    color: 'black',
  },
});

export default AllProducts;