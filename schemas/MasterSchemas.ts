// src/types/MasterSchema.ts
// SINGLE SOURCE OF TRUTH — DO NOT EDIT WITHOUT TEAM CONSENSUS
// Used by: ML, Map, Camera, Voice, Order, Testing

// ==================== INPUT SCHEMAS ====================

export interface SoilHealthCardRaw {
    n: number;      // Nitrogen in kg/ha
    p: number;      // Phosphorus in kg/ha
    k: number;      // Potassium in kg/ha
    ph: number;     // Soil pH (5.5 – 8.5 typical)
    oc?: number;    // Organic carbon % (optional)
}

export interface FieldBoundary {
    coordinates: { latitude: number; longitude: number }[];
    areaHa: number;
}

export interface SatelliteData {
    ndvi: number;                    // 0.0 – 1.0 (current)
    ndviDropPercent: number;         // Last 15-day drop (e.g., 14 = 14%)
    evi?: number;                    // Enhanced Vegetation Index (optional)
    capturedAt: string;              // ISO date
}

export interface CropSelected {
    name: 'rice' | 'wheat' | 'maize' | 'cotton' | 'sugarcane' | 'soybean' | 'groundnut' | string;
    growthStage?: 'vegetative' | 'flowering' | 'grain-filling';
}

export interface WeatherForecast {
    next7DaysRainMm: number;
    avgHumidityPercent: number;
    avgTempC: number;
}

// Full input from all modules
export interface FarmerInput {
    soil: SoilHealthCardRaw;
    field: FieldBoundary;
    satellite: SatelliteData;
    crop: CropSelected;
    weather: WeatherForecast;
    location: {
        district: string;
        state: string;
        lat: number;
        lon: number;
    };
}

// ==================== OUTPUT SCHEMAS ====================

export interface FertilizerRecommendation {
    name: string;                    // e.g., "Urea", "Zinc Sulphate 33%"
    kgPerHa: number;
    totalKg: number;
    costInr: number;
    source: 'urea' | 'dap' | 'mop' | 'nano-urea' | 'zinc' | 'bio-fertilizer';
}

export interface IrrigationAdvice {
    daysUntilNext: number;           // 0 = today
    litersPerHa?: number;
    hindi: string;
}

export interface PestRisk {
    level: 'low' | 'medium' | 'high';
    pestName: string;
    hindiWarning: string;
    chemicalOption?: string;
    organicOption: string;
}

export interface StressDiagnosis {
    primaryDeficiency: 'Zinc' | 'Nitrogen' | 'Iron' | 'Water' | 'None';
    urgency: 'high' | 'medium' | 'low';
    affectedAreaPercent: number;
    hindiExplanation: string;
}

export interface FinalRecommendation {
    hindiVoiceText: string;          // Full spoken advice
    fertilizers: FertilizerRecommendation[];
    totalCostInr: number;
    irrigation: IrrigationAdvice;
    pestRisk: PestRisk;
    stress: StressDiagnosis;
    expectedYieldIncreasePercent: number;  // e.g., 16.4
    confidenceScore: number;         // 0–100 (for demo)
    generatedAt: string;             // ISO timestamp
}

// ==================== MODEL TRAINING SCHEMA (YOUR DOMAIN) ====================

export interface TrainingSample {
    input: {
        soil: SoilHealthCardRaw;
        satellite: { ndvi: number; ndviDrop: number };
        weather: { rain7d: number; humidity: number };
        crop: string;
    };
    output: {
        actualYieldIncrease: number;
        actualZincApplied: boolean;
    };
}

export interface ModelConfig {
    name: 'stress-detector-v1';
    version: '2025.12.01';
    trainingSamples: number;
    accuracy: number;
    exportedAs: 'rule-based' | 'tflite' | 'onnx';
}