
import { Plant, PlantStage } from '../types';

export const initialPlantState: Plant = {
  stage: PlantStage.Seedling,
  level: 1,
  waterLevel: 50,
  fertilizerLevel: 20,
  sunlightHours: 0,
  focusStreak: 0,
  timelyAssignments: 0,
  punctualAttendance: 0,
  consistencyScore: 50,
};

// Actions
export const waterPlantAction = (plant: Plant): Plant => {
  return { ...plant, waterLevel: Math.min(100, plant.waterLevel + 20) };
};

export const fertilizePlantAction = (plant: Plant): Plant => {
  return { ...plant, fertilizerLevel: Math.min(100, plant.fertilizerLevel + 15) };
};

// Growth Logic - This is a simplified example
export const checkPlantGrowth = (plant: Plant): Plant => {
  let newPlant = { ...plant };
  let needsLevelUp = false;

  // Level up based on combined stats (simplified)
  const growthScore = plant.waterLevel + plant.fertilizerLevel + plant.sunlightHours + plant.focusStreak*5 + plant.timelyAssignments*10 + plant.consistencyScore;

  if (plant.level < 10 && growthScore > plant.level * 200) { // Arbitrary threshold for leveling up
    newPlant.level += 1;
    needsLevelUp = true;
    // Reset some stats partially on level up to encourage continued effort
    newPlant.waterLevel = Math.max(30, newPlant.waterLevel - 20);
    newPlant.fertilizerLevel = Math.max(10, newPlant.fertilizerLevel - 10);
  }
  
  // Stage progression based on level
  if (needsLevelUp) {
    if (newPlant.level >= 2 && newPlant.stage === PlantStage.Seedling) newPlant.stage = PlantStage.Sprout;
    else if (newPlant.level >= 4 && newPlant.stage === PlantStage.Sprout) newPlant.stage = PlantStage.SmallPlant;
    else if (newPlant.level >= 6 && newPlant.stage === PlantStage.SmallPlant && plant.focusStreak >= 3) newPlant.stage = PlantStage.FloweringPlant; // Focus for flowers
    else if (newPlant.level >= 8 && newPlant.stage === PlantStage.FloweringPlant && plant.consistencyScore >= 70) newPlant.stage = PlantStage.FruitingPlant; // Consistency for fruits
    else if (newPlant.level >= 10 && newPlant.stage === PlantStage.FruitingPlant && plant.timelyAssignments >= 5 && plant.punctualAttendance >= 5) newPlant.stage = PlantStage.RainbowFruitingPlant; // Timeliness & punctuality for rainbow
  }


  // Daily decay (conceptual - would be run by a cron or on app load)
  // newPlant.waterLevel = Math.max(0, newPlant.waterLevel - 2);
  // newPlant.fertilizerLevel = Math.max(0, newPlant.fertilizerLevel - 1);

  return newPlant;
};
