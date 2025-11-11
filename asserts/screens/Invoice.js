// import React, { useState } from 'react';
// import { View, Text, TouchableOpacity, Alert, StyleSheet, ScrollView } from 'react-native';
// import RNFS from 'react-native-fs';
// import HtmlToPdf from 'react-native-html-to-pdf';
// import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
// import Share from 'react-native-share';

// const Invoice = ({ route, navigation }) => {
//     const { orderId, customerName, totalprice, customerAddress, cartDetails, description, employeename } = route.params;
//     const MAX_LENGTH = 30;
//     const [shareVisible, setShareVisible] = useState(false);

//     // Function to truncate text
//     const truncateText = (text, maxLength) => {
//         if (!text) return ''; // Handle undefined or null text
//         return text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
//     };

//     // Function to download invoice as PDF
//     const handleDownloadInvoice = async () => {
//         const htmlContent = `
//             <h1>Invoice</h1>
//             <p><strong>Order ID:</strong> ${orderId}</p>
//             <p><strong>Employee Name:</strong> ${employeename}</p>
//             <p><strong>Customer Name:</strong> ${customerName}</p>
//             <p><strong>Customer Address:</strong> ${customerAddress}</p>
//             <h2>Products:</h2>
//             <table border="1" style="width: 100%; border-collapse: collapse; text-align: left;">
//                 <thead>
//                     <tr>
//                         <th>Row</th>
//                         <th>Item</th>
//                         <th>Quantity</th>
//                         <th>Rate</th>
//                         <th>Discount</th>
//                         <th>Amount</th>
//                     </tr>
//                 </thead>
//                 <tbody>
//                     ${cartDetails.map((item, index) => `
//                         <tr>
//                             <td>${index + 1}</td>
//                             <td>${item.product_name || '-'}</td>
//                             <td>${item.quantity || '-'}</td>
//                             <td>₹${item.sale_price || 0}</td>
//                             <td>${item.discount || 0}%</td>
//                             <td>₹${item.total_price || 0}</td>
//                         </tr>
//                     `).join('')}
//                 </tbody>
//             </table>
//             <p><strong>Total Amount:</strong> ₹${cartDetails.reduce((sum, item) => sum + (item.total_price || 0), 0)}</p>
//         `;

//         try {
//             const options = {
//                 html: htmlContent,
//                 fileName: Invoice_${orderId},
//                 directory: RNFS.DocumentDirectoryPath,
//             };

//             const file = await HtmlToPdf.convert(options);

//             if (file.filePath) {
//                 Alert.alert('Success', Invoice PDF downloaded at ${file.filePath});
//             } else {
//                 Alert.alert('Error', 'Failed to create the invoice PDF.');
//             }
//         } catch (error) {
//             console.error('Error downloading invoice:', error);
//             Alert.alert('Error', 'Failed to download invoice.');
//         }
//     };

//     // Function to handle sharing on WhatsApp
//     const handleShareWhatsApp = async () => {
//         const shareOptions = {
//             message: Quotation\nOrder ID: ${orderId}\nCustomer Name: ${customerName}\nTotal Price: ₹${totalprice},
//             social: Share.Social.WHATSAPP,
//         };
//         try {
//             await Share.shareSingle(shareOptions);
//         } catch (error) {
//             console.error('Error sharing on WhatsApp:', error);
//             Alert.alert('Error', 'Failed to share on WhatsApp.');
//         }
//     };

//     return (
//         <View style={{ flex: 1 }}>
//             <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: 'navy', padding: 10,justifyContent:"space-between" }}>
//                 <Icon name="arrow-left" size={24} color="white" onPress={() => navigation.goBack()} />
//                 <Icon name="share-variant" size={30} color="white" onPress={() => setShareVisible(!shareVisible)}/>
//             </View>

//             <ScrollView style={styles.container}>
//                 <Text style={styles.header}>Quotation</Text>
//                 <View style={styles.detailRow}>
//                     <Text style={styles.detail}>Customer Name: {customerName}</Text>
//                     <Text style={styles.detail}>Order ID: {orderId}</Text>
//                 </View>
//                 <View style={styles.detailRow}>
//                     <Text style={styles.detail}>Address: {customerAddress}</Text>
//                     <Text style={styles.detail}>Employee: {employeename}</Text>
//                 </View>
//                 <Text style={styles.header1}>Products:</Text>

//                 <View style={styles.table}>
//                     <View style={[styles.tableRow, styles.tableHeader]}>
//                         <Text style={styles.tableCell}>S.No</Text>
//                         <Text style={styles.tableCell}>Item</Text>
//                         <Text style={styles.tableCell}>Rate</Text>
//                         <Text style={styles.tableCell}>Qty</Text>
//                         <Text style={styles.tableCell}>Disc%</Text>
//                         <Text style={styles.tableCell}>Amount</Text>
//                     </View>
//                     {cartDetails.map((item, index) => (
//                         <View key={index} style={styles.tableRow}>
//                             <Text style={styles.tableCell}>{index + 1}</Text>
//                             <Text style={styles.tableCell}>{truncateText(item.product_name, MAX_LENGTH) || '-'}</Text>
//                             <Text style={styles.tableCell}>₹{item.sale_price || 0}</Text>
//                             <Text style={styles.tableCell}>{item.quantity || '-'}</Text>
//                             <Text style={styles.tableCell}>{item.discount || 0}%</Text>
//                             <Text style={styles.tableCell}>₹{item.total_price || 0}</Text>
//                         </View>
//                     ))}
//                 </View>

//                 <Text style={styles.description}>Description: {description}</Text>
//                 <Text style={styles.totalPrice}>Total-Price: ₹{totalprice}</Text>

//                 <TouchableOpacity style={styles.button} onPress={handleDownloadInvoice}>
//                     <Text style={styles.buttonText}>Download Quotation</Text>
//                 </TouchableOpacity>

//                 {/* <TouchableOpacity style={styles.button} onPress={() => setShareVisible(!shareVisible)}>
//                     <Text style={styles.buttonText}>Share Quotation</Text>
//                 </TouchableOpacity> */}
               

//                 {shareVisible && (
//                     <View style={styles.shareMenu}>
//                         <TouchableOpacity onPress={handleShareWhatsApp}>
//                             <Icon name="whatsapp" size={40} color="#25D366" />
//                         </TouchableOpacity>
//                         <TouchableOpacity onPress={() => Alert.alert('Feature coming soon')}>
//                             <Icon name="facebook" size={40} color="#3b5998" />
//                         </TouchableOpacity>
//                         <TouchableOpacity onPress={() => Alert.alert('Feature coming soon')}>
//                             <Icon name="instagram" size={40} color="#E1306C" />
//                         </TouchableOpacity>
//                     </View>
//                 )}
//             </ScrollView>
//         </View>
//     );
// };

// const styles = StyleSheet.create({
//     container: { flex: 1, padding: 20, backgroundColor: '#fff' },
//     header: { fontSize: 20, fontWeight: 'bold', marginVertical: 10, textAlign: 'center' },
//     header1: { fontSize: 20, fontWeight: 'bold', marginVertical: 10 },
//     detailRow: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 5 },
//     detail: { fontSize: 12, marginVertical: 5, color: 'black', fontWeight: 'bold' },
//     table: { borderWidth: 1, borderColor: 'black', marginTop: 10 },
//     tableRow: { 
//         flexDirection: 'row', 
//         borderBottomWidth: 1, 
//         borderBottomColor: 'black' 
//     },
//     tableHeader: { 
//         backgroundColor: '#f0f0f0', 
//         borderBottomWidth: 1, 
//         borderBottomColor: 'black' 
//     },
//     tableCell: { 
//         flex: 1, 
//         padding: 5, 
//         textAlign: 'center', 
//         fontSize: 12, 
//         fontWeight: 'bold',
//         borderRightWidth: 1, 
//         borderRightColor: 'black' 
//     },
//     description: { fontSize: 15, marginVertical: 10 },
//     totalPrice: { fontSize: 15, fontWeight: 'bold', marginTop: 10 },
//     button: { marginTop: 20, backgroundColor: 'navy', padding: 10, borderRadius: 5 },
//     buttonText: { color: 'white', textAlign: 'center', fontSize: 16 },
//     shareMenu: {
//         flexDirection: 'row',
//         justifyContent: 'space-around',
//         marginTop: 10,
//     },
// });

// export default Invoice;

import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import RNHTMLtoPDF from 'react-native-html-to-pdf';
import RNPrint from 'react-native-print';

const Invoice = ({ route, navigation }) => {
    const { orderId, customerName, totalprice, customerAddress, cartDetails, description, employeename } = route.params;

    const MAX_LENGTH = 30;

    const truncateText = (text, maxLength) => {
        if (!text) return ''; // Handle undefined or null text
        return text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
    };

    const generateInvoiceHtml = () => {
        return `
            <html>
            <head>
                <style>
                    body { font-family: Arial, sans-serif; padding: 20px; }
                    h1 { text-align: center; }
                    table { width: 100%; border-collapse: collapse; margin-top: 20px; }
                    th, td { border: 1px solid black; padding: 8px; text-align: center; }
                    th { background-color: #f2f2f2; }
                </style>
            </head>
            <body>
                <h1>Quotation</h1>
                <p><strong>Order ID:</strong> ${orderId}</p>
                <p><strong>Employee Name:</strong> ${employeename}</p>
                <p><strong>Customer Name:</strong> ${customerName}</p>
                <p><strong>Customer Address:</strong> ${customerAddress}</p>
                <h2>Products:</h2>
                <table>
                    <thead>
                        <tr>
                            <th>S.No</th>
                            <th>Item</th>
                            <th>Quantity</th>
                            <th>Rate</th>
                            <th>Discount</th>
                            <th>Amount</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${cartDetails.map((item, index) => `
                            <tr>
                                <td>${index + 1}</td>
                                <td>${truncateText(item.product_name, MAX_LENGTH) || '-'}</td>
                                <td>${item.quantity || '-'}</td>
                                <td>₹${item.sale_price || 0}</td>
                                <td>${item.discount || 0}%</td>
                                <td>₹${item.total_price || 0}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
                <p><strong>Total Amount:</strong> ₹${totalprice}</p>
                <p><strong>Description:</strong> ${description}</p>
            </body>
            </html>
        `;
    };

    const handlePrintInvoice = async () => {
        try {
            const htmlContent = generateInvoiceHtml();

            // Generate PDF
            const results = await RNHTMLtoPDF.convert({
                html: htmlContent,
                fileName: `Invoice_${orderId}`,
                base64: true,
            });

            if (results.filePath) {
                // Print PDF
                await RNPrint.print({ filePath: results.filePath });
            } else {
                Alert.alert('Error', 'Failed to create or print the invoice.');
            }
        } catch (error) {
            console.error('Error printing invoice:', error);
            Alert.alert('Error', 'Failed to print the invoice.');
        }
    };

    return (
        <View style={{ flex: 1 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: 'navy', padding: 10, justifyContent: 'space-between' }}>
                <Icon name="arrow-left" size={24} color="white" onPress={() => navigation.goBack()} />
                <Icon name="printer" size={30} color="white" onPress={handlePrintInvoice} />
            </View>

            <ScrollView style={styles.container}>
                <Text style={styles.header}>Quotation</Text>
                <View style={styles.detailRow}>
                    <Text style={styles.detail}>Customer Name: {customerName}</Text>
                    <Text style={styles.detail}>Order ID: {orderId}</Text>
                </View>
                <View style={styles.detailRow}>
                    <Text style={styles.detail}>Address: {customerAddress}</Text>
                    <Text style={styles.detail}>Employee: {employeename}</Text>
                </View>
                <Text style={styles.header1}>Products:</Text>

                <View style={styles.table}>
                    <View style={[styles.tableRow, styles.tableHeader]}>
                        <Text style={styles.tableCell}>S.No</Text>
                        <Text style={styles.tableCell}>Item</Text>
                        <Text style={styles.tableCell}>Rate</Text>
                        <Text style={styles.tableCell}>Qty</Text>
                        <Text style={styles.tableCell}>Disc%</Text>
                        <Text style={styles.tableCell}>Amount</Text>
                    </View>
                    {cartDetails.map((item, index) => (
                        <View key={index} style={styles.tableRow}>
                            <Text style={styles.tableCell}>{index + 1}</Text>
                            <Text style={styles.tableCell}>{truncateText(item.product_name, MAX_LENGTH) || '-'}</Text>
                            <Text style={styles.tableCell}>₹ {item.sale_price || 0}</Text>
                            <Text style={styles.tableCell}>{item.quantity || '-'}</Text>
                            <Text style={styles.tableCell}>{item.discount || 0}%</Text>
                            <Text style={styles.tableCell}>₹ {item.total_price || 0}</Text>
                        </View>
                    ))}
                </View>

                <Text style={styles.description}>Description: {description}</Text>
                <Text style={styles.totalPrice}>Total-Price: ₹ {totalprice}</Text>
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, backgroundColor: '#fff' },
    header: { fontSize: 20, fontWeight: 'bold', marginVertical: 10, textAlign: 'center' },
    header1: { fontSize: 20, fontWeight: 'bold', marginVertical: 10 },
    detailRow: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 5 },
    detail: { fontSize: 12, marginVertical: 5, color: 'black', fontWeight: 'bold' },
    table: { borderWidth: 1, borderColor: 'black', marginTop: 10 },
    tableRow: { flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: 'black' },
    tableHeader: { backgroundColor: '#f0f0f0', borderBottomWidth: 1, borderBottomColor: 'black' },
    tableCell: { flex: 1, padding: 5, textAlign: 'center', fontSize: 12, fontWeight: 'bold', borderRightWidth: 1, borderRightColor: 'black' },
    description: { fontSize: 15, marginVertical: 10 },
    totalPrice: { fontSize: 15, fontWeight: 'bold', marginTop: 10 },
});

export default Invoice;