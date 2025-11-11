import { View, Text, TouchableOpacity, FlatList, ScrollView } from 'react-native';
import React, {useEffect,useState,useCallback}from 'react';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { TextInput } from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage'; // Ensure AsyncStorage is imported

export default function Orders({ navigation }) {
    const [customers, setCustomers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [employeeId, setEmployeeId] = useState(null); // State to store employee ID
    const [searchQuery1, setSearchQuery1] = useState('');
    const [brandId, setBrandId] = useState(null); // State to store employee ID


    const API_URL = 'https://server.ramakumaritrades.co.in/mob/customer/get-all-customer';

    const fetchCustomers = useCallback(async (userID) => {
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
                console.log("data",data)
                if (data.success && data.data.length > 0) {
                    // const filteredCustomers = data.data.filter((item) => item.employee_id === userID);
                    setCustomers(data.data);
                    // console.log("filteredCustomers=>",filteredCustomers)
                } else if (!data.success) {
                    Alert.alert('Failed to fetch customer data');
                }
            } else {
                const errorText = await response.text();
                console.error('Error fetching customer data:', errorText);
                Alert.alert("Error", "Invalid server response. Please check your connection or try again later.");
            }
        } catch (error) {
            navigation.navigate("Nointernet");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        const getUserID = async () => {
            const userID = await AsyncStorage.getItem("EMPLOYEE_ID");
            console.log("userID=>",userID)
            const BID = await AsyncStorage.getItem("brandid");
            setEmployeeId(userID);
            setBrandId(BID);
            await fetchCustomers(userID);
        };

        getUserID();

        // Add a listener to refetch customers when the screen comes back into focus
        const unsubscribe = navigation.addListener('focus', () => {
            if (employeeId) {
                fetchCustomers(employeeId);
            }
        });

        return unsubscribe;
    }, [navigation, employeeId, fetchCustomers]);


    const filteredcustomer = customers.filter((item) =>
        item.customer_name && item.customer_name.toLowerCase().includes(searchQuery1.toLowerCase())
      );

    const renderOrder = ({ item }) => {
        const handlePress = async () => {
            try {
                console.log("brandId", brandId);
        
                // Ensure all values are strings
                const customerId = String(item.customer_id); // Convert to string
                const customerName = String(item.customer_name); // Convert to string
                const customerAddress = String(item.address); // Convert to string
        
                // Store customer details in AsyncStorage
                await AsyncStorage.setItem('CUSTOMERID', customerId);
                await AsyncStorage.setItem('customername', customerName);
                await AsyncStorage.setItem('customeraddress', customerAddress);
        
                console.log("customer_id===>", customerId);
                console.log("customer_name===>", customerName);
        
                // Check if brandId is valid before storing
                if (brandId) {
                    await AsyncStorage.setItem('brandId', String(brandId)); // Convert to string
                }
        
                // Navigate to the next screen
                navigation.navigate("Customerorders");
            } catch (error) {
                console.error("Failed to store customer data:", error);
            }
        };
        
        return(
        <TouchableOpacity activeOpacity={0.7} onPress={handlePress}>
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
                    style={{
                        color: 'black',
                        fontWeight: 'bold',
                        fontSize: 20,
                        marginBottom: 10,
                    }}
                >
                    {item.customer_name}
                </Text>
                <Icon name="chevron-right" size={30} color={"black"} />
            </View>
        </TouchableOpacity>
    )};

    return (
        <View style={{ flex: 1 ,backgroundColor:'white'}}>
            <View style={{  alignItems: 'center', backgroundColor: 'navy', padding: 13, gap: 10 }}>
                {/* <Icon name="arrow-left" size={24} color={"white"} onPress={() => navigation.navigate("Main")} /> */}
                <Text style={{ color: 'white', fontSize: 20 }}>Orders</Text>
            </View>

            <View style={{ alignItems: 'center' }}>
                <TextInput
                    mode="outlined"
                    textAlign="left"
                    cursorColor="black"
                    contentStyle={{ borderRadius: 20 }}
                    placeholder="Search Customer"
                    outlineStyle={{ borderRadius: 20,borderWidth:2,borderColor:'lightgray' }}
                    style={{
                        fontSize: 15,
                        width: '95%',
                        margin: 20,
                        height: 40,
                    }}
                    left={<TextInput.Icon icon="magnify" color={'gray'} />}
                    value={searchQuery1}
                    onChangeText={(text) => setSearchQuery1(text)}

                />
            </View>
           <View style={{flex: 1,marginBottom:100,backgroundColor:"white"}}>
            <ScrollView>
                <FlatList
                    data={filteredcustomer}
                    renderItem={renderOrder}
                    keyExtractor={(item) => item.customer_id.toString()}
                />
            </ScrollView>
            </View>
        </View>
    );
}