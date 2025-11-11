import { View, Text, ImageBackground, TouchableOpacity, ActivityIndicator } from 'react-native';
import React, { useState } from 'react';
import LottieView from 'lottie-react-native';

export default function Network({ navigation }) {
    const [loading, setLoading] = useState(false); // State for button loading

    const handleRetry = () => {
        setLoading(true); // Show the loading spinner
        setTimeout(() => {
            setLoading(false); // Hide the spinner after 2 seconds

            // Simulate a refresh or retry by reloading the app's initial screen
            navigation.replace('Splash'); // Replace 'Splash' with your app's entry screen
        }, 2000);
    };

    return (
        <View style={{ backgroundColor: 'white', flex: 1 }}>
            <ImageBackground
                source={require('../Image/bgcolor.jpg')}
                resizeMode="cover"
                style={{ flex: 1, justifyContent: 'center' }}
            >
                <LottieView
                    source={require('../nointernet.json')}
                    autoPlay
                    loop
                    style={{ width: 330, height: 330, alignSelf: 'center' }}
                />
                <Text
                    style={{
                        fontSize: 20,
                        textAlign: 'center',
                        color: 'white',
                    }}
                >
                    Oops! We are not able to connect
                </Text>
                <Text
                    style={{
                        fontSize: 15,
                        textAlign: 'center',
                        color: 'white',
                        marginTop: 10,
                    }}
                >
                    Please check your internet connection
                </Text>

                <TouchableOpacity
                    style={{
                        backgroundColor: 'navy',
                        width: '30%',
                        alignSelf: 'center',
                        borderRadius: 10,
                        marginBottom: 80,
                        marginTop: 20,
                        flexDirection: 'row',
                        justifyContent: 'center',
                        alignItems: 'center',
                        paddingVertical: 7,
                    }}
                    onPress={handleRetry}
                    disabled={loading} // Disable the button while loading
                >
                    {loading ? (
                        <ActivityIndicator color="white" />
                    ) : (
                        <Text
                            style={{
                                fontSize: 16,
                                color: 'white',
                                textAlign: 'center',
                                fontWeight: 'bold',
                            }}
                        >
                            Try Again
                        </Text>
                    )}
                </TouchableOpacity>
            </ImageBackground>
        </View>
    );
}