// app/(tabs)/recommendation.tsx
import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { generateRecommendation } from '../../services/recommendationEngine';
import * as Speech from 'expo-speech';
import {FinalRecommendation} from "../../schemas/MasterSchemas";

export default function RecommendationScreen() {
    const [advice, setAdvice] = useState<FinalRecommendation | null>(null);

    useEffect(() => {
        (async () => {
            const soilJson = await AsyncStorage.getItem('soilData');
            // @ts-ignore
            const soil = JSON.parse(soilJson) || { n: 28, p: 67, k: 78, ph: 7.1 };
            const input = {
                soil,
                field: { coordinates: [], areaHa: 2 },
                satellite: { ndvi: 0.41, ndviDropPercent: 15, capturedAt: '' },
                crop: { name: 'rice' },
                weather: { next7DaysRainMm: 20, avgHumidityPercent: 82, avgTempC: 26 },
                location: { district: 'Yadgir', state: 'Karnataka', lat: 16.76, lon: 77.20 },
            };
            const result = await generateRecommendation(input);
            setAdvice(result);
        })();
    }, []);

    const speak = () => {
        if (advice) Speech.speak(advice.hindiVoiceText, { language: 'hi-IN', rate: 0.9 });
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>आपकी सिफारिश!</Text>
            <Text style={styles.advice}>
                {advice ? advice.hindiVoiceText : 'लोड हो रहा है...'}
            </Text>
            <Button title="सुनें" onPress={speak} color="#006400" />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, backgroundColor: '#f0f8f0' },
    title: { fontSize: 26, fontWeight: 'bold', color: '#006400', textAlign: 'center', marginVertical: 20 },
    advice: { fontSize: 20, lineHeight: 32, color: '#333', backgroundColor: 'white', padding: 20, borderRadius: 12 },
});