
import { PlantStage } from './types';

export const APP_NAME = "EduBloom";

export const PLANT_GROWTH_STAGES_DETAILS = {
  [PlantStage.Seedling]: { icon: '🌱', description: 'A tiny seedling, full of potential.' },
  [PlantStage.Sprout]: { icon: '🌿', description: 'A small sprout, reaching for the sun.' },
  [PlantStage.SmallPlant]: { icon: '🌳', description: 'A young plant, growing stronger.' },
  [PlantStage.FloweringPlant]: { icon: '🌸', description: 'A beautiful plant, starting to flower.' },
  [PlantStage.FruitingPlant]: { icon: '🍓', description: 'A mature plant, bearing delicious fruit.' },
  [PlantStage.RainbowFruitingPlant]: { icon: '🌈🍓', description: 'An extraordinary plant, with vibrant rainbow fruits!' },
};

export const GEMINI_TEXT_MODEL = "gemini-2.5-flash-preview-04-17";
// For safety, API key is handled by environment variable process.env.API_KEY
// export const API_KEY = "YOUR_API_KEY_HERE"; // DO NOT HARDCODE
