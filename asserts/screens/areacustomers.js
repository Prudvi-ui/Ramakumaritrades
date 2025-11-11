import { View, Text, TouchableOpacity, FlatList, ScrollView, Alert } from 'react-native';
import React, { useState, useEffect, useCallback } from 'react';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { TextInput } from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';
import LottieView from 'lottie-react-native';

export default function Shops({ navigation }) {
    const [customers, setCustomers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [employeeId, setEmployeeId] = useState(null);
    const [brandId, setBrandId] = useState(null);
    const [searchQuery1, setSearchQuery1] = useState('');

    const API_URL = 'https://server.ramakumaritrades.co.in/mob/customer/get-all-customer';

    const fetchCustomers = async (userID, aid) => {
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
                if (data.success && data.data.length > 0) {
                    const filteredCustomers = data.data.filter((item) => item.area_id === aid);
                    setCustomers(filteredCustomers);
                } else if (!data.success) {
                    Alert.alert('Failed to fetch customer data');
                }
            } else {
                const errorText = await response.text();
                console.error('Error fetching customer data:', errorText);
                Alert.alert("Error", "Invalid server response. Please check your connection or try again later.");
            }
        } catch (error) {
            // console.error('Error fetching customer data:', error.message || error);
            // Alert.alert("Error", "Error fetching data. Please check your connection or try again later.");
            navigation.navigate("Nointernet");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const getUserID = async () => {
            const userID = await AsyncStorage.getItem("EMPLOYEE_ID");
            const BID = await AsyncStorage.getItem("brandid");
            const aid = await AsyncStorage.getItem("AreaId");

            setEmployeeId(userID);
            setBrandId(BID);
            await fetchCustomers(userID, aid);
        };

        getUserID();
        const unsubscribe = navigation.addListener('focus', () => {
            if (employeeId) {
                fetchCustomers(employeeId);
            }
        });

        return unsubscribe;
        
    }, [navigation, employeeId, fetchCustomers]);

    const filteredCustomer = customers.filter((item) =>
        item.customer_name && item.customer_name.toLowerCase().includes(searchQuery1.toLowerCase())
    );

    const renderShop = ({ item }) => {
        const handlePress = async () => {
            try {
                console.log("brandId", brandId);
        
                // Convert values to strings before storing them in AsyncStorage
                await AsyncStorage.setItem('customerId', String(item.customer_id));
                await AsyncStorage.setItem('customername', String(item.customer_name));
                await AsyncStorage.setItem('customeraddress', String(item.address));
                console.log("customer_id===>", item.customer_id);
                console.log("customer_name===>", item.customer_name);
        
                if (brandId) {
                    await AsyncStorage.setItem('brandId', String(brandId));
                }
        
                navigation.navigate("Mainproduct");
            } catch (error) {
                console.error("Failed to store customer data:", error);
            }
        };
        

        return (
            <TouchableOpacity
                activeOpacity={0.7}
                onPress={handlePress}
            >
                <View
                    style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        paddingHorizontal: 20,
                        borderBottomWidth: 1,
                        marginHorizontal: 30,
                        marginTop: 30,
                        borderColor: 'gray',
                    }}
                >
                    <Text
                        style={{ color: 'black', fontWeight: 'bold', fontSize: 20, marginBottom: 10 }}
                    >
                        {item.customer_name}
                    </Text>
                    <Icon name="chevron-right" size={30} color={"black"} />
                </View>
            </TouchableOpacity>
        );
    };

    return (
        customers.length > 0 ? (
            <View style={{ flex: 1, }}>
                 <View style={{ backgroundColor: 'navy', padding: 13, gap: 10 }}>
                                <Icon name="arrow-left" size={24} color={"white"} onPress={() => navigation.goBack()} />
                                {/* <Text style={{ color: 'white', fontSize: 20 }}>Orders</Text> */}
                            </View>
                   
                <View style={{ alignItems: 'center' }}>
                    <TextInput
                        mode="outlined"
                        cursorColor="black"
                        contentStyle={{ borderRadius: 20 }}
                        placeholder="Search Customer"
                        outlineStyle={{ borderRadius: 20, borderWidth: 2, borderColor: 'black' }}
                        style={{
                            fontSize: 15,
                            width: '95%',
                            margin: 20,
                            height: 40,
                            textAlign: "left" // Removed incorrect textAlign placement
                        }}
                        left={<TextInput.Icon icon="magnify" color="black" />}
                        value={searchQuery1}
                        onChangeText={(text) => setSearchQuery1(text)}
                    />
                </View>
                <TouchableOpacity
                    style={{
                        borderRadius: 40,
                        borderWidth: 1,
                        width: "10%",
                        alignSelf: "flex-end",
                        margin: 15,
                        alignItems: 'center',
                        backgroundColor: 'black'
                    }}
                    onPress={() => navigation.navigate("Registration")}
                >
                    <Icon name="account-multiple-plus" size={34} color="white" />
                </TouchableOpacity>
                <FlatList
                    data={filteredCustomer || []} // Fallback to empty array
                    renderItem={renderShop}
                    keyExtractor={(item) => item.customer_id.toString()}
                    contentContainerStyle={{ paddingBottom: 20 }}
                />
            </View>
        ) : (
            <View style={{ flex: 1,backgroundColor:'white' }}>
                <View style={{ backgroundColor: 'navy', padding: 13, gap: 10 }}>
                                <Icon name="arrow-left" size={24} color={"white"} onPress={() => navigation.goBack()} />
                                {/* <Text style={{ color: 'white', fontSize: 20 }}>Orders</Text> */}
                            </View>
            <View style={{ alignItems: 'center', flex: 1,backgroundColor:'white' }}>
                
                 <TouchableOpacity
                    style={{
                        borderRadius: 40,
                        borderWidth: 1,
                        width: "10%",
                        alignSelf: "flex-end",
                        margin: 15,
                        alignItems: 'center',
                        backgroundColor: 'black',
                        marginRight:20
                    }}
                    onPress={() => navigation.navigate("Registration")}
                >
                    <Icon name="account-multiple-plus" size={34} color="white" />
                </TouchableOpacity>
                <LottieView
                    source={require('../noorders.json')}
                    autoPlay
                    loop
                    style={{ width: 280, height: 280 }}
                />
               
            </View>
            </View>
        )
    );
}