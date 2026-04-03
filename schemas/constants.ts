// src/constants/AppConstants.ts
export const CROPS = [
    'rice', 'wheat', 'maize', 'cotton', 'sugarcane', 'soybean', 'groundnut'
] as const;

export const NDVI_THRESHOLDS = {
    healthy: 0.60,
    warning: 0.55,
    critical: 0.45,
    dropCritical: 12,     // % drop in 15 days
    dropWarning: 8,
} as const;

export const HINDI_VOICE_SPEED = 0.9;