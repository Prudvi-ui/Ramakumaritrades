// import React, { useState,useEffect } from 'react'
// import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
// import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
// import {
//     View,
//     TouchableOpacity,
//     FlatList,
//     StyleSheet,
//     Alert,
//     ScrollView
//   } from 'react-native';
//   import AsyncStorage from '@react-native-async-storage/async-storage';
//   import { TextInput, Provider as PaperProvider, TextButton,  Modal, Portal, Provider ,Text} from 'react-native-paper';

// const Tab = createMaterialTopTabNavigator();


// export function HideModal1({ visible, back ,navigation}) {
//     const [displayValue, setDisplayValue] = useState('');
//     const [result, setResult] = useState(null);


//     const handlePress = (value) => {
//         if (value === 'AC') {
//             setDisplayValue('');
//             setResult(null);
//         } else if (value === '=') {
//             try {
//                 setResult(eval(displayValue));
//             } catch (e) {
//                 setResult('Error');
//             }
//         } else if (value === '%') {
//             try {
//                 setDisplayValue(String(eval(displayValue) / 100));
//             } catch (e) {
//                 setResult('Error');
//             }
//         } else {
//             setDisplayValue(displayValue + value);
//         }
//     };

//     const handleBackspace = () => {
//         setDisplayValue(displayValue.slice(0, -1));
//     };

//     const renderButton = (label) => (
//         <TouchableOpacity style={buttonStyle} onPress={() => handlePress(label)}>
//             <Text style={buttonTextStyle}>{label}</Text>
//         </TouchableOpacity>
//     );
//     const renderButton1 = () => (
//         <TouchableOpacity onPress={handleBackspace} style={buttonStyle}>
//         <Text style={buttonTextStyle}>⌫</Text>
//         </TouchableOpacity>  
//     );

//     return (
//         <Portal>
//             <Modal visible={visible} onDismiss={back}>
//                 <View style={containerStyle}>
//                 <Icon name='close' size={30} color='white' style={{  alignSelf:'flex-end' }} onPress={back}/>
//                     {/* Display Area */}
//                     <View style={displayAreaStyle}>
//                         <Text style={displayTextStyle}>
//                             {result !== null ? result : displayValue}
//                         </Text>
//                     </View>

//                     {/* Buttons */}
//                     <View style={rowStyle1}>
//                         {renderButton('AC')}
//                         {renderButton('-')}
//                         {renderButton('+')}
//                         {renderButton1 ('⌫')}                         


//                     </View>

//                     <View style={rowStyle}>
//                         {renderButton('7')}
//                         {renderButton('8')}
//                         {renderButton('9')}
//                         {renderButton('/')}
//                     </View>

//                     <View style={rowStyle}>
//                         {renderButton('4')}
//                         {renderButton('5')}
//                         {renderButton('6')}
//                         {renderButton('*')}
//                     </View>

//                     <View style={rowStyle}>
//                         {renderButton('1')}
//                         {renderButton('2')}
//                         {renderButton('3')}
//                         {renderButton('.')}
//                     </View>

//                     <View style={rowStyle}>
//                         {renderButton('0')}
//                         {renderButton('00')}
//                         {renderButton('%')}
//                         {renderButton('=')}
//                     </View>
//                 </View>
//             </Modal>
//         </Portal>
//     );
//   }

//   const containerStyle = {
//     height: 450,
//     width: '85%',
//     justifyContent: 'space-between',
//     backgroundColor: 'navy',
//     alignSelf: 'center',
//     padding: 20,
//     borderRadius: 10,
//   };

//   const displayAreaStyle = {
//     borderWidth: 1,
//     backgroundColor: 'white',
//     borderColor: 'white',
//     borderRadius: 10,
//     padding: 10,
//     minHeight: 50,
//     justifyContent: 'center',
//     marginBottom: 15

//   };

//   const displayTextStyle = {
//     fontSize: 24,
//     textAlign: 'right',
//     color: 'black',
//   };

//   const rowStyle = {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginBottom: 10,
//   };
//   const rowStyle1 = {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     width:"100%",
//     marginBottom: 10,
//   };

//   const buttonStyle = {
//     backgroundColor: 'transparent',  
//     padding: 5,
//     borderRadius: 20,
//     borderWidth: 1,
//     borderColor: 'white',
//     flex: 1,
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginHorizontal: 5,
//   };

//   const buttonTextStyle = {
//     color: 'white',
//     fontSize: 20,


//   };

//   const Products = ({ navigation }) => {
//     // States
//     const [itemDropdownVisible, setItemDropdownVisible] = useState(false);
//     const [unitDropdownVisible, setUnitDropdownVisible] = useState(false);
//     const [itemSearchText, setItemSearchText] = useState('');
//     const [unitSearchText, setUnitSearchText] = useState('');
//     const [selectedItem, setSelectedItem] = useState('');
//     const [Unit, setUnit] = useState('');
//     const [quantity, setQuantity] = useState(1);
//     const [discount, setDiscount] = useState(0);
//     const [categories, setCategories] = useState([]);
//     const [isLoading, setIsLoading] = useState(false);
//     const [employeeId, setEmployeeId] = useState('');
//     const [customerId, setCustomerId] = useState('');
//     const [salePrice, setSalePrice] = useState('');
//     const [Purchaseprice,setPurchaseprice] = useState('');
//     const [Brand, setBrand] = useState([]);
//     const [brandSearchText, setBrandSearchText] = useState('');
//     const [totalPrice, setTotalPrice] = useState(0);
//     const [filteredItems, setFilteredItems] = useState([]);
//     const [filteredBrands, setFilteredBrands] = useState([]);
//     const [filteredUnits, setFilteredUnits] = useState(['Boxes', 'Dozens', 'Bags', 'Pieces']);
//     const [description, setDescription] = useState(''); // New state for description
//           // const [brandid,setBrandid]=useState("")
//     const [selectedBrand, setSelectedBrand] = useState('');
//     const [brandname, setBrandName] = useState(null);
//     const [visible_b, setVisible_b] = useState(false);
//     const [brandDropdownVisible, setBrandDropdownVisible] = useState(false);
//     const [customername, setCustomername] = useState(null);
//     const [customeraddress, setCustomeraddress] = useState(null);

//     const ondismis_b = () => { setVisible_b(false) };
//     const theme = {
//       colors: {
//         primary: 'blue',
//         text: 'gray',
//         placeholder: 'gray',
//         background: 'white',
//       },
//     };

//     // Fetch Categories
//     const API_URL = 'https://server.ramakumaritrades.co.in/mob/products/get-all-products';
//     const fetchCategories = async (selectedBrandId) => {
//       console.log("Selected Brand ID:", selectedBrandId);  // Log the selected brand_id to ensure it's correct
//       setIsLoading(true);

//       try {
//           const response = await fetch(API_URL, {
//               method: 'GET',
//               headers: {
//                   Accept: 'application/json',
//                   'Content-Type': 'application/json',
//               },
//           });

//           if (!response.ok) {
//               throw new Error(`HTTP error! status: ${response.status}`);
//           }

//           const contentType = response.headers.get('content-type');
//           if (contentType && contentType.includes('application/json')) {
//               const data = await response.json();

//               if (data && Array.isArray(data.data)) {
//                   console.log("Received product data:", data.data);

//                   // Filter products by the selected brand_id
//                   // const filteredCategories = data.data.filter((item) => item.brand_id === selectedBrandId);
//                   // console.log("Filtered products:", filteredCategories);
//                   const filteredCategories = data.data.filter((item) => {
//                     const itemBrandId = String(item.brand_id).padStart(6, '0'); // Normalize item.brand_id
//                     const normalizedBID = String(selectedBrandId).padStart(6, '0'); // Normalize BID

//                     console.log("Normalized Item brand_id:", itemBrandId);
//                     console.log("Normalized BID:", normalizedBID);

//                     return itemBrandId === normalizedBID;
//                   });

//                   console.log("Filtered categories:", filteredCategories);


//                   // Update state with the filtered products
//                   setCategories(filteredCategories);  // Update categories (products)
//                   setFilteredItems(filteredCategories); // Update filtered items for item dropdown
//               } else {
//                   Alert.alert("Error", "Fetched data is not in the expected format.");
//               }
//           } else {
//               const text = await response.text();
//               Alert.alert("Error", "Server did not return JSON. Response: " + text);
//           }
//       } catch (error) {
//         navigation.navigate("Network");
//       } finally {
//           setIsLoading(false);
//       }
//   };




//     const API_URL1 = 'https://server.ramakumaritrades.co.in/mob/brand/get-all-brand';

//     // Fetching brands
//     const fetchBrand = async () => {
//         setIsLoading(true);
//         try {
//             const response = await fetch(API_URL1, {
//                 method: 'GET',
//                 headers: {
//                     'Accept': 'application/json',
//                     'Content-Type': 'application/json',
//                 },
//             });

//             const textResponse = await response.text();
//             console.log("Raw brand response:", textResponse);

//             const data = JSON.parse(textResponse);
//             console.log("Parsed brand data:", data); // Log parsed data

//             if (data.success && data.data.length > 0) {
//                 setBrand(data.data);
//                 console.log("Brands set:", data.data); // Log brands set
//             } else {
//                 Alert.alert('Failed to fetch brand data');
//             }
//         } catch (error) {
//           navigation.navigate("Network");
//         } finally {
//             setIsLoading(false);
//         }
//     };


//     const addOrUpdateCart = async (navigateToCart = false) => {
//       if (!employeeId || !customerId || !selectedItem || !Unit || !salePrice || quantity <= 0) {
//         Alert.alert('Error', 'Please fill all fields before adding to the cart.');
//         return;
//       }

//       setIsLoading(true);
//       try {
//         const response = await fetch('https://server.ramakumaritrades.co.in/mob/cart/create-cart', {
//           method: 'POST',
//           body: JSON.stringify({
//             employee_id: employeeId,
//             customer_id: customerId,
//             customer_name: customername,
//             customer_address: customeraddress,
//             product_name: selectedItem,
//             units: Unit,
//             discount: discount,
//             sale_price: salePrice,
//             purchase_price: Purchaseprice,
//             quantity: quantity,
//             total_price: totalPrice,
//             description: description,
//           }),
//           headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
//         });

//         const contentType = response.headers.get('content-type');
//         if (contentType && contentType.includes('application/json')) {
//           const data = await response.json();
//           if (data.success) {
//             Alert.alert('Success', 'Cart created/updated successfully!');

//             // Clear input fields after success
//             setSelectedItem('');
//             setSelectedBrand('');
//             setUnit('');
//             setQuantity(1);
//             setSalePrice('');
//             setPurchaseprice('');
//             setDiscount(0);
//             setDescription('');
//             setItemSearchText('');
//             setUnitSearchText('');
//             setBrandSearchText('');

//             if (navigateToCart) {
//               navigation.navigate('Cart');
//             }
//           } else {
//             Alert.alert('Error', `Server error: ${data.message}`);
//           }
//         } else {
//           const errorText = await response.text();
//           Alert.alert('Error', `Unexpected response from server: ${errorText}`);
//         }
//       } catch (error) {
//         Alert.alert('Error', `Failed to add to cart: ${error.message}`);
//       } finally {
//         setIsLoading(false);
//       }
//     };




//     const handleSearch = (type, text) => {
//       if (type === 'brand') {
//         setBrandSearchText(text);
//         setFilteredBrands(Brand.filter(brand => brand.brand_name.toLowerCase().includes(text.toLowerCase())));
//       } else if (type === 'item') {
//         setItemSearchText(text);
//         setFilteredItems(categories.filter(item => item.product_name.toLowerCase().includes(text.toLowerCase())));
//       }
//     };

//     const selectBrand = (brand) => {
//       setSelectedBrand(brand.brand_name);
//       setBrandDropdownVisible(false);

//       // Reset item-related fields when selecting a new brand
//       setSelectedItem('');
//       setItemSearchText('');
//       setFilteredItems([]);

//       // Fetch categories for the selected brand
//       fetchCategories(brand.brand_id);
//     };

//     const selectItem = (item) => {
//       setSelectedItem(item.product_name);
//       setSalePrice(item.sale_price);
//       setPurchaseprice(item.purchase_price);
//       setUnit(item.units);
//       setItemDropdownVisible(false);
//       setItemSearchText('');
//     };
//     const handleAddMore = () => {
//       addOrUpdateCart(false); // Do not navigate
//     };

//     // Handler for "Done" button
//     const handleDone = () => {
//       addOrUpdateCart(true); // Navigate to the cart screen
//     };
//     useEffect(() => {
//       const fetchData = async () => {
//         try {
//           const userID = await AsyncStorage.getItem('EMPLOYEE_ID');
//           const cId = await AsyncStorage.getItem('customerId');
//           const bi=await AsyncStorage.getItem('brandid');
//           const bn=await AsyncStorage.getItem('brandname');
//           const cn=await AsyncStorage.getItem('customername');
//           const ca=await AsyncStorage.getItem('customeraddress');
//           setCustomername(cn);
//           setCustomeraddress(ca)
//           setBrandName(bn)
//           // setBrandid(bi)
//           setEmployeeId(userID);
//           setCustomerId(cId);
//            fetchCategories(bi);
//            fetchBrand()
//         } catch (error) {
//           console.error('Error fetching user data:', error);
//         }
//       };


//       fetchData();
//     }, []);

//     useEffect(() => {
//       setFilteredItems(categories); // Initialize filteredItems with all categories
//     }, [categories]);
//     // Recalculate Total Price
//     useEffect(() => {
//       const total = quantity * salePrice;
//       const totalWithDiscount = total - (total * discount) / 100;
//       setTotalPrice(totalWithDiscount);
//     }, [quantity, discount, salePrice]);

//      const creatorder=async()=>{
//     addOrUpdateCart()
//      }
//     return (
//       <PaperProvider theme={theme}>
//         <View style={{ flex: 1, backgroundColor: 'white' }}>
//           <ScrollView>

//           <View style={{ margin: 15, gap: 7 }}>
//             {/* Brand Dropdown */}
//             {/* <View style={{ position: 'relative', marginBottom: 10 }}>
//             <TextInput
//               label="Brand Name"
//               mode="outlined"
//               editable={false}
//               value={selectedBrand}
//               onFocus={() => setBrandDropdownVisible(true)}
//               right={ <TextInput.Icon
//                 icon={brandDropdownVisible ? "chevron-up" : "chevron-down"}
//                 size={30}
//                 onPress={() => setBrandDropdownVisible(!brandDropdownVisible)}
//               />
//           }
//             />
//             {brandDropdownVisible && (
//               <View style={styles.dropdownContainer}>
//                 <TextInput
//                   placeholder="Search Brand"
//                   value={brandSearchText}
//                   onChangeText={(text) => handleSearch('brand', text)}
//                   onFocus={() => setBrandDropdownVisible(true)}
//                   style={{ padding: 5 }}
//                 />
//                 <FlatList
//                   data={filteredBrands}
//                   keyExtractor={(item) => item.brand_id.toString()}
//                   renderItem={({ item }) => (
//                     <TouchableOpacity
//                       onPress={() => selectBrand(item)}
//                       style={{ padding: 10 }}>
//                       <Text>{item.brand_name}</Text>
//                     </TouchableOpacity>
//                   )}
//                 />
//               </View>
//             )}
//           </View> */}
//           {/* Brand Dropdown */}
//         <View style={{ position: 'relative', marginBottom: 10 }}>
//           <TextInput
//             label="Brand Name"
//             mode="outlined"
//             editable={false}
//             value={selectedBrand}
//             onFocus={() => {
//               setBrandDropdownVisible(true);
//               setFilteredBrands(Brand); // Show all brands initially
//             }}
//             right={
//               <TextInput.Icon
//                 icon={brandDropdownVisible ? "chevron-up" : "chevron-down"}
//                 size={30}
//                 onPress={() => {
//                   const newState = !brandDropdownVisible;
//                   setBrandDropdownVisible(newState);
//                   if (newState) setFilteredBrands(Brand); // Show all brands when opened
//                 }}
//               />
//             }
//           />
//           {brandDropdownVisible && (
//             <View style={styles.dropdownContainer}>
//               <TextInput
//                 placeholder="Search Brand"
//                 value={brandSearchText}
//                 onChangeText={(text) => handleSearch('brand', text)}
//                 style={{ padding: 5 }}
//               />
//               <FlatList
//                 data={filteredBrands}
//                 keyExtractor={(item) => item.brand_id.toString()}
//                 renderItem={({ item }) => (
//                   <TouchableOpacity
//                     onPress={() => selectBrand(item)}
//                     style={{ padding: 10 }}>
//                     <Text>{item.brand_name}</Text>
//                   </TouchableOpacity>
//                 )}
//               />
//             </View>
//           )}
//         </View>   
//           <View style={{position: 'relative', marginBottom: 5}}>
//               <TextInput
//                 label="Item Name"
//                 mode="outlined"
//                 editable={false}
//                 value={selectedItem}
//                 onFocus={() => setItemDropdownVisible(true)}
//                 right={<TextInput.Icon icon={itemDropdownVisible ? 'chevron-up' : 'chevron-down'} size={30} onPress={() => setItemDropdownVisible(!itemDropdownVisible)} />}
//               />
//               {itemDropdownVisible && (
//                 <View style={styles.dropdownContainer}>
//                   <TextInput
//                     placeholder="Search Items"
//                     color={"black"}
//                     value={itemSearchText}
//                     onChangeText={(text) => handleSearch('item', text)}
//                     style={styles.searchInput}
//                   />
//                   <FlatList
//                     data={filteredItems}
//                     keyExtractor={(item) => item.product_id.toString()}
//                     color={"black"}
//                     renderItem={({ item }) => (
//                       <TouchableOpacity style={styles.dropdownItem} onPress={() => selectItem(item)}>
//                         <Text>{item.product_name}</Text>
//                       </TouchableOpacity>
//                     )}
//                   />

//                 </View>
//               )}
//             </View>

//             {/* Units */}
//             <TextInput
//               label="Units"
//               mode="outlined"
//               value={Unit}
//               onChangeText={setUnit}
//               style={styles1.inputField}
//               keyboardType="numeric"
//             />

//             {/* Sale Price */}
//             <TextInput
//               label="Sale Price"
//               mode="outlined"
//               value={salePrice}
//               onChangeText={setSalePrice}
//               style={styles1.inputField}
//               keyboardType="numeric"
//             />

//             <TextInput
//               label="Purchase Price"
//               mode="outlined"
//               value={Purchaseprice}
//               onChangeText={setPurchaseprice}
//               style={styles1.inputField}
//               keyboardType="numeric"
//             />

//             {/* Quantity */}
//             <TextInput
//               label="Quantity"
//               mode="outlined"
//               value={String(quantity)}
//               onChangeText={(text) => setQuantity(parseInt(text) || 0)}
//               style={styles1.inputField}
//               keyboardType="numeric"
//             />

//             {/* Discount */}
//             <TextInput
//               label="Discount %"
//               mode="outlined"
//               value={String(discount)}
//               onChangeText={(text) => setDiscount(parseInt(text) || 0)}
//               style={styles1.inputField}
//               keyboardType="numeric"
//             />
//             {/* Description */}
//           <TextInput
//             label="Description (Optional)"
//             mode="outlined"
//             multiline
//             numberOfLines={4}
//             placeholder="Add a description for this product"
//             style={{ backgroundColor: 'white' }}
//             outlineStyle={{ borderColor: 'gray', borderRadius: 10 }}
//             value={description}
//             onChangeText={setDescription}
//           />

//           <View style={styles1.priceContainer}>
//             <Text variant="bodyLarge">Total Price:</Text>
//             <Text variant="bodyLarge" style={styles1.priceText}>
//               {totalPrice}
//             </Text>
//           </View>
//           <HideModal1 visible={visible_b} back={ondismis_b} />

//           <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between',marginHorizontal:10}}>
//           <TouchableOpacity style={styles1.addButton} onPress={handleAddMore}>
//             <Text style={styles1.addButtonText}>Add More</Text>
//           </TouchableOpacity>
//           <Icon name='calculator-variant' size={40} color='navy' onPress={() => setVisible_b(true)} style={{alignSelf:"center",alignItems:"center",marginTop:15}}></Icon>
//           <TouchableOpacity style={styles1.addButton} onPress={handleDone} >
//             <Text style={styles1.addButtonText}>Done</Text>
//           </TouchableOpacity>
//           </View>
//           </View>
//           </ScrollView>
//         </View>
//       </PaperProvider>
//     );
//   };
//   const styles1 = StyleSheet.create({
//     header: {
//       flexDirection: 'row',
//       alignItems: 'center',
//       backgroundColor: 'navy',
//       padding: 10,
//       marginBottom: 20,
//     },
//     headerText: {
//       color: 'white',
//       fontWeight: 'bold',
//       flex: 1,
//     },
//     priceContainer: {
//       flexDirection: 'row',
//       alignItems: 'center',
//       gap: 10,
//       borderWidth: 1,
//       borderColor: 'gray',
//       padding: 12,
//       borderRadius: 10,
//     },
//     priceText: {
//       fontWeight: 'bold',
//       color: 'green',
//     },
//     addButton: {
//       backgroundColor: 'navy',
//       marginTop: 20,
//       borderRadius: 5,
//     },
//     addButtonText: {
//       color: 'white',
//       textAlign: 'center',
//       padding: 10,
//       fontWeight: 'bold',
//       fontSize: 18,
//     },
//     dropdownContainer: {
//       position: 'absolute',
//       top: 65,
//       width: '100%',
//       backgroundColor: 'white',
//       borderWidth: 1,
//       borderColor: 'gray',
//       zIndex: 1000,
//       maxHeight: 200,
//       borderRadius: 10,
//       padding: 5,
//     },
//     searchInput: {
//       // padding: 10,
//       borderBottomWidth: 1,
//       borderBottomColor: 'gray',
//     },
//     dropdownItem: {
//       padding: 10,
//       borderBottomWidth: 1,
//       borderBottomColor: 'gray',
//     },
//     dropdownText: {
//       fontSize: 16,
//       color: 'black',
//     },
//   });






//   const AllProducts = ({ navigation }) => {
//     // States
//     const [itemDropdownVisible, setItemDropdownVisible] = useState(false);
//     const [unitDropdownVisible, setUnitDropdownVisible] = useState(false);
//     const [itemSearchText, setItemSearchText] = useState('');
//     const [unitSearchText, setUnitSearchText] = useState('');
//     const [selectedItem, setSelectedItem] = useState('');
//     const [Unit, setUnit] = useState('');
//     const [quantity, setQuantity] = useState(1);
//     const [discount, setDiscount] = useState(0);
//     const [categories, setCategories] = useState([]);
//     const [isLoading, setIsLoading] = useState(false);
//     const [employeeId, setEmployeeId] = useState('');
//     const [customerId, setCustomerId] = useState('');
//     const [salePrice, setSalePrice] = useState('');
//     const [totalPrice, setTotalPrice] = useState(0);
//     const [filteredItems, setFilteredItems] = useState([]);
//     const [filteredUnits, setFilteredUnits] = useState(['Boxes', 'Dozens', 'Bags', 'Pieces']);
//     const [description, setDescription] = useState(''); // New state for description
//     const [Purchaseprice,setPurchaseprice] = useState('');
//     const [visible_b, setVisible_b] = useState(false);
//     const ondismis_b = () => { setVisible_b(false) };
//     const [customername, setCustomername] = useState(null);
//     const [customeraddress, setCustomeraddress] = useState(null);

//     const API_URL = 'https://server.ramakumaritrades.co.in/mob/products/get-all-products';

//     const theme = {
//       colors: {
//         primary: 'blue',
//         text: 'gray',
//         placeholder: 'gray',
//         background: 'white',
//       },
//     };

//     // Fetch Categories
//     const fetchCategories = async () => {
//       setIsLoading(true);
//       try {
//         const response = await fetch(API_URL, {
//           method: 'GET',
//           headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
//         });

//         const contentType = response.headers.get('content-type');
//         if (contentType && contentType.includes('application/json')) {
//           const data = await response.json();
//           if (Array.isArray(data.data)) {
//             setCategories(data.data);
//             setFilteredItems(data.data);
//           } else {
//             Alert.alert('Error', 'Fetched data is not an array.');
//           }
//         } else {
//           const text = await response.text();
//           Alert.alert('Error', `Server did not return JSON. Response: ${text}`);
//         }
//       } catch (error) {
//         navigation.navigate("Network");
//       } finally {
//         setIsLoading(false);
//       }
//     };


//     const addOrUpdateCart = async (navigateToCart = false) => {
//       if (!employeeId || !customerId || !selectedItem || !Unit || !salePrice || quantity <= 0) {
//         Alert.alert('Error', 'Please fill all fields before adding to the cart.');
//         return;
//       }

//       setIsLoading(true);
//       try {
//         const response = await fetch('https://server.ramakumaritrades.co.in/mob/cart/create-cart', {
//           method: 'POST',
//           body: JSON.stringify({
//             employee_id: employeeId,
//             customer_id: customerId,
//             customer_name: customername,
//             customer_address: customeraddress,
//             product_name: selectedItem,
//             units: Unit,
//             discount: discount,
//             sale_price: salePrice,
//             purchase_price: Purchaseprice,
//             quantity: quantity,
//             total_price: totalPrice,
//             description: description,
//           }),
//           headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
//         });

//         const contentType = response.headers.get('content-type');
//         if (contentType && contentType.includes('application/json')) {
//           const data = await response.json();
//           if (data.success) {
//             Alert.alert('Success', 'Cart created/updated successfully!');

//             // Clear input fields after success
//             setSelectedItem('');
//             setUnit('');
//             setQuantity(1);
//             setSalePrice('');
//             setPurchaseprice('');
//             setDiscount(0);
//             setDescription('');
//             setItemSearchText('');
//             setUnitSearchText('');

//             if (navigateToCart) {
//               navigation.navigate('Cart');
//             }
//           } else {
//             Alert.alert('Error', `Server error: ${data.message}`);
//           }
//         } else {
//           const errorText = await response.text();
//           Alert.alert('Error', `Unexpected response from server: ${errorText}`);
//         }
//       } catch (error) {
//         Alert.alert('Error', `Failed to add to cart: ${error.message}`);
//       } finally {
//         setIsLoading(false);
//       }
//     };




//     // Handle Item and Unit Search
//     const handleSearch = (type, text) => {
//       if (type === 'item') {
//         setItemSearchText(text);
//         setFilteredItems(categories.filter(item =>
//           item.product_name.toLowerCase().includes(text.toLowerCase())
//         ));
//       } 

//     };

//     // Select Item and Unit
//     const selectItem = (item) => {
//       setSelectedItem(item.product_name);
//       setSalePrice(item.sale_price);
//       setPurchaseprice(item.purchase_price)
//       setUnit(item.units);
//        // Set sale price based on the selected item
//       setItemDropdownVisible(false);
//       setItemSearchText('');
//     };

//     // const selectUnit = (unit) => {
//     //   setSelectedUnit(unit);
//     //   setUnitDropdownVisible(false);
//     //   setUnitSearchText('');
//     // };

//     // Fetch Employee and Customer Data
//     useEffect(() => {
//       const fetchData = async () => {
//         try {
//           const userID = await AsyncStorage.getItem('EMPLOYEE_ID');
//           const cId = await AsyncStorage.getItem('customerId');
//           const cn=await AsyncStorage.getItem('customername');
//           const ca=await AsyncStorage.getItem('customeraddress');
//           setCustomername(cn);
//           setCustomeraddress(ca)
//           setEmployeeId(userID);
//           setCustomerId(cId);
//           await fetchCategories();
//         } catch (error) {
//           console.error('Error fetching user data:', error);
//         }
//       };

//       fetchData();
//     }, []);

//     const handleAddMore = () => {
//       addOrUpdateCart(false); // Do not navigate
//     };

//     // Handler for "Done" button
//     const handleDone = () => {
//       addOrUpdateCart(true); // Navigate to the cart screen
//     };
//     // Recalculate Total Price
//     useEffect(() => {
//       const total = quantity * salePrice;
//       const totalWithDiscount = total - (total * discount) / 100;
//       setTotalPrice(totalWithDiscount);
//     }, [quantity, discount, salePrice]);

//      const creatorder=async()=>{
//     addOrUpdateCart()
//      }
//     return (
//       <PaperProvider theme={theme}>
//         <View style={{ flex: 1, backgroundColor: 'white' }}>

//          <ScrollView>
//           <View style={{ margin: 15, gap: 7 }}>
//             {/* Item Name */}
//             <View style={{position: 'relative', marginBottom: 5}}>
//               <TextInput
//                 label="Item Name"
//                 mode="outlined"
//                 editable={false}
//                 value={selectedItem}
//                 onFocus={() => setItemDropdownVisible(true)}
//                 right={<TextInput.Icon icon={itemDropdownVisible ? 'chevron-up' : 'chevron-down'} size={30} onPress={() => setItemDropdownVisible(!itemDropdownVisible)} />}
//               />
//               {itemDropdownVisible && (
//                 <View style={styles.dropdownContainer}>
//                   <TextInput
//                     placeholder="Search Items"
//                     color={"black"}
//                     value={itemSearchText}
//                     onChangeText={(text) => handleSearch('item', text)}
//                     style={styles.searchInput}
//                   />
//                   <FlatList
//                     data={filteredItems}
//                     keyExtractor={(item) => item.product_id.toString()}
//                     color={"black"}
//                     renderItem={({ item }) => (
//                       <TouchableOpacity style={styles.dropdownItem} onPress={() => selectItem(item)}>
//                         <Text>{item.product_name}</Text>
//                       </TouchableOpacity>
//                     )}
//                   />
//                 </View>
//               )}
//             </View>

//             {/* Units */}
//             <TextInput
//               label="Units"
//               mode="outlined"
//               value={Unit}
//               color={"black"}
//               onChangeText={setUnit}
//               style={styles.inputField}
//               keyboardType="numeric"
//             />

//             <TextInput
//               label="Purchase Price"
//               mode="outlined"
//               value={Purchaseprice}
//               color={"black"}
//               onChangeText={setPurchaseprice}
//               style={styles.inputField}
//               keyboardType="numeric"
//             />
//             {/* Sale Price */}
//             <TextInput
//               label="Sale Price"
//               mode="outlined"
//               color={"black"}
//               value={salePrice}
//               onChangeText={setSalePrice}
//               style={styles.inputField}
//               keyboardType="numeric"
//             />

//             {/* Quantity */}
//             <TextInput
//               label="Quantity"
//               mode="outlined"
//               color={"black"}
//               value={String(quantity)}
//               onChangeText={(text) => setQuantity(parseInt(text) || 0)}
//               style={styles.inputField}
//               keyboardType="numeric"
//             />

//             {/* Discount */}
//             <TextInput
//               label="Discount %"
//               mode="outlined"
//               color={"black"}
//               value={String(discount)}
//               onChangeText={(text) => setDiscount(parseInt(text) || 0)}
//               style={styles.inputField}
//               keyboardType="numeric"
//             />
//             {/* Description */}
//           <TextInput
//             label="Description (Optional)"
//             mode="outlined"
//             multiline
//             numberOfLines={4}
//             color={"black"}
//             placeholder="Add a description for this product"
//             style={{ backgroundColor: 'white' }}
//             outlineStyle={{ borderColor: 'gray', borderRadius: 10 }}
//             value={description}
//             onChangeText={setDescription}
//           />

//           <View style={styles.priceContainer}>
//             <Text variant="bodyLarge">Total Price:</Text>
//             <Text variant="bodyLarge" style={styles.priceText}>
//               {totalPrice}
//             </Text>
//           </View>
//           <HideModal1 visible={visible_b} back={ondismis_b} />
//           <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between',marginHorizontal:10}}>
//           <TouchableOpacity style={styles.addButton} onPress={handleAddMore}>
//             <Text style={styles.addButtonText}>Add More</Text>
//           </TouchableOpacity>
//           <Icon name='calculator-variant' size={40} color='navy' onPress={() => setVisible_b(true)} style={{alignSelf:"center",alignItems:"center",marginTop:15}}></Icon>
//           <TouchableOpacity style={styles.addButton} onPress={handleDone} >
//             <Text style={styles.addButtonText}>Done</Text>
//           </TouchableOpacity>
//           </View>
//           </View>
//           </ScrollView>
//         </View>
//       </PaperProvider>
//     );
//   };

//   const styles = StyleSheet.create({
//     header: {
//       flexDirection: 'row',
//       alignItems: 'center',
//       backgroundColor: 'navy',
//       padding: 10,
//       marginBottom: 20,
//     },
//     headerText: {
//       color: 'white',
//       fontWeight: 'bold',
//       flex: 1,
//     },
//     priceContainer: {
//       flexDirection: 'row',
//       alignItems: 'center',
//       gap: 10,
//       borderWidth: 1,
//       borderColor: 'gray',
//       padding: 12,
//       borderRadius: 10,
//     },
//     priceText: {
//       fontWeight: 'bold',
//       color: 'green',
//     },
//     addButton: {
//       backgroundColor: 'navy',
//       marginTop: 20,
//       borderRadius: 5,
//     },
//     addButtonText: {
//       color: 'white',
//       textAlign: 'center',
//       padding: 10,
//       fontWeight: 'bold',
//       fontSize: 18,
//     },
//     dropdownContainer: {
//       position: 'absolute',
//       top: 65,
//       width: '100%',
//       backgroundColor: 'white',
//       borderWidth: 1,
//       borderColor: 'gray',
//       zIndex: 1000,
//       maxHeight: 200,
//       borderRadius: 10,
//       padding: 5,
//     },
//     searchInput: {
//       // padding: 10,
//       borderBottomWidth: 1,
//       borderBottomColor: 'gray',
//       fontSize:10,
//       fontWeight:'bold'
//     },
//     dropdownItem: {
//       fontSize:10,
//       fontWeight:'bold',
//       padding: 10,
//       borderBottomWidth: 1,
//       borderBottomColor: 'gray',
//     },
//     dropdownText: {
//       fontSize: 18,
//       color: 'black',
//     },
//   });






// export default function Myorder({ navigation }) {
//     return (
//         <View style={{ flex: 1, backgroundColor: 'white' }}>
// <View style={{ flexDirection: 'row', alignSelf: 'center', backgroundColor: 'navy', width: '100%', padding: 10, gap: 90, alignItems: 'center' }}>
//     <Icon name="chevron-left" color={'white'} size={35} onPress={() => navigation.goBack()} />
//     <Text style={{ fontWeight: 'bold', fontSize: 18, color: 'white' }}>Products</Text>
// </View>


//             <View style={{ marginTop: 10, flex: 1, }}>
//                 <Tab.Navigator
//                     screenOptions={{
//                         tabBarLabelStyle: { fontSize: 14,fontWeight:'bold' },
//                         tabBarIndicatorStyle: { backgroundColor: 'navy' },
//                         tabBarScrollEnabled: true,
//                         tabBarItemStyle: { width: 200 },
//                     }}
//                 >
//                     <Tab.Screen name="Brands" component={Products} />
//                     <Tab.Screen name="AllProducts" component={AllProducts} />
//                 </Tab.Navigator>
//             </View>
//         </View>
//     )
// }


import React, { useState, useEffect } from 'react'
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import {
  View,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Alert,
  ScrollView
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { TextInput, Provider as PaperProvider, TextButton, Modal, Portal, Provider, Text } from 'react-native-paper';

const Tab = createMaterialTopTabNavigator();


export function HideModal1({ visible, back, navigation }) {
  const [displayValue, setDisplayValue] = useState('');
  const [result, setResult] = useState(null);


  const handlePress = (value) => {
    if (value === 'AC') {
      setDisplayValue('');
      setResult(null);
    } else if (value === '=') {
      try {
        setResult(eval(displayValue));
      } catch (e) {
        setResult('Error');
      }
    } else if (value === '%') {
      try {
        setDisplayValue(String(eval(displayValue) / 100));
      } catch (e) {
        setResult('Error');
      }
    } else {
      setDisplayValue(displayValue + value);
    }
  };

  const handleBackspace = () => {
    setDisplayValue(displayValue.slice(0, -1));
  };

  const renderButton = (label) => (
    <TouchableOpacity style={buttonStyle} onPress={() => handlePress(label)}>
      <Text style={buttonTextStyle}>{label}</Text>
    </TouchableOpacity>
  );
  const renderButton1 = () => (
    <TouchableOpacity onPress={handleBackspace} style={buttonStyle}>
      <Text style={buttonTextStyle}>⌫</Text>
    </TouchableOpacity>
  );

  return (
    <Portal>
      <Modal visible={visible} onDismiss={back}>
        <View style={containerStyle}>
          <Icon name='close' size={30} color='white' style={{ alignSelf: 'flex-end' }} onPress={back} />
          {/* Display Area */}
          <View style={displayAreaStyle}>
            <Text style={displayTextStyle}>
              {result !== null ? result : displayValue}
            </Text>
          </View>

          {/* Buttons */}
          <View style={rowStyle1}>
            {renderButton('AC')}
            {renderButton('-')}
            {renderButton('+')}
            {renderButton1('⌫')}


          </View>

          <View style={rowStyle}>
            {renderButton('7')}
            {renderButton('8')}
            {renderButton('9')}
            {renderButton('/')}
          </View>

          <View style={rowStyle}>
            {renderButton('4')}
            {renderButton('5')}
            {renderButton('6')}
            {renderButton('*')}
          </View>

          <View style={rowStyle}>
            {renderButton('1')}
            {renderButton('2')}
            {renderButton('3')}
            {renderButton('.')}
          </View>

          <View style={rowStyle}>
            {renderButton('0')}
            {renderButton('00')}
            {renderButton('%')}
            {renderButton('=')}
          </View>
        </View>
      </Modal>
    </Portal>
  );
}

const containerStyle = {
  height: 450,
  width: '85%',
  justifyContent: 'space-between',
  backgroundColor: 'navy',
  alignSelf: 'center',
  padding: 20,
  borderRadius: 10,
};

const displayAreaStyle = {
  borderWidth: 1,
  backgroundColor: 'white',
  borderColor: 'white',
  borderRadius: 10,
  padding: 10,
  minHeight: 50,
  justifyContent: 'center',
  marginBottom: 15

};

const displayTextStyle = {
  fontSize: 24,
  textAlign: 'right',
  color: 'black',
};

const rowStyle = {
  flexDirection: 'row',
  justifyContent: 'space-between',
  marginBottom: 10,
};
const rowStyle1 = {
  flexDirection: 'row',
  justifyContent: 'space-between',
  width: "100%",
  marginBottom: 10,
};

const buttonStyle = {
  backgroundColor: 'transparent',
  padding: 5,
  borderRadius: 20,
  borderWidth: 1,
  borderColor: 'white',
  flex: 1,
  alignItems: 'center',
  justifyContent: 'center',
  marginHorizontal: 5,
};
const buttonTextStyle = {
  color: 'white',
  fontSize: 20,
};

const Products = ({ navigation }) => {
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
  const [Purchaseprice, setPurchaseprice] = useState('');
  const [Brand, setBrand] = useState([]);
  const [brandSearchText, setBrandSearchText] = useState('');
  const [totalPrice, setTotalPrice] = useState(0);
  const [filteredItems, setFilteredItems] = useState([]);
  const [filteredBrands, setFilteredBrands] = useState([]);
  const [filteredUnits, setFilteredUnits] = useState(['Boxes', 'Dozens', 'Bags', 'Pieces']);
  const [description, setDescription] = useState(''); // New state for description
  // const [brandid,setBrandid]=useState("")
  const [selectedBrand, setSelectedBrand] = useState('');
  const [brandname, setBrandName] = useState(null);
  const [visible_b, setVisible_b] = useState(false);
  const [brandDropdownVisible, setBrandDropdownVisible] = useState(false);
  const [customername, setCustomername] = useState(null);
  const [customeraddress, setCustomeraddress] = useState(null);
  const [selectedProductId, setSelectedProductId] = useState(null)
  const ondismis_b = () => { setVisible_b(false) };
  const theme = {
    colors: {
      primary: 'blue',
      text: 'gray',
      placeholder: 'gray',
      background: 'white',
    },
  };

  // Fetch Categories
  const API_URL = 'https://server.ramakumaritrades.co.in/mob/products/get-all-products';
  const fetchCategories = async (selectedBrandId) => {
    console.log("Selected Brand ID:", selectedBrandId);  // Log the selected brand_id to ensure it's correct
    setIsLoading(true);

    try {
      const response = await fetch(API_URL, {
        method: 'GET',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const contentType = response.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        const data = await response.json();

        if (data && Array.isArray(data.data)) {
          console.log("Received product data:", data.data);

          // Filter products by the selected brand_id
          // const filteredCategories = data.data.filter((item) => item.brand_id === selectedBrandId);
          // console.log("Filtered products:", filteredCategories);
          const filteredCategories = data.data.filter((item) => {
            const itemBrandId = String(item.brand_id).padStart(6, '0') || item.brand_id; // Normalize item.brand_id
            const normalizedBID = String(selectedBrandId).padStart(6, '0') || selectedBrandId; // Normalize BID

            console.log("Normalized Item brand_id:", itemBrandId);
            console.log("Normalized BID:", normalizedBID);

            return itemBrandId === normalizedBID;
          });

          console.log("Filtered categories:", filteredCategories);


          // Update state with the filtered products
          setCategories(filteredCategories);  // Update categories (products)
          setFilteredItems(filteredCategories); // Update filtered items for item dropdown
        } else {
          Alert.alert("Error", "Fetched data is not in the expected format.");
        }
      } else {
        const text = await response.text();
        Alert.alert("Error", "Server did not return JSON. Response: " + text);
      }
    } catch (error) {
      navigation.navigate("Nointernet");
    } finally {
      setIsLoading(false);
    }
  };




  const API_URL1 = 'https://server.ramakumaritrades.co.in/mob/brand/get-all-brand';

  // Fetching brands
  const fetchBrand = async () => {
    setIsLoading(true);
    try {
      const response = await fetch(API_URL1, {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
      });

      const textResponse = await response.text();
      console.log("Raw brand response:", textResponse);

      const data = JSON.parse(textResponse);
      console.log("Parsed brand data:", data); // Log parsed data

      if (data.success && data.data.length > 0) {
        setBrand(data.data);
        console.log("Brands set:", data.data); // Log brands set
      } else {
        Alert.alert('Failed to fetch brand data');
      }
    } catch (error) {
      navigation.navigate("Nointernet");
    } finally {
      setIsLoading(false);
    }
  };


  const addOrUpdateCart = async (navigateToCart = false) => {
    if (!employeeId || !customerId || !selectedItem || !Unit || !salePrice || quantity <= 0) {
      Alert.alert('Error', 'Please fill all fields before adding to the cart.');
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch('https://server.ramakumaritrades.co.in/mob/cart/create-cart', {
        method: 'POST',
        body: JSON.stringify({
          employee_id: employeeId,
          customer_id: customerId,
          customer_name: customername,
          customer_address: customeraddress,
          product_name: selectedItem,
          product_id: selectedProductId,
          units: Unit,
          discount: discount,
          sale_price: salePrice,
          purchase_price: Purchaseprice,
          quantity: quantity,
          total_price: totalPrice,
          description: description,
        }),
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      });

      const contentType = response.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        const data = await response.json();
        if (data.success) {
          Alert.alert('Success ✅');

          // Clear input fields after success
          setSelectedItem('');
          setSelectedProductId('')
          setSelectedBrand('');
          setUnit('');
          setQuantity(1);
          setSalePrice('');
          setPurchaseprice('');
          setDiscount(0);
          setDescription('');
          setItemSearchText('');
          setUnitSearchText('');
          setBrandSearchText('');

          if (navigateToCart) {
            navigation.navigate('Cart');
          }
        } else {
          Alert.alert('Error', `Server error: ${data.message}`);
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




  const handleSearch = (type, text) => {
    if (type === 'brand') {
      setBrandSearchText(text);
      setFilteredBrands(Brand.filter(brand => brand.brand_name.toLowerCase().includes(text.toLowerCase())));
    } else if (type === 'item') {
      setItemSearchText(text);
      setFilteredItems(categories.filter(item => item.product_name.toLowerCase().includes(text.toLowerCase())));
    }
  };

  const selectBrand = (brand) => {
    setSelectedBrand(brand.brand_name);
    setBrandDropdownVisible(false);

    // Reset item-related fields when selecting a new brand
    setSelectedItem('');
    setItemSearchText('');
    setFilteredItems([]);

    // Fetch categories for the selected brand
    fetchCategories(brand.brand_id);
  };

  const selectItem = (item) => {
    if (item.quantity <= 0) {
      Alert.alert('Out of Stock', `${item.product_name} is currently out of stock.`);
      return; // Prevent selection if out of stock
    }
    setSelectedItem(item.product_name);
    setSelectedProductId(item.product_id);
    setSalePrice(item.sale_price);
    setPurchaseprice(item.purchase_price);
    setUnit(item.units);
    setItemDropdownVisible(false);
    setItemSearchText('');
  };
  const handleAddMore = () => {
    addOrUpdateCart(false); // Do not navigate
  };

  // Handler for "Done" button
  const handleDone = () => {
    addOrUpdateCart(true); // Navigate to the cart screen
  };
  useEffect(() => {
    const fetchData = async () => {
      try {
        const userID = await AsyncStorage.getItem('EMPLOYEE_ID');
        const cId = await AsyncStorage.getItem('customerId');
        const bi = await AsyncStorage.getItem('brandid');
        const bn = await AsyncStorage.getItem('brandname');
        const cn = await AsyncStorage.getItem('customername');
        const ca = await AsyncStorage.getItem('customeraddress');
        setCustomername(cn);
        setCustomeraddress(ca)
        setBrandName(bn)
        // setBrandid(bi)
        setEmployeeId(userID);
        setCustomerId(cId);
        fetchCategories(bi);
        fetchBrand()
      } catch (error) {
        console.error('Error fetching user data:', error);
      }
    };


    fetchData();
  }, []);

  useEffect(() => {
    setFilteredItems(categories); // Initialize filteredItems with all categories
  }, [categories]);
  // Recalculate Total Price
  useEffect(() => {
    const total = quantity * salePrice;
    const totalWithDiscount = total - (total * discount) / 100;
    setTotalPrice(totalWithDiscount);
  }, [quantity, discount, salePrice]);

  const creatorder = async () => {
    addOrUpdateCart()
  }
  return (
    <PaperProvider theme={theme}>
      <View style={{ flex: 1, backgroundColor: 'white' }}>
        <ScrollView>

          <View style={{ margin: 15, gap: 7 }}>
            {/* Brand Dropdown */}
            {/* <View style={{ position: 'relative', marginBottom: 10 }}>
            <TextInput
              label="Brand Name"
              mode="outlined"
              editable={false}
              value={selectedBrand}
              onFocus={() => setBrandDropdownVisible(true)}
              right={ <TextInput.Icon
                icon={brandDropdownVisible ? "chevron-up" : "chevron-down"}
                size={30}
                onPress={() => setBrandDropdownVisible(!brandDropdownVisible)}
              />
          }
            />
            {brandDropdownVisible && (
              <View style={styles.dropdownContainer}>
                <TextInput
                  placeholder="Search Brand"
                  value={brandSearchText}
                  onChangeText={(text) => handleSearch('brand', text)}
                  onFocus={() => setBrandDropdownVisible(true)}
                  style={{ padding: 5 }}
                />
                <FlatList
                  data={filteredBrands}
                  keyExtractor={(item) => item.brand_id.toString()}
                  renderItem={({ item }) => (
                    <TouchableOpacity
                      onPress={() => selectBrand(item)}
                      style={{ padding: 10 }}>
                      <Text>{item.brand_name}</Text>
                    </TouchableOpacity>
                  )}
                />
              </View>
            )}
          </View> */}
            {/* Brand Dropdown */}
            <View style={{ position: 'relative', marginBottom: 10 }}>
              <TextInput
                label="Brand Name"
                mode="outlined"
                editable={false}
                value={selectedBrand}
                onFocus={() => {
                  setBrandDropdownVisible(true);
                  setFilteredBrands(Brand); // Show all brands initially
                }}
                right={
                  <TextInput.Icon
                    icon={brandDropdownVisible ? "chevron-up" : "chevron-down"}
                    size={30}
                    onPress={() => {
                      const newState = !brandDropdownVisible;
                      setBrandDropdownVisible(newState);
                      if (newState) setFilteredBrands(Brand); // Show all brands when opened
                    }}
                  />
                }
              />
              {brandDropdownVisible && (
                <View style={styles.dropdownContainer}>
                  <TextInput
                    placeholder="Search Brand"
                    value={brandSearchText}
                    onChangeText={(text) => handleSearch('brand', text)}
                    style={{ padding: 5 }}
                  />
                  <FlatList
                    data={filteredBrands}
                    keyExtractor={(item) => item.brand_id.toString()}
                    renderItem={({ item }) => (
                      <TouchableOpacity
                        onPress={() => selectBrand(item)}
                        style={{ padding: 10 }}>

                        <Text style={{ color: 'navy', fontWeight: 'bold' }}>{item.brand_name}</Text>
                      </TouchableOpacity>
                    )}
                  />
                </View>
              )}
            </View>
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
                    color={"black"}
                    value={itemSearchText}
                    onChangeText={(text) => handleSearch('item', text)}
                    style={styles.searchInput}
                  />
                  <FlatList
                      data={filteredItems}
                      keyExtractor={(item) => item.product_id.toString()}
                      color={"black"}
                      renderItem={({ item }) => (
                        <TouchableOpacity style={styles.dropdownItem} onPress={() => selectItem(item)}>
                          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                            <Text style={{ color: 'black', fontWeight: 'bold',width:150 }}>{item.product_name}</Text>
                            {item.quantity > 1 ? (
                              <Text style={{ color: 'navy', fontWeight: 'bold' }}>Qty ({item.quantity})</Text>
                            ) : (
                              <Text style={{ color: 'red',fontWeight:'bold' }}>🐶 OUT OF STOCK 🐶</Text> // Optional: You can customize the "out of stock" style
                            )}
                          </View>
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
              style={styles1.inputField}
              keyboardType="numeric"
            />

            {/* Sale Price */}
            <TextInput
              label="Sale Price"
              mode="outlined"
              value={salePrice}
              onChangeText={setSalePrice}
              style={styles1.inputField}
              keyboardType="numeric"
            />

            <TextInput
              label="Purchase Price"
              mode="outlined"
              value={Purchaseprice}
              onChangeText={setPurchaseprice}
              style={styles1.inputField}
              keyboardType="numeric"
            />

            {/* Quantity */}
            <TextInput
              label="Quantity"
              mode="outlined"
              value={String(quantity)}
              onChangeText={(text) => setQuantity(parseInt(text) || 0)}
              style={styles1.inputField}
              keyboardType="numeric"
            />

            {/* Discount */}
            <TextInput
              label="Discount %"
              mode="outlined"
              value={String(discount)}
              onChangeText={(text) => setDiscount(parseInt(text) || 0)}
              style={styles1.inputField}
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

            <View style={styles1.priceContainer}>
              <Text variant="bodyLarge">Total Price:</Text>
              <Text variant="bodyLarge" style={styles1.priceText}>
                {totalPrice}
              </Text>
            </View>
            <HideModal1 visible={visible_b} back={ondismis_b} />

            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginHorizontal: 10 }}>
              <TouchableOpacity style={styles1.addButton} onPress={handleAddMore}>
                <Text style={styles1.addButtonText}>Add More</Text>
              </TouchableOpacity>
              <Icon name='calculator-variant' size={40} color='navy' onPress={() => setVisible_b(true)} style={{ alignSelf: "center", alignItems: "center", marginTop: 15 }}></Icon>
              <TouchableOpacity style={styles1.addButton} onPress={handleDone} >
                <Text style={styles1.addButtonText}>Done</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </View>
    </PaperProvider>
  );
};
const styles1 = StyleSheet.create({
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
    fontSize: 10,
    fontWeight: 'bold'
  },
  dropdownItem: {
    fontSize: 10,
    fontWeight: 'bold',
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'gray',
  },
  dropdownText: {
    fontSize: 18,
    color: 'black',
  },
  absoluteDropdownContainer: {
    position: 'absolute',
    top: 60, // Adjust based on the height of your `TextInput`
    left: 0,
    right: 0,
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: 'gray',
    zIndex: 10, // Ensures the dropdown appears above other components
    borderRadius: 5,
    padding: 5,
  },
});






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
  const [Purchaseprice, setPurchaseprice] = useState('');
  const [visible_b, setVisible_b] = useState(false);
  const ondismis_b = () => { setVisible_b(false) };
  const [customername, setCustomername] = useState(null);
  const [customeraddress, setCustomeraddress] = useState(null);
  const [selectedProductId, setSelectedProductId] = useState(null)
  const API_URL = 'https://server.ramakumaritrades.co.in/mob/products/get-all-products';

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
      navigation.navigate("Nointernet");
    } finally {
      setIsLoading(false);
    }
  };


  const addOrUpdateCart = async (navigateToCart = false) => {
    if (!employeeId || !customerId || !selectedItem || !Unit || !salePrice || quantity <= 0) {
      Alert.alert('Error', 'Please fill all fields before adding to the cart.');
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch('https://server.ramakumaritrades.co.in/mob/cart/create-cart', {
        method: 'POST',
        body: JSON.stringify({
          employee_id: employeeId,
          customer_id: customerId,
          customer_name: customername,
          customer_address: customeraddress,
          product_name: selectedItem,
          product_id: selectedProductId,
          units: Unit,
          discount: discount,
          sale_price: salePrice,
          purchase_price: Purchaseprice,
          quantity: quantity,
          total_price: totalPrice,
          description: description,
        }),
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      });

      const contentType = response.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        const data = await response.json();
        if (data.success) {
          Alert.alert('Success ✅');

          // Clear input fields after success
          setSelectedItem('');
          setSelectedProductId('')
          setUnit('');
          setQuantity(1);
          setSalePrice('');
          setPurchaseprice('');
          setDiscount(0);
          setDescription('');
          setItemSearchText('');
          setUnitSearchText('');

          if (navigateToCart) {
            navigation.navigate('Cart');
          }
        } else {
          Alert.alert('Error', `Server error: ${data.message}`);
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
    if (item.quantity <= 0) {
      Alert.alert('Out of Stock', `${item.product_name} is currently out of stock.`);
      return; // Prevent selection if out of stock
    }
    setSelectedItem(item.product_name);
    setSelectedProductId(item.product_id);
    setSalePrice(item.sale_price);
    setPurchaseprice(item.purchase_price)
    setUnit(item.units);
    // Set sale price based on the selected item
    setItemDropdownVisible(false);
    setItemSearchText('');
  };


  // Fetch Employee and Customer Data
  useEffect(() => {
    const fetchData = async () => {
      try {
        const userID = await AsyncStorage.getItem('EMPLOYEE_ID');
        const cId = await AsyncStorage.getItem('customerId');
        const cn = await AsyncStorage.getItem('customername');
        const ca = await AsyncStorage.getItem('customeraddress');
        setCustomername(cn);
        setCustomeraddress(ca)
        setEmployeeId(userID);
        setCustomerId(cId);
        await fetchCategories();
      } catch (error) {
        console.error('Error fetching user data:', error);
      }
    };

    fetchData();
  }, []);

  const handleAddMore = () => {
    addOrUpdateCart(false); // Do not navigate
  };

  // Handler for "Done" button
  const handleDone = () => {
    addOrUpdateCart(true); // Navigate to the cart screen
  };
  // Recalculate Total Price
  useEffect(() => {
    const total = quantity * salePrice;
    const totalWithDiscount = total - (total * discount) / 100;
    setTotalPrice(totalWithDiscount);
  }, [quantity, discount, salePrice]);

  const creatorder = async () => {
    addOrUpdateCart()
  }
  return (
    <PaperProvider theme={theme}>
      <View style={{ flex: 1, backgroundColor: 'white' }}>

        <ScrollView>
          <View style={{ margin: 15, gap: 7 }}>
            {/* Item Name */}
            <View style={{ position: 'relative', marginBottom: 5 }}>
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
                    color={"black"}
                    value={itemSearchText}
                    onChangeText={(text) => handleSearch('item', text)}
                    style={styles.searchInput}
                  />
                  <FlatList
                    data={filteredItems}
                    keyExtractor={(item) => item.product_id.toString()}
                    color={"black"}
                    renderItem={({ item }) => (
                      <TouchableOpacity style={styles.dropdownItem} onPress={() => selectItem(item)}>
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                          <Text style={{ color: 'black', fontWeight: 'bold', width: 150 }}>{item.product_name}</Text>
                          {item.quantity > 1 ? (
                            <Text style={{ color: 'navy', fontWeight: 'bold' }}>Qty ({item.quantity})</Text>
                          ) : (
                            <Text style={{ color: 'red', fontWeight: 'bold' }}>🐶 OUT OF STOCK 🐶</Text> // Optional: You can customize the "out of stock" style
                          )}
                        </View>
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
              color={"black"}
              onChangeText={setUnit}
              style={styles.inputField}
              keyboardType="numeric"
            />

            <TextInput
              label="Purchase Price"
              mode="outlined"
              value={Purchaseprice}
              color={"black"}
              onChangeText={setPurchaseprice}
              style={styles.inputField}
              keyboardType="numeric"
            />
            {/* Sale Price */}
            <TextInput
              label="Sale Price"
              mode="outlined"
              color={"black"}
              value={salePrice}
              onChangeText={setSalePrice}
              style={styles.inputField}
              keyboardType="numeric"
            />

            {/* Quantity */}
            <TextInput
              label="Quantity"
              mode="outlined"
              color={"black"}
              value={String(quantity)}
              onChangeText={(text) => setQuantity(parseInt(text) || 0)}
              style={styles.inputField}
              keyboardType="numeric"
            />

            {/* Discount */}
            <TextInput
              label="Discount %"
              mode="outlined"
              color={"black"}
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
              color={"black"}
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
            <HideModal1 visible={visible_b} back={ondismis_b} />
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginHorizontal: 10 }}>
              <TouchableOpacity style={styles.addButton} onPress={handleAddMore}>
                <Text style={styles.addButtonText}>Add More</Text>
              </TouchableOpacity>
              <Icon name='calculator-variant' size={40} color='navy' onPress={() => setVisible_b(true)} style={{ alignSelf: "center", alignItems: "center", marginTop: 15 }}></Icon>
              <TouchableOpacity style={styles.addButton} onPress={handleDone} >
                <Text style={styles.addButtonText}>Done</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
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
    fontSize: 10,
    fontWeight: 'bold'
  },
  dropdownItem: {
    fontSize: 10,
    fontWeight: 'bold',
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'gray',
  },
  dropdownText: {
    fontSize: 18,
    color: 'black',
  },
});






export default function Myorder({ navigation }) {
  return (
    <View style={{ flex: 1, backgroundColor: 'navy' }}>
      <View style={{ flexDirection: 'row', alignSelf: 'center', backgroundColor: 'navy', width: '100%', padding: 10, gap: 90, alignItems: 'center' }}>
        <Icon name="chevron-left" color={'white'} size={35} onPress={() => navigation.goBack()} />
        <Text style={{ fontWeight: 'bold', fontSize: 18, color: 'white' }}>Products</Text>
      </View>

      <View style={{ marginTop: 10, flex: 1, }}>
        <Tab.Navigator
          screenOptions={{
            tabBarLabelStyle: { fontSize: 14, fontWeight: 'bold' },
            tabBarIndicatorStyle: { backgroundColor: 'navy' },
            tabBarScrollEnabled: true,
            tabBarItemStyle: { width: 200 },
          }}
        >
          <Tab.Screen name="Brands" component={Products} />
          <Tab.Screen name="AllProducts" component={AllProducts} />
        </Tab.Navigator>
      </View>
    </View>
  )
}