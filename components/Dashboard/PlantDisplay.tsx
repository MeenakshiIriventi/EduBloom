
import React from 'react';
import { Plant, PlantStage } from '../../types';
import { PLANT_GROWTH_STAGES_DETAILS } from '../../constants';
import Card from '../common/Card';

interface PlantDisplayProps {
  plant: Plant;
}

// Simple SVG representations for plant stages
const PlantVisual: React.FC<{ stage: PlantStage; level: number }> = ({ stage, level }: { stage: PlantStage; level: number }) => {
  const stageDetails = PLANT_GROWTH_STAGES_DETAILS[stage];
  let scale = 1 + (level -1) * 0.05; // Base scale on level
  if (scale < 1) scale = 1;
  if (scale > 2) scale = 2;

  const baseSize = 100; // Base size for viewBox for easier scaling
  const plantColor = stage === PlantStage.RainbowFruitingPlant ? "url(#rainbowGradient)" : "fill-emerald-500";
  
  // Define a gradient for the rainbow plant
  const RainbowGradient = () => (
    <svg width="0" height="0">
      <defs>
        <linearGradient id="rainbowGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" style={{ stopColor: 'red', stopOpacity: 1 }} />
          <stop offset="20%" style={{ stopColor: 'orange', stopOpacity: 1 }} />
          <stop offset="40%" style={{ stopColor: 'yellow', stopOpacity: 1 }} />
          <stop offset="60%" style={{ stopColor: 'green', stopOpacity: 1 }} />
          <stop offset="80%" style={{ stopColor: 'blue', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: 'purple', stopOpacity: 1 }} />
        </linearGradient>
      </defs>
    </svg>
  );

  return (
    <div className="flex flex-col items-center justify-center p-4 h-full">
      <RainbowGradient />
      <svg 
        viewBox={`0 0 ${baseSize} ${baseSize}`} 
        width={baseSize * scale * 1.5} // Adjust visual size
        height={baseSize * scale * 1.5} 
        className="transition-transform duration-500 ease-in-out"
      >
        {/* Pot */}
        <rect x={baseSize * 0.3} y={baseSize * 0.7} width={baseSize * 0.4} height={baseSize * 0.25} rx="5" className="fill-orange-400" />
        <rect x={baseSize * 0.25} y={baseSize * 0.7} width={baseSize * 0.5} height={baseSize * 0.05} rx="2" className="fill-amber-600" />

        {/* Basic Plant shapes based on stage */}
        {stage === PlantStage.Seedling && (
          <path d={`M${baseSize*0.5} ${baseSize*0.7} Q ${baseSize*0.45} ${baseSize*0.6} ${baseSize*0.5} ${baseSize*0.5} Q ${baseSize*0.55} ${baseSize*0.6} ${baseSize*0.5} ${baseSize*0.7} Z`} className={plantColor} />
        )}
        {stage === PlantStage.Sprout && (
          <>
            <line x1={baseSize*0.5} y1={baseSize*0.7} x2={baseSize*0.5} y2={baseSize*0.4} strokeWidth="3" className="stroke-emerald-600"/>
            <ellipse cx={baseSize*0.45} cy={baseSize*0.4} rx={baseSize*0.08} ry={baseSize*0.12} transform={`rotate(-30 ${baseSize*0.45} ${baseSize*0.4})`} className={plantColor}/>
            <ellipse cx={baseSize*0.55} cy={baseSize*0.4} rx={baseSize*0.08} ry={baseSize*0.12} transform={`rotate(30 ${baseSize*0.55} ${baseSize*0.4})`} className={plantColor}/>
            {/* Leaf growing plug */}
            <ellipse cx={baseSize*0.5} cy={baseSize*0.3} rx={baseSize*0.05} ry={baseSize*0.1} className="fill-green-400 animate-growLeaf" />
          </>
        )}
        {(stage === PlantStage.SmallPlant || stage === PlantStage.FloweringPlant || stage === PlantStage.FruitingPlant || stage === PlantStage.RainbowFruitingPlant) && (
          <>
            <line x1={baseSize*0.5} y1={baseSize*0.7} x2={baseSize*0.5} y2={baseSize*0.2} strokeWidth={baseSize*0.05} className="stroke-emerald-700" rx="3"/>
            <circle cx={baseSize*0.5} cy={baseSize*0.25} r={baseSize*0.2} className={plantColor} /> 
            <circle cx={baseSize*0.35} cy={baseSize*0.3} r={baseSize*0.15} className={plantColor} />
            <circle cx={baseSize*0.65} cy={baseSize*0.3} r={baseSize*0.15} className={plantColor} />
          </>
        )}
        {stage === PlantStage.FloweringPlant && (
          <>
            <circle cx={baseSize*0.4} cy={baseSize*0.15} r={baseSize*0.05} fill="pink" />
            <circle cx={baseSize*0.6} cy={baseSize*0.15} r={baseSize*0.05} fill="pink" />
            <circle cx={baseSize*0.5} cy={baseSize*0.05} r={baseSize*0.05} fill="pink" />
          </>
        )}
        {(stage === PlantStage.FruitingPlant || stage === PlantStage.RainbowFruitingPlant) && (
          <>
            <circle cx={baseSize*0.4} cy={baseSize*0.15} r={baseSize*0.06} className={stage === PlantStage.RainbowFruitingPlant ? plantColor : "fill-red-500"} />
            <circle cx={baseSize*0.6} cy={baseSize*0.15} r={baseSize*0.06} className={stage === PlantStage.RainbowFruitingPlant ? plantColor : "fill-red-500"}/>
            <circle cx={baseSize*0.5} cy={baseSize*0.05} r={baseSize*0.06} className={stage === PlantStage.RainbowFruitingPlant ? plantColor : "fill-red-500"}/>
          </>
        )}
      </svg>
      <p className="mt-4 text-2xl font-semibold text-emerald-700">{stageDetails.icon} {stage}</p>
      <p className="text-gray-600 text-center">{stageDetails.description}</p>
    </div>
  );
};

const PlantDisplay: React.FC<PlantDisplayProps> = ({ plant }: PlantDisplayProps) => {
  return (
    <Card className="flex flex-col items-center justify-between min-h-[400px]">
      <div className="w-full">
        <h3 className="text-2xl font-semibold text-center text-emerald-700 mb-4">Your EduBloom Plant</h3>
        <PlantVisual stage={plant.stage} level={plant.level} />
      </div>
      <div className="w-full mt-6 p-4 border-t border-gray-200">
        <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
            <div><span className="font-medium">Water:</span> {plant.waterLevel}%</div>
            <div><span className="font-medium">Fertilizer:</span> {plant.fertilizerLevel}%</div>
            <div><span className="font-medium">Sunlight:</span> {plant.sunlightHours} hrs</div>
            <div><span className="font-medium">Consistency:</span> {plant.consistencyScore}/100</div>
        </div>
      </div>
    </Card>
  );
};

export default PlantDisplay;