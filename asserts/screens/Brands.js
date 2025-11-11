import { View, Text, ScrollView, Image, FlatList, Dimensions, TouchableOpacity, SafeAreaView, ImageBackground } from 'react-native';
import React, { useEffect, useState } from 'react';
import { useTheme, Card, TextInput } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Brands({ navigation }) {
    const { colors } = useTheme();
    const screenWidth = Dimensions.get('window').width;
    const [Brand, setBrand] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [searchQuery1, setSearchQuery1] = useState('');


    const API_URL1 = 'https://10.0.2.2:3001/mob/brand/get-all-brand';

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
            console.error('Error fetching brand data:', error.message || error);
            Alert.alert("Error", "Error fetching data. Please check your connection or try again later.");
        } finally {
            setIsLoading(false);
        }
    };


    const filteredBrand = Brand.filter((item) =>
        item.brand_name && item.brand_name.toLowerCase().includes(searchQuery1.toLowerCase())
    );
    const apperance1 = ({ item }) => { // Change to destructure item
        // console.log("Rendering brand item:", item); // Log item details
        const handlePress = async () => {
            try {
                await AsyncStorage.setItem('brandid', item.brand_id); // Corrected key
                await AsyncStorage.setItem('brandname', item.brand_name); // Corrected key

                console.log("pressedbrand_id===>", item.brand_name);
                navigation.navigate("customerbrands");
            } catch (error) {
                console.error("Failed to store customer data:", error);
            }
        };
        return (
            <Card
                style={{ margin: 7, borderRadius: 10, backgroundColor: 'seagreen', overflow: 'hidden', padding: 2, height: 125 }}
                onPress={handlePress}
            >
                <Card.Cover source={{ uri: "https://10.0.2.2:3001/storage/userdp/" + item.brand_image }} style={{ width: 90, height: 80, resizeMode: 'contain', alignSelf: 'center' }} />
                <Text style={{ color: 'white', fontSize: 16, alignSelf: 'center', marginTop: 9, fontWeight: 'bold' }}> {item.brand_name} </Text>
            </Card>
        );
    };


    useEffect(() => {
        fetchBrand();
    }, [])
    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: "white" }}>
            <View style={{ alignItems: 'center', backgroundColor: 'navy', padding: 13, gap: 10 }}>
                {/* <Icon name='arrow-left' size={24} color={"white"} onPress={() => navigation.Goback()} /> */}
                <Text style={{ color: 'white', fontSize: 20 }}>Brands</Text>
            </View>
            <View style={{ alignItems: 'center' }}>
                <TextInput
                    mode="outlined"
                    textAlign="left"
                    cursorColor='black'
                    contentStyle={{
                        borderRadius: 20
                    }}
                    placeholder="Search  Brand wise"
                    outlineStyle={{ borderRadius: 20, borderWidth: 2, borderColor: 'black' }}
                    style={{
                        fontSize: 15,
                        width: '95%',
                        margin: 20,
                        height: 40
                    }}
                    left={<TextInput.Icon icon="magnify" color={"black"} />}
                    value={searchQuery1}
                    onChangeText={(text) => setSearchQuery1(text)}
                />

            </View>
            <ScrollView>
                <View style={{ backgroundColor: 'black', width: '95%', alignSelf: 'center' }}>
                    <Image source={require("../Image/RK.png")} style={{ height: 190, width: 195, alignItems: "center", alignSelf: "center" }} />
                </View>
                <View style={{ flex: 1, padding: 10 }}>
                    <FlatList
                        data={filteredBrand}
                        renderItem={apperance1}
                        numColumns={3}
                        keyExtractor={item => item.brand_id}
                        horizontal={false}
                        style={{ alignSelf: 'center', margin: 10, marginBottom: 200 }}
                        onEndReached={() => console.log('End reached!')}
                        onEndReachedThreshold={0.5}
                    />
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}






