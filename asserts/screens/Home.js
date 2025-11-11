import { View, Text, FlatList, ScrollView, StyleSheet, TouchableOpacity, Alert, ImageBackground, Image } from 'react-native';
import React, { useEffect, useState } from 'react';
import { useTheme, Card, TextInput } from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Home({ navigation }) {
  const { colors } = useTheme();
  const [Area, setArea] = useState([]);
  const [Brand, setBrand] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchQuery1, setSearchQuery1] = useState('');


  const API_URL = 'https://server.ramakumaritrades.co.in/mob/area/get-all-area';

  // Fetching areas
  const fetchareas = async () => {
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
        console.log("Fetched area data:", data);
        if (data.success && data.data.length > 0) {
          setArea(data.data);
          console.log("area_id===>",data.data)
        } else if (!data.success) {
          Alert.alert('Failed to fetch area data');
        }
      } else {
        navigation.navigate("Nointernet");
      }
    } catch (error) {
      // console.error('Error fetching area data:', error.message || error);
      // Alert.alert("Error", "Error fetching data. Please check your connection or try again later.");
      navigation.navigate("Nointernet");
    } finally {
      setIsLoading(false);
    }
  };

  // const API_URL1 = 'https://ramakumaritrades.co.in/mob/brand/get-all-brand';

  // // Fetching brands
  // const fetchBrand = async () => {
  //   setIsLoading(true);
  //   try {
  //     const response = await fetch(API_URL1, {
  //       method: 'GET',
  //       headers: {
  //         'Accept': 'application/json',
  //         'Content-Type': 'application/json',
  //       },
  //     });

  //     const textResponse = await response.text();
  //     console.log("Raw brand response:", textResponse);

  //     const data = JSON.parse(textResponse);
  //     console.log("Parsed brand data:", data); // Log parsed data

  //     if (data.success && data.data.length > 0) {
  //       setBrand(data.data);
  //       console.log("Brands set:", data.data); // Log brands set
  //     } else {
  //       Alert.alert('Failed to fetch brand data');
  //     }
  //   } catch (error) {
  //     console.error('Error fetching brand data:', error.message || error);
  //     Alert.alert("Error", "Error fetching data. Please check your connection or try again later.");
  //   } finally {
  //     setIsLoading(false);
  //   }
  // };





const filteredArea = Area.filter((item) =>
  item.area_name && item.area_name.toLowerCase().includes(searchQuery.toLowerCase())
);
  const renderAreaItem = ({ item }) => {
    const handlePress = async () => {
      try {
        // Convert the values to strings before storing them
        await AsyncStorage.setItem('AreaId', String(item.area_id));
        await AsyncStorage.setItem('AreaName', String(item.area_name));
        
        console.log("areaId", item.area_id);
        console.log("areaName", item.area_name);
        console.log("Pressed");
    
        // Navigate to the next screen after storing the data
        navigation.navigate("areacustomers");
      } catch (error) {
        console.error("Failed to store area data:", error);
      }
    };
    
  
    return (
      <View style={{  width:"95%",alignSelf:'center'}}>
        <Card
          style={{ backgroundColor: "light yellow", borderColor:'#ebeded', borderWidth: 0.4,marginBottom:10}}
          onPress={handlePress}
        >
          <Text style={{ color: colors.text, fontSize: 25, alignSelf: 'center',padding:7}}>
            {item.area_name}
          </Text>
        </Card>
      </View>
    );
  };
  
  // This effect will only run once when the component is mounted
  useEffect(() => {
    console.log("useEffect called to fetch areas");
    fetchareas();
    // fetchBrand();

    return () => {
      console.log("Cleaning up component");
    };
  }, []);  // Empty array ensures this runs only on mount

  return (

    <View style={{ flex: 1 ,backgroundColor:"white"}}>
      <View style={{ alignItems: 'center', backgroundColor: 'navy', gap: 10 }}>
        <Text style={{ color: 'white', fontSize: 20,marginVertical:20 }}>RAMAKUMARI TRADES</Text>
      </View>
      <View style={{ alignItems: 'center', }}>
        <TextInput
          mode="outlined"
          placeholder="Search Customer Area"
          cursorColor='black'
          outlineStyle={{ borderRadius: 20,borderWidth:2,borderColor:'black' }}
          style={{
            fontSize: 15,
            width: '95%',
            margin: 20,
            height: 40
          }}
          left={<TextInput.Icon icon="magnify" color={"black"}/>}
          value={searchQuery}
          onChangeText={(text) => setSearchQuery(text)}
        />
      </View>
      
      <ScrollView>
      <View style={{backgroundColor:'black',width:'95%',alignSelf:'center'}}>
      <Image source={require("../Image/RK.png")} style={{height:190,width:195,alignItems:"center",alignSelf:"center"}}/>
      </View>
        <View style={{ flex: 1,marginBottom:100, backgroundColor: colors.primary}}>
          <View style={{flex:1}}>
            <Text style={{ fontSize: 25, color: "navy", fontWeight: 'bold', marginLeft: 20 ,marginVertical:15,}}>Your Shops Areas</Text>
            <FlatList
              data={filteredArea}
              renderItem={renderAreaItem}
              keyExtractor={(item) => item.area_id}                    
              // horizontal={true}
              style={{ }}
            />
          </View>
        </View>
      </ScrollView>
    </View>
  );
}