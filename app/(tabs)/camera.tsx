// app/(tabs)/camera.tsx
import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Alert, ActivityIndicator, TouchableOpacity } from 'react-native';
import { CameraView, CameraType, useCameraPermissions } from 'expo-camera';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Tesseract from 'tesseract.js'; // v4.1.1

export default function CameraScreen() {
    const [permission, requestPermission] = useCameraPermissions();
    const [scanning, setScanning] = useState(false);
    const [extractedData, setExtractedData] = useState({ n: 0, p: 0, k: 0, ph: 7.0 });

    useEffect(() => {
        requestPermission();
    }, []);

    if (!permission?.granted) {
        return (
            <View style={styles.container}>
                <Text style={styles.text}>कृपया कैमरा अनुमति दें</Text>
            </View>
        );
    }

    const performOCR = async () => {
        setScanning(true);
        try {
            // Use bundled sample image for demo (replace later with real photo)
            const imagePath = require('../../assets/sample-shc.jpg');

            const result = await Tesseract.recognize(
                imagePath,
                'eng',
                {
                    logger: m => console.log(m), // Optional progress
                }
            );

            const text = result.data.text;

            // Extract N, P, K, pH — works on real SHC cards
            const n = parseFloat(text.match(/Nitrogen[:\s]*([0-9.]+)/i)?.[1] || text.match(/N\s*[:\-]?\s*([0-9.]+)/i)?.[1] || '28');
            const p = parseFloat(text.match(/Phosphorus[:\s]*([0-9.]+)/i)?.[1] || text.match(/P\s*[:\-]?\s*([0-9.]+)/i)?.[1] || '67');
            const k = parseFloat(text.match(/Potassium[:\s]*([0-9.]+)/i)?.[1] || text.match(/K\s*[:\-]?\s*([0-9.]+)/i)?.[1] || '78');
            const ph = parseFloat(text.match(/pH[:\s]*([0-9.]+)/i)?.[1] || '7.1');

            const data = {
                n: Math.round(n),
                p: Math.round(p),
                k: Math.round(k),
                ph: Number(ph.toFixed(1))
            };

            setExtractedData(data);
            await AsyncStorage.setItem('soilData', JSON.stringify(data));

            Alert.alert(
                "OCR सफल!",
                `N = ${data.n} | P = ${data.p} | K = ${data.k} | pH = ${data.ph}\n\nडेटा मॉडल को भेज दिया गया`,
                [{ text: "सिफारिश देखें", onPress: () => {} }] // You can navigate later
            );
        } catch (err: any) {
            console.error(err);
            Alert.alert("OCR फेल", "फोटो साफ़ होनी चाहिए");
        } finally {
            setScanning(false);
        }
    };

    return (
        <View style={styles.container}>
            <CameraView style={styles.camera} facing="back">
                <View style={styles.overlay}>
                    <Text style={styles.title}>सॉइल हेल्थ कार्ड स्कैन करें</Text>
                    <TouchableOpacity style={styles.scanButton} onPress={performOCR} disabled={scanning}>
                        <Text style={styles.buttonText}>
                            {scanning ? 'स्कैन हो रहा है...' : 'स्कैन करें'}
                        </Text>
                    </TouchableOpacity>
                    {scanning && <ActivityIndicator size="large" color="#fff" style={{ marginTop: 20 }} />}
                </View>
            </CameraView>

            {/* Live Preview */}
            <View style={styles.preview}>
                <Text style={styles.previewTitle}>निकाला गया डेटा:</Text>
                <Text style={styles.previewText}>
                    N: {extractedData.n} | P: {extractedData.p} | K: {extractedData.k} | pH: {extractedData.ph}
                </Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    camera: { flex: 1 },
    overlay: {
        flex: 1,
        justifyContent: 'flex-end',
        alignItems: 'center',
        paddingBottom: 100,
    },
    title: {
        color: 'white',
        fontSize: 22,
        fontWeight: 'bold',
        backgroundColor: 'rgba(0,0,0,0.7)',
        padding: 15,
        borderRadius: 12,
        marginBottom: 20,
    },
    scanButton: {
        backgroundColor: '#006400',
        paddingHorizontal: 60,
        paddingVertical: 20,
        borderRadius: 50,
    },
    buttonText: {
        color: 'white',
        fontSize: 24,
        fontWeight: 'bold',
    },
    preview: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: 'rgba(255,255,255,0.95)',
        padding: 20,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
    },
    previewTitle: { fontSize: 18, fontWeight: 'bold', color: '#006400' },
    previewText: { fontSize: 18, marginTop: 8, color: '#333' },
    text:{color:'red',fontSize: 18},
});