// import React, { useState } from 'react';
// import { View, Text, TouchableOpacity, StyleSheet, ImageBackground,Image } from 'react-native';

// const Casio = () => {
//     const [displayValue, setDisplayValue] = useState('');
//     const [result, setResult] = useState(null);

//     const handlePress = (value) => {
//         if (value === 'AC') {
//             setDisplayValue('');
//             setResult(null);
//         } else if (value === '=') {
//             try {
//                 setResult(eval(displayValue)); // Avoid using eval in production; use a safer method.
//             } catch (e) {
//                 setResult('Error');
//             }
//         } else if (value === '%') {
//             // Handle percentage: divide the current value by 100
//             try {
//                 setDisplayValue(String(eval(displayValue) / 100));
//             } catch (e) {
//                 setResult('Error');
//             }
//         } else {
//             setDisplayValue(displayValue + value);
//         }
//     };

//     // Function to handle backspace
//     const handleBackspace = () => {
//         setDisplayValue(displayValue.slice(0, -1)); // Remove the last character
//     };

//     const renderButton = (value) => (
//         <TouchableOpacity
//             style={styles.button}
//             onPress={() => handlePress(value)}
//         >
//             <Text style={styles.buttonText}>{value}</Text>
//         </TouchableOpacity>
//     );

//     return (
//         <ImageBackground source={require("../Image/bgcolor.jpg")} style={{ flex: 1, justifyContent: 'center' }}>
//             <View style={styles.container}>

//                 <View style={{ borderWidth: 1, marginBottom: 30, backgroundColor: 'white', borderColor: 'white', borderRadius: 10, textAlign: 'center' }}>
//                     <Text style={{
//                         fontSize: 36,
//                         textAlign: 'right',
//                         color: 'black'
//                     }}>{result !== null ? result : displayValue}</Text>
//                 </View>
//                 <View style={styles.row}>
//                     {renderButton('AC')}
//                     {renderButton('-')}
//                     {renderButton('+')}
//                     <TouchableOpacity style={styles.button} onPress={handleBackspace}>
//                         <Text style={styles.buttonText}>⌫</Text>
//                     </TouchableOpacity>
//                 </View>
//                 <View style={styles.row}>
//                     {renderButton('7')}
//                     {renderButton('8')}
//                     {renderButton('9')}
//                     {renderButton('/')}
//                 </View>
//                 <View style={styles.row}>
//                     {renderButton('4')}
//                     {renderButton('5')}
//                     {renderButton('6')}
//                     {renderButton('*')}
//                 </View>
//                 <View style={styles.row}>
//                     {renderButton('1')}
//                     {renderButton('2')}
//                     {renderButton('3')}
//                     {renderButton('.')}

//                 </View>
//                 <View style={styles.row}>
//                     {renderButton('0')}
//                     {renderButton('00')}
//                     {renderButton('%')}
//                     {renderButton('=')}

//                 </View>
//             </View>
//         </ImageBackground>
//     );
// };

// const styles = StyleSheet.create({
//     container: {
//         justifyContent: 'center',
//         paddingHorizontal: 20,
//     },
//     resultText: {
//         fontSize: 36,
//         textAlign: 'right',
//         marginBottom: 20,
//         color: 'black'
//     },
//     row: {
//         flexDirection: 'row',
//         justifyContent: 'space-between',
//         marginBottom: 20,
//     },
//     button: {
//         backgroundColor: 'white',
//         padding: 20,
//         width: '22%',
//         alignItems: 'center',
//         borderRadius: 25,
//     },
//     buttonText: {
//         fontSize: 30,
//         color: 'black',
//         textAlign: 'center'
//     },
// });

// export default Casio;



import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ImageBackground, Image } from 'react-native';

const Casio = () => {
    const [displayValue, setDisplayValue] = useState('');
    const [result, setResult] = useState(null);
    const taxRate = 0.10; // 10% tax rate, you can adjust this as needed.

    const handlePress = (value) => {
        if (value === 'AC') {
            setDisplayValue('');
            setResult(null);
        } else if (value === '=') {
            try {
                setResult(eval(displayValue)); // Avoid using eval in production; use a safer method.
            } catch (e) {
                setResult('Error');
            }
        } else if (value === 'Tax') {
            // Calculate result including tax
            try {
                const currentValue = eval(displayValue); // Current value
                const taxAmount = currentValue * taxRate; // Tax amount
                const totalWithTax = currentValue + taxAmount; // Value + tax
                setResult(totalWithTax.toFixed(2)); // Display total including tax (rounded to 2 decimals)
            } catch (e) {
                setResult('Error');
            }
        } else if (value === '%') {
            // Handle percentage: divide the current value by 100
            try {
                setDisplayValue(String(eval(displayValue) / 100));
            } catch (e) {
                setResult('Error');
            }
        } else {
            setDisplayValue(displayValue + value);
        }
    };

    // Function to handle backspace
    const handleBackspace = () => {
        setDisplayValue(displayValue.slice(0, -1)); // Remove the last character
    };

    const renderButton = (value) => (
        <TouchableOpacity
            style={styles.button}
            onPress={() => handlePress(value)}
        >
            <Text style={styles.buttonText}>{value}</Text>
        </TouchableOpacity>
    );

    return (
        <ImageBackground source={require("../Image/bgcolor.jpg")} style={{ flex: 1, justifyContent: 'center' }}>
            <View style={styles.container}>
                <View style={{ borderWidth: 1, marginBottom: 30, backgroundColor: 'white', borderColor: 'white', borderRadius: 10, textAlign: 'center' }}>
                    <Text style={styles.resultText}>
                        {result !== null ? result : displayValue}
                    </Text>
                </View>

                <View style={styles.row}>
                    {renderButton('AC')}
                    {renderButton('-')}
                    {renderButton('+')}
                    <TouchableOpacity style={styles.button} onPress={handleBackspace}>
                        <Text style={styles.buttonText}>⌫</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.row}>
                    {renderButton('7')}
                    {renderButton('8')}
                    {renderButton('9')}
                    {renderButton('/')}
                </View>

                <View style={styles.row}>
                    {renderButton('4')}
                    {renderButton('5')}
                    {renderButton('6')}
                    {renderButton('*')}
                </View>

                <View style={styles.row}>
                    {renderButton('1')}
                    {renderButton('2')}
                    {renderButton('3')}
                    {renderButton('.')}
                </View>

                <View style={styles.row}>
                    {renderButton('0')}
                    {renderButton('00')}
                    {renderButton('%')}
                    {renderButton('=')}
                </View>

                {/* New row for the Tax button */}
                <View style={styles.row1}>
                    {renderButton('Tx')}
                </View>
            </View>
        </ImageBackground>
    );
};

const styles = StyleSheet.create({
    container: {
        justifyContent: 'center',
        paddingHorizontal: 20,
    },
    resultText: {
        fontSize: 36,
        textAlign: 'right',
        marginBottom: 20,
        color: 'black'
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 20,
    },
    button: {
        backgroundColor: 'white',
        padding: 20,
        width: '22%',
        alignItems: 'center',
        borderRadius: 25,
    },
    buttonText: {
        fontSize: 30,
        color: 'black',
        textAlign: 'center'
    },
  

});

export default Casio
