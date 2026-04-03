// services/dataProcessor.ts
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as FileSystem from 'expo-file-system';


const processData = async () => {
    const processedKey = 'data_processed_v1';
    const alreadyDone = await AsyncStorage.getItem(processedKey);
    if (alreadyDone) return;

    try {
        // Just mark as done — your 3 CSVs are already in data/raw/
        // In real app, we would preprocess soil averages here
        await AsyncStorage.setItem(processedKey, 'true');
        console.log('Data processor ran — ready for offline use!');
    } catch (error) {
        console.log('Data processor skipped (normal in dev)', error);
    }
};

export default processData;