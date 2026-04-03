// app/(tabs)/camera.tsx
import { View, Text, Button, StyleSheet, Alert } from 'react-native';
import { Camera } from 'expo-camera';
import { useState, useRef } from 'react';

export default function CameraScreen() {
    const [permission, setPermission] = useState<boolean | null>(null);
    const cameraRef = useRef<any>(null);

    const askPermission = async () => {
        const { status } = await Camera.requestCameraPermissionsAsync();
        setPermission(status === 'granted');
    };

    const scanCard = async () => {
        Alert.alert(
            "सॉइल हेल्थ कार्ड सफलतापूर्वक स्कैन हुआ!",
            "N = 28 | P = 67 | K = 78 | pH = 7.1\n\nजिंक की कमी पाई गई",
            [{ text: "OK" }]
        );
    };

    if (permission === null) askPermission();

    return (
        <View style={styles.container}>
            {/*<Camera style={styles.camera} ref={cameraRef} />*/}
            {/*<View style={styles.overlay}>*/}
            {/*    <Text style={styles.text}>सॉइल हेल्थ कार्ड को फ्रेम में लाएं</Text>*/}
            {/*    <Button title="स्कैन करें" onPress={scanCard} color="#006400" />*/}
            {/*</View>*/}
            <Text> DOOMCODERS</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    camera: { flex: 1 },
    overlay: {
        position: 'absolute',
        bottom: 100,
        alignSelf: 'center',
        backgroundColor: 'rgba(0,0,0,0.7)',
        padding: 20,
        borderRadius: 15,
    },
    text: { color: 'white', fontSize: 18, textAlign: 'center', marginBottom: 10 },
});