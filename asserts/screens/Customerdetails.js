import { View, Text, Image, TouchableOpacity, FlatList, ScrollView } from 'react-native';
import React, { useState, useEffect } from 'react';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { Card, TextInput, Button, PaperProvider, Modal, Portal, Provider } from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage'; // Ensure AsyncStorage is imported


export function HideModal({ visible, back }) {

    const ordersdetails = [
        { id: 1, name: 'aashirvaad idli', image: require('../Image/idly.jpg'), price: '₹1,564', qty: 2, currentprice: '₹ 1,464' },

    ];
    const ordersdetailsItem = ({ item }) => {
        return (

            <Card style={{ backgroundColor: 'white', padding: 15, margin: 7, overflow: 'hidden' }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                    <View style={{ flexDirection: 'row', flex: 1, alignItems: 'center', gap: 20 }}>
                        <Image source={item.image} resizeMode='contain' style={{ width: 80, height: 80, borderRadius: 10 }} />
                        <View>
                            <Text style={{ color: 'black', fontWeight: '400', }}>{item.name}</Text>
                            <Text style={{ color: 'black', fontWeight: '400', }}>Quantity: {item.qty}</Text>
                            <Text style={{ color: 'black', fontWeight: '400', }}>Total Price: {item.price}</Text>
                            <Text style={{ color: 'black', fontWeight: '400', }}> Current Price of Product{item.currentprice}</Text>
                        </View>

                    </View>


                </View>
                <TouchableOpacity style={{ backgroundColor: 'navy', borderRadius: 5, padding: 5, alignSelf: 'flex-end' }} onPress={back}>
                    <Text style={{ color: 'white', paddingHorizontal: 10, textAlign: 'center', fontWeight: 'bold' }} >Close</Text>
                </TouchableOpacity>

            </Card>
        )
    }

    return (

        <Portal>
            <Modal visible={visible} onDismiss={back}>
                <FlatList
                    data={ordersdetails}
                    renderItem={ordersdetailsItem}
                />
            </Modal>
        </Portal>
    )
}





export default function CustomerDetails({ navigation }) {
    const [visible_A, setVisible_A] = useState(false);
    const onDismiss_A = () => setVisible_A(false);
    const [employeeId, setEmployeeId] = useState(null);
    const [customers, setCustomers] = useState([]);
    const [customerId, setCustomerId] = useState(null);
    const [customerName, setCustomerName] = useState(null);
    const [loading, setLoading] = useState(true);
    const [brandId, setBrandId] = useState(null); // State to store employee ID
    const [orders, setOrders] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');


    const API_URL = 'https://10.0.2.2:3001/mob/customer/get-all-customer';

    // Fetching customers with filtering based on employeeId and customerId
    const fetchCustomers = async (userID, cId) => {
        setLoading(true);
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
                    const filteredCustomers = data.data.filter((item) => item.employee_id === userID && item.customer_id === cId);
                    console.log("Filtered customers:", filteredCustomers);

                    setCustomers(filteredCustomers);
                } else {
                    Alert.alert('Failed to fetch customer data');
                }
            } else {
                const errorText = await response.text();
                console.error('Error fetching customer data:', errorText);
                Alert.alert("Error", "Invalid server response. Please check your connection or try again later.");
            }
        } catch (error) {
            console.error('Error fetching customer data:', error.message || error);
            Alert.alert("Error", "Error fetching data. Please check your connection or try again later.");
        } finally {
            setLoading(false);
        }
    };


    const handleGetStarted = async (cId) => {
        setLoading(true);
        try {
            const response = await fetch('https://10.0.2.2:3001/mob/orders/get-all-order', {
                method: 'GET',
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json',
                },
            });

            const text = await response.text();
            console.log("Raw Response Text:", text);

            try {
                const data = JSON.parse(text);
                console.log("Parsed Response Data:", data);

                if (data.success) {
                    const filteredCustomers = data.data
                        .filter((item) => item.customer_id === cId)
                        .map((item) => ({
                            ...item,
                            cartDetails: JSON.parse(item.cart_details) // Parse cart_details into JSON
                        }));

                    setOrders(filteredCustomers);
                } else {
                    Alert.alert("Error", "Please recheck your orders");
                }
            } catch (jsonError) {
                console.error('Error parsing JSON response:', jsonError);
                Alert.alert("Error", "Invalid server response");
            }
        } catch (error) {
            console.error('Error fetching orders data:', error);
        } finally {
            setLoading(false);
        }
    };

    const orderItem = ({ item }) => {
        return (
            <ScrollView>
                <Card style={{ backgroundColor: '#d0eff5', padding: 15, margin: 7, overflow: 'hidden' }}>
                    <Text style={{ fontWeight: 'bold', fontSize: 18, marginBottom: 10 }}>Order ID: {item.order_id}</Text>
                    <Text style={{ fontWeight: 'bold', fontSize: 18, marginBottom: 10 }}>Date: {item.createdAt}</Text>
                    <FlatList
                        data={item.cartDetails} // Use cartDetails array for each order item
                        renderItem={({ item: cartItem }) => (
                            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginVertical: 5 }}>
                                <View style={{ flexDirection: 'row', flex: 1, alignItems: 'center', gap: 20 }}>
                                    <View style={{ flexDirection: 'row', flex: 1, alignItems: 'center', gap: 20 }}>
                                        <Image source={{ uri: `https://10.0.2.2:3001/storage/userdp/${cartItem.product_image}` }} resizeMode='contain' style={{ width: 80, height: 80, borderRadius: 10 }} />
                                        <View>
                                            <Text>{cartItem.product_name}</Text>
                                            <Text>Quantity: {cartItem.product_quantity}</Text>
                                            <Text>Total Price:₹ {item.total_price}</Text>
                                        </View>
                                    </View>
                                </View>
                            </View>
                        )}
                        keyExtractor={(cartItem, index) => index.toString()}
                    />
                </Card>
            </ScrollView>
        );
    };

    useEffect(() => {
        const getUserID = async () => {
            const userID = await AsyncStorage.getItem("EMPLOYEE_ID");
            const cId = await AsyncStorage.getItem('customerId');
            const cnm = await AsyncStorage.getItem('customername')
            setCustomerName(cnm);
            setCustomerId(cId);
            setEmployeeId(userID);
            console.log("employee_id====>>", userID);
            console.log("customer_id====>>", cId);
            console.log("brandId====>>", brandId);
            const bid = await AsyncStorage.getItem('brandid');
            if (bid) {
                setBrandId(bid);
                console.log("Brand ID fetched from AsyncStorage:", bid);
            } else {
                console.log("Brand ID is not available in AsyncStorage.");
            }

            console.log("employee_id====<<>>", userID);
            console.log("customer_id====<<>>", customerId);
            await fetchCustomers(userID, cId);
            handleGetStarted(cId)
        };
        getUserID();
    }, []);

    const filteredOrders = orders.filter((order) => {
        const query = searchQuery.toLowerCase();
        return order.order_id.toString().includes(query) || order.createdAt.toLowerCase().includes(query);
    });

    return (
        <View style={{ backgroundColor: 'white', flex: 1 }}>
            <View style={{ padding: 10, flex: 1 }}>
                {customers.length > 0 && (
                    <>
                        <Text style={{ color: 'black', fontWeight: 'bold', fontSize: 20, marginTop: 20 }}>{customers[0].shop_name}</Text>
                        <Text style={{ color: 'navy', fontWeight: 'bold', fontSize: 17, marginTop: 20 }}>Place</Text>
                        <Text style={{ color: 'black', marginTop: 5 }}>
                            {customers[0].address}
                        </Text>
                    </>
                )}
                <Text style={{ color: 'black', fontWeight: 'bold', fontSize: 20, marginTop: 20 }}>Order History</Text>
                <View style={{ alignItems: 'center' }}>
                <TextInput
                    mode="outlined"
                    textAlign="left"
                    cursorColor="black"
                    contentStyle={{ borderRadius: 20 }}
                    placeholder="Search your History by Order Id (or) Date"
                    outlineStyle={{ borderRadius: 20 ,borderWidth:2,borderColor:'black'}}
                    style={{
                        fontSize: 15,
                        width: '95%',
                        margin: 20,
                        height: 40,
                    }}
                    left={<TextInput.Icon icon="magnify" />}
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                   
                />
            </View>
                <ScrollView style={{ flex: 1 }}>
                    <View style={{ width: '95%', alignSelf: 'center', marginBottom: 50 }}>
                        <FlatList
                            data={filteredOrders}
                            renderItem={orderItem}
                            keyExtractor={(item) => item.order_id.toString()}
                        />
                        {/* Assuming HideModal is imported */}
                        <HideModal visible={visible_A} back={onDismiss_A} />
                    </View>
                </ScrollView>
            </View>

            <TouchableOpacity
                style={{
                    backgroundColor: 'navy',
                    width: '95%',
                    borderRadius: 5,
                    alignSelf: 'center',
                    marginBottom: 20,
                    padding: 10,
                    position: 'absolute',
                    bottom: 0,
                }}
                onPress={async () => {
                    try {
                        // const brandId = brandId; // Ensure this is defined somewhere in your component
                        const CID = customerId
                        const CNM = customerName
                        const bid = brandId

                        // Log values before storing
                        
                        console.log("Customer ID===<1>", CID);
                        console.log("pressedcustomer_id====<<1>>", customerId);
                        console.log("pressedcustomername====<<1>>", customerName);
                        console.log("Brand ID:", brandId||bid);



                        // Check if customerId is valid
                        if (!CID) {
                            console.error("Customer ID is not available.");
                            navigation.navigate(''); // Navigate if customer ID is not valid
                            return;
                        }

                        // Store customer ID in AsyncStorage
                        await AsyncStorage.setItem("customerId", customerId);
                        await AsyncStorage.setItem("customername", customerName);
                        // await AsyncStorage.setItem("brandname", );
                        await AsyncStorage.setItem("brandId", brandId||bid);




                        // Check if brandId is not null or undefined before storing
                        // if (brandId !== null && brandId !== undefined) {
                        //     console.log("Brand ID stored:", brandId);
                        // } else {
                        //     console.error("Brand ID is null or undefined, not storing.");
                        // }

                        // Navigate to the Products screen after storing data
                        navigation.navigate('Products');
                    } catch (error) {
                        console.error("Failed to store customer data:", error);
                        navigation.navigate('AnotherScreen'); // Navigate on error
                    }
                }}

            >
                <Text style={{ color: 'white', textAlign: 'center', fontWeight: 'bold', paddingHorizontal: 7 }}>
                    Add Items +
                </Text>
            </TouchableOpacity>
        </View>
    );
}