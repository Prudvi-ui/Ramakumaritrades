import { View, Text, Image, TouchableOpacity, FlatList, ScrollView, StyleSheet, ImageBackground, Alert } from 'react-native';
import React, { useState, useEffect } from 'react';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { Card, TextInput , Provider as PaperProvider,Button, Modal, Portal, Provider, useTheme  } from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage'; // Ensure AsyncStorage is imported
import LottieView from 'lottie-react-native';
import { useFocusEffect } from '@react-navigation/native';
export function HideModal1({ visible, back ,navigation}) {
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
                <Icon name='close' size={30} color='white' style={{  alignSelf:'flex-end' }} onPress={back}/>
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
                        {renderButton1 ('⌫')}                         
            
                        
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
    width:"100%",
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
 export function HideModal({ visible, back, selectedItem, updateCart, deleteItem }) {
    const [localItem, setLocalItem] = useState(selectedItem || {});
    const [isLoading, setIsLoading] = useState(false);
    const [employeeId, setEmployeeId] = useState(" "); // State to store employee ID
    const [customerId, setCustomerId] = useState(" "); // State to store employee ID
    const [brandId, setBrandId] = useState(null); // State to store employee ID
    const [customerName, setCustomerName] = useState(" "); // State to store employee ID
    const [visible_b, setVisible_b] = useState(false);
    const ondismis_b = () => { setVisible_b(false) };
    const [customeraddress, setCustomeraddress] = useState(null);
    useEffect(() => {
        setLocalItem(selectedItem || {});
    }, [selectedItem]);

    const handleChange = (field, value) => {
        setLocalItem({ ...localItem, [field]: value });
    };

    const handleSave = async () => {
        await handleUpdateCart(localItem.cart_id, localItem.quantity, localItem.total_price);
        updateCart(localItem); // Call to immediately update the cart
        back(); // Close the modal
    };

    const handleUpdateCart = async (cartID, qty, totalprice) => {
        setIsLoading(true);
        try {
            const response = await fetch('https://server.ramakumaritrades.co.in/mob/cart/update-cart', {
                method: 'PUT',
                body: JSON.stringify({
                    cart_id: cartID,
                    quantity: qty,
                    total_price: totalprice,
                    // total_weight: totalweight,
                }),
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json',
                },
            });

            const data = await response.json();
            if (data.success) {
                console.log("Updated cart item:", data);
            } else {
                alert("Failed to update cart item.");
            }
        } catch (error) {
            navigation.navigate("Network");
        } finally {
            setIsLoading(false);
        }
    };

    const handleDelete = async () => {
        setIsLoading(true);
        try {
            const response = await fetch('https://server.ramakumaritrades.co.in/mob/cart/delete-cart-cart-id', {
                method: 'DELETE',
                body: JSON.stringify({
                    cart_id: localItem.cart_id, employee_id: employeeId
                }),
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json',
                },
            });

            const data = await response.json();
            if (data.success) {
                deleteItem(localItem.cart_id); // Remove item from cart immediately
                back();
            } else {
                alert("Failed to delete cart item.");
            }
        } catch (error) {
            navigation.navigate("Network");
        } finally {
            setIsLoading(false);
        }
    };


    useEffect(() => {
        const getUserID = async () => {
            const userID = await AsyncStorage.getItem("EMPLOYEE_ID");
            console.log("userId======<1>", userID);
            console.log("cutomerId======<1>", cId);
            console.log("cutomername======<1>", cnm);

            const cId = await AsyncStorage.getItem("customerId");
            const BID = await AsyncStorage.getItem("brandId");
            const cnm = await AsyncStorage.getItem("customername");

            setCustomerName(cnm);
            setEmployeeId(userID);
            setCustomerId(cId);

            if (BID) {
                console.log("brandId======>>", BID);
                setBrandId(BID);
            } else {
                console.log("brandId is not set in AsyncStorage.");
                setBrandId(null);
            }



        };

        getUserID();
    }, []);



    return (
        <Portal>
            <Modal visible={visible} onDismiss={back}>
                <View style={{ width: '90%', alignSelf: 'center', height: "50%" }}>
                    <Card style={{ backgroundColor: 'white', padding: 15, margin: 7 }}>
                        {localItem.product_image && (
                            <View>
                                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' ,marginHorizontal:30}}>
                                    <Image source={{ uri: "https://server.ramakumaritrades.co.in/storage/userdp" + localItem.product_image }}
                                        resizeMode='contain' style={{ width: 80, height: 80, borderRadius: 10 }} />
                                    <View>
                                        <Text style={{ color: 'black', fontWeight:'bold' }}>{localItem.product_name}</Text>
                                        <Text style={{ color: 'black',fontWeight:'bold' }}>Weight: {localItem.total_weight}</Text>
                                    </View>
                                    <Icon name='calculator-variant' size={27} color='navy' onPress={() => setVisible_b(true)}></Icon>

                                </View>
                                <HideModal1 visible={visible_b} back={ondismis_b} />
                                <Text style={{color:'black',fontWeight:'bold'}}>Quantity :</Text>
                                <TextInput
                                    mode="outlined"
                                    cursorColor='black'
                                    placeholder="Quantity "
                                    outlineStyle={{ borderColor: 'gray', borderRadius: 10, }}
                                    value={String(localItem.quantity)}
                                    onChangeText={(text) => handleChange('quantity', text)}
                                    style={{ marginVertical: 10, }}
                                />
                                
                                {/* <TextInput
                                    mode="flat"
                                    label="Total Weight"
                                    cursorColor='black'
                                    value={String(localItem.total_weight)}
                                    onChangeText={(text) => handleChange('total_weight', text)}
                                    style={{ marginVertical: 10 }}
                                /> */}

                                <Text style={{color:'black',fontWeight:'bold'}}>Total Price :</Text>
                                <TextInput
                                    mode="outlined"
                                    placeholder="Total Price"
                                    cursorColor='black'
                                    outlineStyle={{ borderColor: 'gray', borderRadius: 10, }}
                                    value={String(localItem.total_price)}
                                    onChangeText={(text) => handleChange('total_price', text)}
                                    style={{ marginVertical: 10 }}
                                />
                            </View>
                        )}
                        <View style={{ flexDirection: 'row', justifyContent: 'flex-end', marginTop: 20, gap: 20 }}>
                            <TouchableOpacity style={{ backgroundColor: 'red', borderRadius: 5, padding: 5 }} onPress={handleDelete}>
                                <Text style={{ color: 'white', fontWeight: 'bold' }}>Delete</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={{ backgroundColor: 'navy', borderRadius: 5, padding: 5 }} onPress={handleSave}>
                                <Text style={{ color: 'white', fontWeight: 'bold' }}>Save</Text>
                            </TouchableOpacity>
                        </View>
                    </Card>
                </View>
            </Modal>
        </Portal>
    );
}



export default function CustomerOrders({ navigation }) {
    const { colors } = useTheme();
    const [visible_A, setVisible_A] = useState(false);
    const [cartItems, setCartItems] = useState([]);
    const [employeeId, setEmployeeId] = useState(" "); // State to store employee ID
    const [customerId, setCustomerId] = useState(" "); // State to store employee ID
    const [brandId, setBrandId] = useState(null); // State to store employee ID
    const [isLoading, setIsLoading] = useState(false);
    const [customerName, setCustomerName] = useState(" "); // State to store employee ID
    const [Description,setDescription]=useState(" ")
    const [employeename,setEmployee]=useState("")

    const theme = {
        colors: {
          primary: 'blue',
          text: 'gray',
          placeholder: 'gray',
          background: 'white',
        },
      };



    const API_URL = 'https://server.ramakumaritrades.co.in/mob/cart/get-all-cart';

    // Fetching customers
    
    const fetchCustomers = async (cId) => {
        setIsLoading(true);
        try {
          const response = await fetch(API_URL, {
            method: 'GET',
            headers: {
              'Accept': 'application/json',
              'Content-Type': 'application/json',
            },
          });
      
          if (response.ok) {
            const data = await response.json();
            console.log("Fetched customers data:", data);
            if (data.success && data.data.length > 0) {
              const filteredCustomers = data.data.filter((item) => item.customer_id === cId);
              console.log("Filtered customers:", filteredCustomers);
              setCartItems(filteredCustomers);
            } else {
              setCartItems([]); // Clear cart if no items found
              Alert.alert('No cart items found for this customer.');
            }
          } else {
            Alert.alert("Error", "Failed to fetch cart items.");
          }
        } catch (error) {
            navigation.navigate("Nointernet");
        } finally {
          setIsLoading(false);
        }
      };
      
const addorder = async (item) => {
    // Map through cart items to create orderItems
    const orderItems = cartItems.map((item) => {
        const itemTotal = (item.sale_price || 0) * (item.quantity || 0) - (item.discount || 0);
        return {
            product_id: item.product_id,
            product_name: item.product_name,
            units: item.units,
            sale_price: item.sale_price,
            quantity: item.quantity,
            discount: item.discount,
            total_price: itemTotal, // Corrected total calculation
        };
    });

    // Ensure customer_address is taken from the correct place
    const customerAddress = cartItems.length > 0 ? cartItems[0].customer_address : null;

    console.log("address==>", customerAddress);

    if (!customerAddress) {
        console.error("No customer address found!");
        return;
    }

    try {
        const response = await fetch('https://server.ramakumaritrades.co.in/mob/orders/create-order', {
            method: 'POST',
            body: JSON.stringify({
                employee_id: employeeId,
                customer_id: customerId,
                customer_name: customerName,
                customer_address: customerAddress,
                employee_name: employeename,
                total_price: totalAmount,
                description: Description,
                product_details: orderItems, // No need for extra JSON.stringify
                mode_of_payment: "offline"
            }),
            headers: {
                Accept: 'application/json',
                'Content-Type': 'application/json',
            },
        });

        const data = await response.json();
        console.log("orderdata==>", data);

        if (data.success) {
            deleteCartItem();
            await AsyncStorage.setItem("orders", JSON.stringify(data.data));
            console.log("Saved orders:", data.data);
            await updateQuantityStatus();
        }
    } catch (error) {
        console.error('Error adding order:', error.message);
    }
};

const updateQuantityStatus = async () => {
    try {
        // Retrieve order data from AsyncStorage
        const orderDataRaw = await AsyncStorage.getItem("orders"); // Await here
        const orderData = JSON.parse(orderDataRaw);

        if (!orderData || !orderData.order_id || !orderData.product_details) {
            console.error("Invalid order data for updating quantity.");
            return;
        }

        // Parse product_details if it's a string
        const productDetails = Array.isArray(orderData.product_details)
            ? orderData.product_details
            : JSON.parse(orderData.product_details);

        if (!Array.isArray(productDetails)) {
            console.error("Product details should be an array.");
            return;
        }

        const formattedProductDetails = productDetails.map((item) => ({
            product_id: item.product_id,
            quantity: item.quantity.toString(), // Ensure quantity is a string
        }));

        const requestBody = {
            order_id: orderData.order_id,
            product_details: formattedProductDetails,
        };

        // Use fetch instead of axios
        const response = await fetch(
            "https://server.ramakumaritrades.co.in/web/order/quantity",
            {
                method: "POST",
                body: JSON.stringify(requestBody),
                headers: {
                    Accept: "application/json",
                    "Content-Type": "application/json",
                },
            }
        );

        if (response.ok) {
            const data = await response.json();
            console.log("Quantity status updated successfully:", data);
        } else {
            console.error(`Failed to update quantity. Status: ${response.status}`);
        }
    } catch (error) {
        console.error("Error updating quantity status:", error.message);
    }
};



    const deleteCartItem = async () => {
        setIsLoading(true);
        try {
            const response = await fetch('https://server.ramakumaritrades.co.in/mob/cart/delete-cart-user-id', {
                method: 'DELETE',
                body: JSON.stringify({
                    customer_id: customerId,
                }),
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json',
                },
            });

            const data = await response.json();
            if (data.success) {
                // handleRefund();
                // Handle success if needed
                navigation.navigate("Success")
            }
        } catch (error) {
            console.error('Error removing from cart:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const deleteCartById = async (cartId) => {
        console.log("Deleting cart with ID:", cartId); // Log the cartId
        setIsLoading(true);
        try {
            const response = await fetch('https://server.ramakumaritrades.co.in/mob/cart/delete-cart-cart-id', {
                method: 'DELETE',
                body: JSON.stringify({
                    cart_id: cartId,
                }),
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json',
                },
            });
    
            const data = await response.json();
            console.log("Response Data:", data); // Log the response
    
            if (response.ok && data.success) {
                setCartItems((prevItems) => prevItems.filter((item) => item.cart_id !== cartId));
                Alert.alert('Success', 'Cart item deleted successfully');
            } else {
                Alert.alert('Error', 'Failed to delete cart item');
            }
        } catch (error) {
            console.error('Error deleting cart item:', error);
            Alert.alert('Error', 'Error occurred while deleting cart item');
        } finally {
            setIsLoading(false);
        }
    };
    
    
    
    // This is for handling deletion when clicking the "Delete" button for an item
    
    


    const [selectedItem, setSelectedItem] = useState(null);

    const onDismiss_A = () => {
        setVisible_A(false);
        setSelectedItem(null);
    };

    const updateCart = (updatedItem) => {
        setCartItems(prevCartItems =>
            prevCartItems.map(item => item.cart_id === updatedItem.cart_id ? updatedItem : item)
        );
    };
    const deleteItem = (id) => {
        setCartItems((prevItems) => prevItems.filter((item) => item.cart_id !== id));
    };

   
    const totalAmount = cartItems.reduce((total, item) => total + parseFloat(item.total_price || 0), 0);
    const cartCount = cartItems.length;


    const CartItem = ({ item, navigation, deleteCartById }) => {
        const edit = async () => {
            try {
                console.log("Editing item===>", item);
    
                // Navigate to the Editcart screen
                navigation.navigate("Editcart");
    
                // Store the item's properties in AsyncStorage
                await AsyncStorage.setItem("productname", item.product_name || "");
                await AsyncStorage.setItem("saleprice", String(item.sale_price || ""));
                await AsyncStorage.setItem("totalprice", String(item.total_price || ""));
                await AsyncStorage.setItem("purchaseprice", String(item.purchase_price|| ""));
                await AsyncStorage.setItem("quantity", String(item.quantity || ""));
                await AsyncStorage.setItem("units", item.units || "");
                await AsyncStorage.setItem("Discount", String(item.discount || ""));
                await AsyncStorage.setItem("cartid", String(item.cart_id || ""));
    
                console.log("Data successfully saved to AsyncStorage.");
            } catch (error) {
                console.error("Error saving data to AsyncStorage:", error);
            }
        };
    
        return (
            <Card style={{ backgroundColor: '#d0eff5', padding: 15, margin: 7, overflow: 'hidden' }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                    <View style={{ flexDirection: 'row', flex: 1, alignItems: 'center', gap: 25 }}>
                        {/* Uncomment this line if the image source is val id */}
                        {/* <Image source={{ uri: https://ramakumaritrades.co.in/storage/userdp/${item.product_image} }} style={{ width: 90, height: 90, borderRadius: 10 }} /> */}
                        <View style={{ gap: 3 }}>
                            <Text style={{ color: 'black', fontWeight: '400', fontSize: 15 }}>Item Name: {item.product_name}</Text>
                            <Text style={{ color: 'black', fontWeight: '400' }}>Quantity: {item.quantity}</Text>
                            <Text style={{ color: 'black', fontWeight: '400' }}>Discount: {item.discount + "%"}</Text>
                            <Text style={{ color: 'black', fontWeight: '400' }}>Total Price: ₹{item.total_price}</Text>
                            <Text style={{ color: 'black', fontWeight: '400' }}>Unit: {item.units}</Text>
                        </View>
                    </View>
                </View>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                    <TouchableOpacity
                        style={{
                            backgroundColor: 'red',
                            borderRadius: 5,
                            padding: 5,
                            alignSelf: 'flex-end',
                            marginTop: 7,
                        }}
                        onPress={() => deleteCartById(item.cart_id)}
                    >
                        <Text style={{ color: 'white', paddingHorizontal: 10, textAlign: 'center', fontWeight: 'bold' }}>
                            Delete
                        </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={{ backgroundColor: 'navy', borderRadius: 5, padding: 5, marginTop: 7 }}
                        onPress={edit}
                    >
                        <Text style={{ color: 'white', paddingHorizontal: 10, textAlign: 'center', fontWeight: 'bold' }}>
                            Edit
                        </Text>
                    </TouchableOpacity>
                </View>
            </Card>
        );
    };
    
    useFocusEffect(
        React.useCallback(() => {
            const fetchData = async () => {
                const cId = await AsyncStorage.getItem("customerId");
                const cnm = await AsyncStorage.getItem("customername");
                const userID = await AsyncStorage.getItem("EMPLOYEE_ID");
                const emn=await AsyncStorage.getItem("EMPLOYEE_NAME")
                setEmployee(emn)
                setCustomerName(cnm);
                setCustomerId(cId);
                setEmployeeId(userID);

                if (cId) {
                    await fetchCustomers(cId);
                }
            };

            fetchData();
        }, [])
    );
    return (
        cartItems.length > 0 ? (
            <PaperProvider theme={theme}>
            <View style={{ flex: 1 }}>

                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginHorizontal: 20, marginVertical: 15 ,marginBottom:5}}>
                    {/* <Text style={{ color: 'black', fontWeight: 'bold', fontSize: 17 }}>Shop Name</Text> */}
                    <Text style={{ color: 'black', fontWeight: 'bold', fontSize: 17 }}>Count:{cartCount}</Text>
                    <Text style={{ color: 'black', fontWeight: 'bold', fontSize: 17 }}>Total Price: ₹{totalAmount}</Text>
                </View>

                <ScrollView style={{ flex: 1, marginBottom: 80 }}>
                    <View style={{ width: '95%', alignSelf: 'center' }}>
                                        <FlatList
                        data={cartItems}
                        renderItem={({ item }) => (
                            <CartItem item={item} navigation={navigation} deleteCartById={deleteCartById} />
                        )}
                        keyExtractor={(item) => String(item.cart_id)}
/>
                       <TextInput
                        label="Description (Optional)"
                        mode="outlined"
                        multiline
                        numberOfLines={4}
                        placeholder="Add a description for this product"
                        style={{ backgroundColor: 'white',marginTop:5 }}
                        outlineStyle={{ borderColor: 'gray', borderRadius: 10 }}
                        value={Description}
                        onChangeText={setDescription}
                    />
                    </View>
                    {/* <HideModal visible={visible_A} back={onDismiss_A} selectedItem={selectedItem} updateCart={updateCart} deleteItem={deleteItem}  /> */}
                </ScrollView>

                <View style={{ position: 'absolute', bottom: 20, alignSelf: 'center', width: '90%' }}>
                    <TouchableOpacity style={{ backgroundColor: 'navy', borderRadius: 15, paddingHorizontal: 30, paddingVertical: 10 }} onPress={addorder}>
                        <Text style={{ color: 'white', textAlign: 'center', fontSize: 16, fontWeight: 'bold' }}>Proceed and Confirm</Text>
                    </TouchableOpacity>
                </View>
            </View>
            </PaperProvider>
        ) : (
            <View style={{ alignItems: 'center', justifyContent: 'center', flex: 1 }}>
                <LottieView
                    source={require('../emptycart.json')} // Path to your Lottie animation JSON file
                    autoPlay
                    loop
                    style={{ width: 280, height: 280, }}
                />
                <TouchableOpacity onPress={() => navigation.navigate("Main")}>
                    <Text style={{ color: 'green', textAlign: 'center', fontSize: 16, fontWeight: 'bold' }}>The Cart Is Empty Click To Shop Now</Text>
                </TouchableOpacity>

                {/* <View style={{ alignItems: "center" }}>
                    <Button
                        textColor={"white"}
                        buttonColor={"green"}
                        labelStyle={{ fontSize: 18 }}
                        style={{ width: '50%', height: 50, borderColor: 'white', justifyContent: "center", alignSelf: 'center', marginTop: 10 }}
                        loading={isLoading}
                        disabled={isLoading}
                        onPress={() => navigation.navigate("Main")}
                    >
                        Add Now
                    </Button>
                </View> */}
            </View>
        )
    );
}