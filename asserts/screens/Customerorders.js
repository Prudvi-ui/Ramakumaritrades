import { View, Text, Image, TouchableOpacity, ImageBackground, ScrollView, FlatList, PermissionsAndroid, Alert,StyleSheet} from 'react-native'
import React, { useState, useEffect } from 'react'
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { Card, TextInput, Button, PaperProvider, Modal, Portal, Provider } from 'react-native-paper';
import RNFS from 'react-native-fs';
import { check, request, PERMISSIONS, RESULTS } from 'react-native-permissions';
import AsyncStorage from '@react-native-async-storage/async-storage'; // Ensure AsyncStorage is imported


// HideModal Component
export function HideModal({ visible, back, cartDetails: initialCartDetails, orderId, updateOrder }) {
    const [cartDetails, setCartDetails] = useState([]);
    const [orderid, setOrderId] = useState("");

    // Update individual cart item fields and recalculate totals
    const updateCartDetails = (index, field, value) => {
        const updatedCartDetails = [...cartDetails];
        const item = updatedCartDetails[index];

        if (field === "product_quantity") {
            const quantity = Math.max(Number(value), 0);
            item.quantity = quantity;
            // Recalculate total_price based on new quantity, sale_price, and discount
            item.total_price = quantity * item.sale_price * (1 - (item.discount || 0) / 100);
        } else if (field === "discount") {
            const discount = Math.min(Math.max(Number(value), 0), 100);
            item.discount = discount;
            // Recalculate total_price based on new discount
            item.total_price = item.quantity * item.sale_price * (1 - discount / 100);
        } else if (field === "sale_price") {
            const price = Math.max(Number(value), 0);
            item.sale_price = price;
            // Recalculate total_price based on new sale_price
            item.total_price = item.quantity * price * (1 - (item.discount || 0) / 100);
        } else {
            item[field] = value; // Handle other fields directly
        }

        setCartDetails(updatedCartDetails); // Update state immediately
    };

    // Save updated cart details to the server
    const saveCartDetails = async () => {
        try {
            // Format the cart details with each item's product data
            const formattedCartDetails = cartDetails.map((item) => ({
                product_name: item.product_name,
                units: item.units,
                sale_price: item.sale_price,
                quantity: item.quantity,
                discount: item.discount || 0,
                total_price: item.total_price, // Total price for each item
            }));

            // Calculate the total price of the entire order
            const totalPrice = formattedCartDetails.reduce((sum, item) => sum + Number(item.total_price), 0);

            // Send the updated order details to the server
            const response = await fetch("https://server.ramakumaritrades.co.in/mob/orders/update-order", {
                method: "PUT",
                body: JSON.stringify({
                    order_id: orderid,
                    product_details: formattedCartDetails,
                    total_price: totalPrice,
                }),
                headers: {
                    Accept: "application/json",
                    "Content-Type": "application/json",
                },
            });

            const data = await response.json();

            if (data.success) {
                Alert.alert("Success", "Order details updated successfully.");
                updateOrder(orderid, formattedCartDetails, totalPrice); // Immediately update order in parent component
            } else {
                Alert.alert("Failed", "Failed to update cart details.");
            }
        } catch (error) {
            console.error("Error updating cart details:", error);
            Alert.alert("Error", "Failed to update cart details.");
        }
    };

    // Fetch the order ID and initialize the cart details when the modal is shown
    useEffect(() => {
        if (visible) {
            setCartDetails(initialCartDetails || []);
        }
    }, [visible, initialCartDetails]);

    useEffect(() => {
        (async () => {
            if (visible) {
                const oid = await AsyncStorage.getItem("orderid");
                setOrderId(oid || "");
            }
        })();
    }, [visible]);

    // Render individual cart items
    const renderCartItem = ({ item, index }) => (
        <View style={{ marginVertical: 10 }}>
            <Card style={{ width: "95%", alignSelf: "center", backgroundColor: "white", marginVertical: 5 }}>
                <View style={{ padding: 10 }}>
                    {/* Editable Product Name */}
                    <View style={{ marginVertical: 5 }}>
                        <Text style={{ fontWeight: "bold" }}>Product Name:</Text>
                        <TextInput
                            style={styles.textInput}
                            value={item.product_name}
                            cursorColor='black'
                            onChangeText={(value) => updateCartDetails(index, "product_name", value)}
                        />
                    </View>

                    {/* Editable Quantity */}
                    <View style={{ marginVertical: 5 }}>
                        <Text style={{ fontWeight: "bold" }}>Quantity:</Text>
                        <TextInput
                            style={styles.textInput}
                            keyboardType="numeric"
                            cursorColor='black'
                            value={String(item.quantity)}
                            onChangeText={(value) => updateCartDetails(index, "product_quantity", value)}
                        />
                    </View>

                    {/* Editable Price */}
                    <View style={{ marginVertical: 5 }}>
                        <Text style={{ fontWeight: "bold" }}>Price (₹):</Text>
                        <TextInput
                            style={styles.textInput}
                            keyboardType="numeric"
                            cursorColor='black'
                            value={String(item.sale_price)}
                            onChangeText={(value) => updateCartDetails(index, "sale_price", value)}
                        />
                    </View>

                    {/* Editable Discount */}
                    <View style={{ marginVertical: 5 }}>
                        <Text style={{ fontWeight: "bold" }}>Discount (%):</Text>
                        <TextInput
                            style={styles.textInput}
                            cursorColor='black'
                            keyboardType="numeric"
                            value={String(item.discount || 0)}
                            onChangeText={(value) => updateCartDetails(index, "discount", value)}
                        />
                    </View>

                    {/* Total Price (Read-Only) */}
                    <View style={{ marginVertical: 5 }}>
                        <Text style={{ fontWeight: "bold" }}>Total Price (₹):</Text>
                        <TextInput
                            style={styles.textInput}
                            keyboardType="numeric"
                            cursorColor='black'
                            value={String(item.total_price)}
                            editable={false}
                        />
                    </View>
                </View>
            </Card>
        </View>
    );

    return (
        <Portal>
            <Modal visible={visible} onDismiss={back}>
                <View style={{ padding: 10, backgroundColor: "white", height: "90%" }}>
                    <Icon
                        name="close-circle-outline"
                        color="black"
                        size={30}
                        onPress={back}
                        style={{ alignSelf: "flex-end" }}
                    />
                    <FlatList
                        data={cartDetails}
                        renderItem={renderCartItem}
                        keyExtractor={(item, index) => index.toString()}
                        contentContainerStyle={{ paddingBottom: 20 }}
                    />
                    <TouchableOpacity
                        onPress={saveCartDetails}
                        style={{
                            backgroundColor: "navy",
                            padding: 15,
                            borderRadius: 10,
                            alignSelf: "center",
                            marginTop: 20,
                        }}
                    >
                        <Text style={{ color: "white", fontWeight: "bold" }}>Save Changes</Text>
                    </TouchableOpacity>
                </View>
            </Modal>
        </Portal>
    );
}




const styles = StyleSheet.create({
    textInput: {
        height: 40,
        backgroundColor: "#f9f9f9",
        borderWidth: 1,
        borderColor: "#ddd",
        borderRadius: 5,
        paddingHorizontal: 10,
        marginTop: 5,
    },
});




export default function Myorder({ navigation, item }) {
    const [visible_A, setvisible_A] = useState(false);
    const ondismis_A = () => { setvisible_A(false) };
    const [orders, setOrders] = useState([]); // Initialize as empty array
    const [employeeId, setEmployeeId] = useState(null);
    const [customers, setCustomers] = useState([]); // Initialize as empty array if needed
    const [customerId, setCustomerId] = useState(null);
    const [customerName, setCustomerName] = useState(null);
    const [loading, setLoading] = useState(true);
    const [brandId, setBrandId] = useState(null);
    const [ordersdetails, setOrderDetails] = useState([]); // Initialize as empty array
    const [brandName, setBrandName] = useState(null);
    const [customeraddress, setCustomeraddress] = useState(null);
    const [selectedCartDetails, setSelectedCartDetails] = useState(null); // State to hold cart details of clicked card

    const [isLoading, setIsLoading] = useState("");

    const updateOrder = (orderId, updatedCartDetails, totalPrice) => {
        // Update the order details with the new cart and total price
        const updatedOrders = orders.map(order => {
            if (order.order_id === orderId) {
                return {
                    ...order,
                    product_details: updatedCartDetails,
                    total_price: totalPrice,
                };
            }
            return order;
        });
        setOrders(updatedOrders); // Update the state with the modified order
    };

    const renderReviewItem = ({ item }) => {
        if (!item) return null;
        let cartDetails = item.product_details;
        console.log("cartDetails",cartDetails)
        if (typeof cartDetails === "string") {
            try {
                cartDetails = JSON.parse(cartDetails);
            } catch {
                cartDetails = [];
            }
        }
    
        return (
            <View style={{ marginVertical: 5 }}>
                <Card style={{ width: '95%', alignSelf: 'center', backgroundColor: 'white', height: 150, padding: 20 }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, justifyContent: 'space-between' }}>
                        <Text style={{ color: 'black', fontSize: 16, fontWeight: 'bold' }}>Order ID: {item.order_id}</Text>
                        <Text style={{ color: 'green', fontWeight: 'bold', fontSize: 16 }}>{item.status}</Text>
                    </View>
    
                    {/* Render parsedCartDetails if available */}
                   
                        <Text style={{ color: 'black', fontWeight: 'bold', fontSize: 16,marginBottom:5,marginTop:5}}>
                            Total amount : ₹{item.total_price}
                        </Text>
    
                    <Text style={{ color: 'black', fontWeight: 'bold', fontSize: 16 }}>Order On : {item.updatedAt}</Text>
    
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between',marginTop:10 }}>
                        <TouchableOpacity
                            style={{
                                backgroundColor: 'navy',
                                alignItems: 'center',
                                width: 85,
                                alignSelf: 'flex-end',
                                borderRadius: 7,
                                margin: 10,
                            }}
                            onPress={() => {
                            navigation.navigate('Invoice', {
                                orderId: item.order_id,
                                customerName: customerName,
                                customerAddress: customeraddress,
                                saleprice:item.sale_price,
                                description: item.description,
                                cartDetails: cartDetails || [], // Ensure cartDetails is passed correctly
                                totalprice:item.total_price ,
                                employeename:item.employee_name
                            });
                        }}
                        >
                            <Text style={{ color: 'white', padding: 5 }}>Quotation</Text>
                        </TouchableOpacity>
    
                        <TouchableOpacity
                            style={{
                                backgroundColor: 'navy',
                                alignItems: 'center',
                                width: 85,
                                alignSelf: 'flex-end',
                                borderRadius: 7,
                                margin: 10
                            }}
                            
                            onPress={async () => {
        await AsyncStorage.setItem("orderid", String(item.order_id)); // Convert to string
        setSelectedCartDetails(cartDetails || []);
        setvisible_A(true);
    }}
                        >
                            <Text style={{ color: 'white', padding: 5 }}>Info</Text>
                        </TouchableOpacity>
                    </View>
                </Card>
            </View>
        );
    };
    

    const fetchOrders = async (customerId) => {
        if (!customerId) {
            console.warn("Customer ID is missing");
            return;
        }
        setIsLoading(true);
        try {
            const response = await fetch('https://server.ramakumaritrades.co.in/mob/orders/get-all-order', {
                method: 'GET',
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json',
                },
            });
            const result = await response.json();
            if (result.success) {
                const filteredOrders = result.data.filter(order => order.customer_id === customerId);
                setOrders(filteredOrders);
                console.log("filteredOrders",filteredOrders)
                
            }
        } catch (error) {
            // console.error("Failed to fetch orders:", error);
            navigation.navigate("Nointernet");
        } finally {
            setIsLoading(false);
        }
    };

    const handleGetUserData = async () => {
        try {
            const customerId = await AsyncStorage.getItem('CUSTOMERID');
            const name = await AsyncStorage.getItem('customername');
            const address = await AsyncStorage.getItem('customeraddress');
            setCustomerName(name || "");
            setCustomeraddress(address || "");
            if (customerId) {
                fetchOrders(customerId);
            }
        } catch (error) {
            console.error("Failed to retrieve user data:", error);
        }
    };

    useEffect(() => {
        handleGetUserData();
    }, []);


    return (
        orders.length > 0 ? (
            <View style={{ flex: 1, backgroundColor: 'white' }}>
                   <View style={{   backgroundColor: 'navy', padding: 13, gap: 10 }}>
                                  <Icon name="arrow-left" size={24} color={"white"} onPress={() => navigation.navigate("Main")} />
                                  {/* <Text style={{ color: 'white', fontSize: 20 }}>Orders</Text> */}
                              </View>
                    <Text style={{ color: 'black', fontSize: 20, fontWeight: 'bold', padding: 20 }}>Order History</Text>
                    <View style={{ flex: 1, backgroundColor: 'white', paddingTop: 20, marginBottom:50 }}>
                    <ScrollView>
                        <FlatList
                            data={orders}
                            renderItem={renderReviewItem}
                            keyExtractor={item => item?.order_id?.toString() || Math.random().toString()} // Handle null order_id
                        />
                      <HideModal
                            visible={visible_A}
                            back={() => setvisible_A(false)}
                            cartDetails={selectedCartDetails}
                            updateOrder={updateOrder} // Pass the updateOrder function here
                        />       
                        </ScrollView>
                     </View>
            </View>
        ) : (
            <View style={{ backgroundColor: "#e0f7c3", flex: 1 }}>
                <ImageBackground source={require("../Image/noorder.png")} style={{ width: 410, height: "70%", flex: 0.7 }}>
                    <View style={{ alignItems: "center", paddingBottom: 40 }}>
                        <Button
                            textColor={"white"}
                            buttonColor={"green"}
                            labelStyle={{ fontSize: 18 }}
                            style={{ width: '35%', height: 50, borderColor: 'white', justifyContent: "center", marginVertical: 500 }}
                            loading={isLoading}
                            disabled={isLoading}
                            onPress={() => navigation.goBack()}
                        >
                            Order Now
                        </Button>
                    </View>
                </ImageBackground>
            </View>
        )
    );
}