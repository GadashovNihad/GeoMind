// Core data types for the sentiment visualizer

export interface CountrySentiment {
  countryCode: string;
  countryName: string;
  score: number; // -100 to +100
  rationale: string;
}

export interface SentimentData {
  statement: string;
  timestamp: number;
  countries: Record<string, CountrySentiment>;
}

export interface CountryScore {
  countryName: string;
  score: number;
}

export interface ColorScale {
  minScore: number;
  maxScore: number;
  color: string;
}
