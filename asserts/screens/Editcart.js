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
  const [itemDropdownVisible, setItemDropdownVisible] = useState(false);
  const [unitDropdownVisible, setUnitDropdownVisible] = useState(false);
  const [itemSearchText, setItemSearchText] = useState('');
  const [unitSearchText, setUnitSearchText] = useState('');
  const [Unit, setUnit] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [discount, setDiscount] = useState(0);
  const [product, setProduct] = useState('');
  const [cartid, setCartid] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [employeeId, setEmployeeId] = useState('');
  const [customerId, setCustomerId] = useState('');
  const [salePrice, setSalePrice] = useState('');
  const [totalPrice, setTotalPrice] = useState(0);
  const [filteredUnits, setFilteredUnits] = useState(['Boxes', 'Dozens', 'Bags', 'Pieces']);
  const [description, setDescription] = useState('');
  const [cartItems, setCartItems] = useState([]);
  const [Purchaseprice,setPurchaseprice] = useState('');

  const theme = {
    colors: {
      primary: 'blue',
      text: 'gray',
      placeholder: 'gray',
      background: 'white',
    },
  };

  const API_URL = 'https://server.ramakumaritrades.co.in/mob/cart/get-all-cart';

  // Fetch all cart items for a specific customer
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
          Alert.alert('No cart items found for this customer.');
        }
      } else {
        Alert.alert("Error", "Failed to fetch cart items.");
      }
    } catch (error) {
      console.error('Error fetching cart items:', error);
      Alert.alert("Error", "Error fetching cart items.");
    } finally {
      setIsLoading(false);
    }
  };

  // // Update cart item
  // const handleUpdateCart = async () => {
  //   setIsLoading(true);
  //   try {
  //     const response = await fetch('https://ramakumaritrades.co.in/mob/cart/update-cart', {
  //       method: 'PUT',
  //       body: JSON.stringify({
  //         cart_id: cartid,
  //         quantity: quantity,
  //         uits: Unit,
  //         salePrice: salePrice,
  //         discount: discount,
  //         total_price: totalPrice,
  //       }),
  //       headers: {
  //         'Accept': 'application/json',
  //         'Content-Type': 'application/json',
  //       },
  //     });

  //     const data = await response.json();
  //     if (data.success) {
  //       console.log("Updated cart item:", data);
  //       const updatedItem = data.data;

  //       // Update state with the modified cart item
  //       setCartItems((prevItems) =>
  //         prevItems.map(item => item.cart_id === cartid ? updatedItem : item)
  //       );
  //       navigation.goBack()
  //       Alert.alert("Success", "Cart updated successfully.");
  //     } else {
  //       Alert.alert("Error", "Failed to update cart.");
  //     }
  //   } catch (error) {
  //     console.error('Error updating cart:', error);
  //     Alert.alert("Error", "Failed to update cart.");
  //   } finally {
  //     setIsLoading(false);
  //   }
  // };
  const handleUpdateCart = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('https://server.ramakumaritrades.co.in/mob/cart/update-cart', {
        method: 'PUT',
        body: JSON.stringify({
          cart_id: cartid,
            product_name: product,
            quantity: quantity,
            sale_price: salePrice,
            units: Unit,
            description: description,
            discount: discount,
            total_price: totalPrice
        }),
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
      });
  
      const data = await response.json();
      if (data.success) {
        console.log("Updated cart item:", data);
        const updatedItem = data.data;
  
        // Update the state immediately with the new cart data
        setCartItems((prevItems) =>
          prevItems.map(item =>
            item.cart_id === cartid ? { ...item, ...updatedItem } : item
          )
        );
  
        Alert.alert("Success", "Cart updated successfully.");
  
        // Optionally navigate to the Cart screen and pass the updated cart
        navigation.navigate('Cart', { updatedCart: cartItems });
      } else {
        Alert.alert("Error", "Failed to update cart.");
      }
    } catch (error) {
      console.error('Error updating cart:', error);
      Alert.alert("Error", "Failed to update cart.");
    } finally {
      setIsLoading(false);
    }
  };
  
  

  // Recalculate total price
  useEffect(() => {
    const total = quantity * salePrice;
    const totalWithDiscount = total - (total * discount) / 100;
    setTotalPrice(totalWithDiscount);
  }, [quantity, discount, salePrice]);

  // Fetch data on component mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        const userID = await AsyncStorage.getItem('EMPLOYEE_ID');
        const cId = await AsyncStorage.getItem('customerId');
        const pn = await AsyncStorage.getItem('productname');
        const tp = await AsyncStorage.getItem('totalprice');
        const qt = await AsyncStorage.getItem('quantity');
        const sp = await AsyncStorage.getItem('saleprice');
        const ut = await AsyncStorage.getItem('units');
        const cd = await AsyncStorage.getItem('cartid');
        const pp = await AsyncStorage.getItem('purchaseprice');
        const dc = await AsyncStorage.getItem('Discount');
        setDiscount(dc)
        setUnit(ut)
        setPurchaseprice(pp)
        setProduct(pn);
        setQuantity(parseInt(qt) || 1);
        setSalePrice(sp);
        setCartid(cd);
        setEmployeeId(userID);
        setCustomerId(cId);
        console.log("cartid",cartid)
        await fetchCustomers(cId);
      } catch (error) {
        console.error('Error fetching initial data:', error);
      }
    };

    fetchData();
  }, []);

  return (
    <PaperProvider theme={theme}>
      <View style={{ flex: 1, backgroundColor: 'white' }}>
        <View style={styles.header}>
          <Icon name="chevron-left" size={35} color="white" onPress={() => navigation.goBack()} />
          <Text variant="titleMedium" style={styles.headerText}>Edit Product</Text>
        </View>

        <View style={{ margin: 15, gap: 7 }}>
          {/* Item Name */}
          <TextInput label="Item Name" mode="outlined" editable={false} value={product} />

          {/* Units */}
          {/* <TextInput
            label="Units"
            mode="outlined"
            editable={false}
            value={selectedUnit}
            onFocus={() => setUnitDropdownVisible(true)}
            right={<TextInput.Icon icon={unitDropdownVisible ? 'chevron-up' : 'chevron-down'} size={30} onPress={() => setUnitDropdownVisible(!unitDropdownVisible)} />}
          /> */}

            <TextInput
            label="Units"
            mode="outlined"
            value={Unit}
            onChangeText={setUnit}
            style={styles.inputField}
            keyboardType="numeric"
          />
          {/* {unitDropdownVisible && (
            <View style={styles.dropdownContainer}>
              <TextInput
                placeholder="Search Units"
                value={unitSearchText}
                onChangeText={(text) => setFilteredUnits(['Boxes', 'Dozens', 'Bags', 'Pieces'].filter(unit => unit.toLowerCase().includes(text.toLowerCase())))}
                style={styles.searchInput}
              />
              <FlatList
                data={filteredUnits}
                keyExtractor={(unit, index) => index.toString()}
                renderItem={({ item }) => (
                  <TouchableOpacity style={styles.dropdownItem} onPress={() => { setSelectedUnit(item); setUnitDropdownVisible(false); }}>
                    <Text>{item}</Text>
                  </TouchableOpacity>
                )}
              />
            </View>
          )} */}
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

          {/* Total Price */}
          <View style={styles.priceContainer}>
            <Text variant="bodyLarge">Total Price:</Text>
            <Text variant="bodyLarge" style={styles.priceText}>{totalPrice}</Text>
          </View>

          {/* Save Button */}
          <TouchableOpacity style={styles.addButton} onPress={handleUpdateCart}>
            <Text style={styles.addButtonText}>Save</Text>
          </TouchableOpacity>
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
    color: 'green',
    fontWeight: 'bold',
  },
  dropdownContainer: {
    borderWidth: 1,
    borderColor: 'gray',
    backgroundColor: 'white',
    padding: 10,
    borderRadius: 5,
  },
  searchInput: {
    borderColor: 'gray',
    paddingHorizontal: 10,
    marginVertical: 5,
  },
  dropdownItem: {
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  inputField: {
    backgroundColor: 'white',
  },
  addButton: {
    backgroundColor: 'navy',
    alignItems: 'center',
    paddingVertical: 10,
    marginTop: 20,
    borderRadius: 10,
  },
  addButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default AllProducts;