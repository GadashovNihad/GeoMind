# Design Document

## Overview

The Global Sentiment & Opinion Visualizer is a single-page React application that provides an interactive interface for exploring hypothetical global sentiment on sociopolitical topics. The application follows a component-based architecture with clear separation between UI presentation, data generation, and state management. The design prioritizes visual clarity, responsive behavior, and extensibility for future API integration.

## Architecture

The application follows a standard React component hierarchy with unidirectional data flow:

```
App (Root Component)
├── InputSection
│   ├── StatementInput
│   └── AnalyzeButton
├── MapVisualization
│   ├── WorldMap (react-simple-maps)
│   └── CountryTooltip
└── StatisticsPanel
    ├── TopSupporters
    ├── TopOpponents
    └── GlobalConsensus
```

**State Management:**
- Application state will be managed using React's useState hook at the App component level
- State includes: current statement, sentiment data, loading status, and panel visibility
- Props are passed down to child components following React's one-way data flow

**Data Flow:**
1. User enters statement and clicks Analyze
2. App component calls simulateAnalysis function
3. Mock data is generated and stored in state
4. State updates trigger re-renders of Map and Statistics components
5. Map colors and statistics update based on new data

## Components and Interfaces

### App Component
**Responsibility:** Root component managing application state and coordinating child components

**State:**
```typescript
interface AppState {
  statement: string;
  sentimentData: SentimentData | null;
  isAnalyzing: boolean;
  isPanelCollapsed: boolean;
}
```

**Methods:**
- `handleStatementChange(text: string): void` - Updates statement in state
- `handleAnalyze(): void` - Triggers analysis and updates sentiment data
- `togglePanel(): void` - Toggles statistics panel visibility

### InputSection Component
**Responsibility:** Renders input field and analyze button

**Props:**
```typescript
interface InputSectionProps {
  statement: string;
  onStatementChange: (text: string) => void;
  onAnalyze: () => void;
  isAnalyzing: boolean;
}
```

### MapVisualization Component
**Responsibility:** Renders the interactive world map with color-coded countries

**Props:**
```typescript
interface MapVisualizationProps {
  sentimentData: SentimentData | null;
}
```

**Internal State:**
- `hoveredCountry: string | null` - Tracks which country is currently hovered
- `tooltipPosition: { x: number, y: number }` - Tooltip coordinates

**Methods:**
- `getCountryColor(score: number): string` - Maps sentiment score to color
- `handleCountryHover(countryCode: string, event: MouseEvent): void`
- `handleCountryLeave(): void`

### StatisticsPanel Component
**Responsibility:** Displays aggregated sentiment statistics

**Props:**
```typescript
interface StatisticsPanelProps {
  sentimentData: SentimentData | null;
  isCollapsed: boolean;
  onToggle: () => void;
}
```

**Methods:**
- `calculateTopSupporters(): CountryScore[]` - Returns top 3 countries with highest scores
- `calculateTopOpponents(): CountryScore[]` - Returns top 3 countries with lowest scores
- `calculateGlobalConsensus(): number` - Returns average of all sentiment scores

## Data Models

### SentimentData
```typescript
interface SentimentData {
  statement: string;
  timestamp: number;
  countries: Record<string, CountrySentiment>;
}
```

### CountrySentiment
```typescript
interface CountrySentiment {
  countryCode: string;
  countryName: string;
  score: number; // -100 to +100
  rationale: string;
}
```

### CountryScore (for statistics)
```typescript
interface CountryScore {
  countryName: string;
  score: number;
}
```

### Color Mapping
```typescript
interface ColorScale {
  minScore: number;
  maxScore: number;
  color: string;
}

const COLOR_SCALES: ColorScale[] = [
  { minScore: -100, maxScore: -50, color: 'red' },    // Strong disagreement
  { minScore: -49, maxScore: 49, color: 'gray' },     // Neutral
  { minScore: 50, maxScore: 100, color: 'green' }     // Strong agreement
];
```

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*


### Property 1: Input acceptance without limits
*For any* text string of any length, when entered into the statement input field, the Application should accept and display the complete text without truncation or rejection.
**Validates: Requirements 1.2**

### Property 2: Non-empty statements trigger analysis
*For any* non-empty statement string, when the User clicks the Analyze button, the Application should invoke the analysis function and update the sentiment data state.
**Validates: Requirements 1.4**

### Property 3: Color mapping consistency
*For any* sentiment score, the Application should map scores from -100 to -50 to red colors, scores from -49 to +49 to gray colors, and scores from +50 to +100 to green colors.
**Validates: Requirements 2.2, 2.3, 2.4**

### Property 4: Tooltip content completeness
*For any* country with sentiment data, when the User hovers over that country, the tooltip should display the country name, sentiment score, and rationale text.
**Validates: Requirements 3.1, 3.2, 3.3**

### Property 5: Tooltip visibility toggle
*For any* country, hovering over it should display the tooltip, and moving the cursor away should hide the tooltip.
**Validates: Requirements 3.4**

### Property 6: Tooltip positioning
*For any* tooltip display event, the tooltip coordinates should be offset from the cursor position to avoid obscuring the country.
**Validates: Requirements 3.5**

### Property 7: Analysis function country coverage
*For any* statement input, the simulateAnalysis function should return sentiment data containing at least 14 countries.
**Validates: Requirements 4.1**

### Property 8: Generated data validity
*For any* sentiment data generated by the simulateAnalysis function, all sentiment scores should be between -100 and +100 inclusive, and all rationale strings should be non-empty.
**Validates: Requirements 4.2, 4.3**

### Property 9: Analysis randomization
*For any* statement, calling the simulateAnalysis function multiple times should produce different sentiment scores to simulate realistic variation.
**Validates: Requirements 4.4**

### Property 10: Data structure consistency
*For any* output from the simulateAnalysis function, the data should be structured as an object with country codes as keys and CountrySentiment objects as values.
**Validates: Requirements 4.5**

### Property 11: Top supporters identification
*For any* sentiment data set, the top supporters list should contain the three countries with the highest sentiment scores in descending order.
**Validates: Requirements 5.3**

### Property 12: Top opponents identification
*For any* sentiment data set, the top opponents list should contain the three countries with the lowest (most negative) sentiment scores in ascending order.
**Validates: Requirements 5.4**

### Property 13: Global consensus calculation
*For any* sentiment data set, the global consensus score should equal the arithmetic mean of all country sentiment scores.
**Validates: Requirements 5.5**

## Error Handling

### Input Validation
- Empty statement submissions should be prevented at the UI level
- The Analyze button should be disabled or show visual feedback when the input is empty
- No error messages are needed for empty input as it's a preventive measure

### Data Generation Errors
- If simulateAnalysis fails to generate data, the application should maintain the previous state
- A user-friendly message should appear: "Unable to analyze statement. Please try again."
- The loading state should be cleared to allow retry

### Map Rendering Errors
- If geoJSON data fails to load, display a fallback message: "Map unavailable"
- Countries without sentiment data should render in a default neutral color
- Missing country data should not crash the application

### Responsive Layout Errors
- If viewport dimensions cannot be determined, default to desktop layout
- Panel collapse/expand should fail gracefully if state updates fail

## Testing Strategy

### Unit Testing
The application will use Vitest as the testing framework (compatible with Vite) along with React Testing Library for component testing.

**Unit Test Coverage:**
- Input validation: Test that empty inputs prevent analysis
- Color mapping function: Test specific score-to-color mappings at boundaries (-100, -50, -49, 0, 49, 50, 100)
- Statistics calculations: Test top supporters/opponents with known data sets
- Component rendering: Test that key UI elements render correctly
- Event handlers: Test button clicks and hover interactions

**Example Unit Tests:**
- Test that a score of -75 returns a red color
- Test that a score of 0 returns a gray color
- Test that a score of 85 returns a green color
- Test that calculateTopSupporters returns exactly 3 countries
- Test that empty input disables the Analyze button

### Property-Based Testing
The application will use fast-check library for property-based testing in JavaScript/TypeScript.

**Property Test Configuration:**
- Each property test should run a minimum of 100 iterations
- Tests should use appropriate generators for different data types (strings, numbers in ranges, objects)
- Each property test must include a comment tag referencing the design document property

**Property Test Coverage:**
- Generate random strings of varying lengths to test input acceptance (Property 1)
- Generate random non-empty strings to test analysis triggering (Property 2)
- Generate random scores across all ranges to test color mapping (Property 3)
- Generate random country data to test tooltip content (Property 4)
- Generate random sentiment data sets to test statistics calculations (Properties 11, 12, 13)
- Generate random scores to test data validity constraints (Property 8)

**Test Tag Format:**
Each property-based test must include this comment:
```javascript
// Feature: sentiment-map-visualizer, Property X: [property description]
```

### Integration Testing
- Test the complete flow: input statement → analyze → map updates → statistics update
- Test responsive behavior by simulating viewport size changes
- Test tooltip interactions across multiple countries

### Manual Testing Checklist
- Visual verification of color gradients on the map
- Responsive layout on actual mobile and desktop devices
- Tooltip positioning and readability
- Panel collapse/expand animations
- Zoom functionality on the map

## Implementation Notes

### React Simple Maps Configuration
- Use the `world-110m.json` topology from the topojson library
- Configure projection to use `geoMercator` for standard world view
- Enable zoom with min scale 1 and max scale 8

### Tailwind CSS Setup
- Configure Tailwind with custom color scales for sentiment visualization
- Use Tailwind's responsive utilities for mobile/desktop layouts
- Leverage Tailwind's transition utilities for smooth interactions

### Color Gradient Implementation
The color mapping should use a linear interpolation within each range:
- Red range: `rgb(220, 38, 38)` to `rgb(153, 27, 27)` for scores -100 to -50
- Gray range: `rgb(156, 163, 175)` to `rgb(107, 114, 128)` for scores -49 to +49
- Green range: `rgb(34, 197, 94)` to `rgb(21, 128, 61)` for scores +50 to +100

### Mock Data Generation Strategy
The simulateAnalysis function should:
1. Accept a statement string as input
2. Use a seeded random number generator based on statement + timestamp for variation
3. Generate scores with realistic distribution (more neutral scores, fewer extreme scores)
4. Create contextual rationales using template strings with country-specific considerations
5. Return data for these country codes: US, CN, RU, GB, FR, DE, TR, AZ, IR, JP, BR, IN, CA, AU

### State Management Considerations
- Use React's useState for local component state
- Consider useReducer if state management becomes complex
- Memoize expensive calculations (color mapping, statistics) using useMemo
- Debounce input changes if performance issues arise

### Future API Integration
The design supports future API integration by:
- Isolating data generation in the simulateAnalysis function
- Using a consistent SentimentData interface
- Allowing async/await pattern for API calls
- Supporting loading states during analysis

The simulateAnalysis function can be replaced with an API call without changing component interfaces:
```typescript
// Current: const data = simulateAnalysis(statement);
// Future: const data = await fetchSentimentAnalysis(statement);
```
