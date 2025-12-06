import type { SentimentData, CountrySentiment } from '../types';

// Major countries to include in analysis
const MAJOR_COUNTRIES = [
  { code: 'USA', name: 'United States' },
  { code: 'CHN', name: 'China' },
  { code: 'RUS', name: 'Russia' },
  { code: 'GBR', name: 'United Kingdom' },
  { code: 'FRA', name: 'France' },
  { code: 'DEU', name: 'Germany' },
  { code: 'TUR', name: 'Turkey' },
  { code: 'AZE', name: 'Azerbaijan' },
  { code: 'IRN', name: 'Iran' },
  { code: 'JPN', name: 'Japan' },
  { code: 'BRA', name: 'Brazil' },
  { code: 'IND', name: 'India' },
  { code: 'CAN', name: 'Canada' },
  { code: 'AUS', name: 'Australia' },
];

// Rationale templates for generating contextual explanations
const RATIONALE_TEMPLATES = [
  'Strong cultural alignment with this perspective',
  'Historical policy positions support this view',
  'Current political climate favors this stance',
  'Economic interests align with this position',
  'Public opinion trends indicate support',
  'Government policy reflects this viewpoint',
  'Social values tend toward this perspective',
  'Regional dynamics influence this position',
  'International relations shape this stance',
  'Domestic priorities align with this view',
  'Traditional values inform this perspective',
  'Progressive movements support this position',
  'Conservative elements favor this stance',
  'Neutral position due to diverse opinions',
  'Mixed sentiment across different regions',
];

/**
 * Generates mock sentiment analysis data for a given statement
 * Uses timestamp-based randomization to ensure varied results
 */
export function simulateAnalysis(statement: string): SentimentData {
  const timestamp = Date.now();
  const countries: Record<string, CountrySentiment> = {};
  
  // Use statement and timestamp to seed randomization
  const seed = statement.length + timestamp;
  
  MAJOR_COUNTRIES.forEach((country, index) => {
    // Generate pseudo-random score with realistic distribution
    // More scores cluster around neutral, fewer at extremes
    const random1 = Math.sin(seed + index * 1000) * 10000;
    const random2 = Math.cos(seed + index * 2000) * 10000;
    const normalizedRandom = (random1 % 1 + random2 % 1) / 2;
    
    // Create bell curve distribution centered around 0
    const bellCurve = (normalizedRandom - 0.5) * 2;
    const score = Math.round(bellCurve * 100);
    
    // Clamp to valid range
    const clampedScore = Math.max(-100, Math.min(100, score));
    
    // Select rationale based on score
    const rationaleIndex = Math.abs(Math.floor((random1 * 1000) % RATIONALE_TEMPLATES.length));
    const rationale = RATIONALE_TEMPLATES[rationaleIndex];
    
    countries[country.code] = {
      countryCode: country.code,
      countryName: country.name,
      score: clampedScore,
      rationale,
    };
  });
  
  return {
    statement,
    timestamp,
    countries,
  };
}
