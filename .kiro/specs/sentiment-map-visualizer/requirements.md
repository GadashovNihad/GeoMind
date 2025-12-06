# Requirements Document

## Introduction

The Global Sentiment & Opinion Visualizer is an interactive React-based web application that allows users to input sociopolitical statements and visualize how different countries would likely agree or disagree with those statements on a world map. The application uses color-coded gradients to represent sentiment scores and provides detailed statistics about global consensus.

## Glossary

- **Application**: The Global Sentiment & Opinion Visualizer web application
- **User**: A person interacting with the Application through a web browser
- **Statement**: A sociopolitical text input provided by the User (e.g., "Universal Basic Income is necessary")
- **Sentiment Score**: A numerical value ranging from -100 (Strongly Disagree) to +100 (Strongly Agree) representing a country's position
- **World Map**: An interactive geographic visualization component displaying countries
- **Tooltip**: A temporary information overlay that appears when the User hovers over a country
- **Statistics Panel**: A UI component displaying aggregated sentiment data
- **Analysis Function**: The simulateAnalysis function that generates mock sentiment data
- **Color Gradient**: A visual scale mapping Sentiment Scores to colors (red for disagreement, gray for neutral, green for agreement)

## Requirements

### Requirement 1

**User Story:** As a User, I want to input a sociopolitical statement, so that I can explore how different countries might respond to it.

#### Acceptance Criteria

1. WHEN the Application loads THEN the Application SHALL display a prominent text input field for statement entry
2. WHEN the User types into the input field THEN the Application SHALL accept and display the text without character limits
3. WHEN the User views the input section THEN the Application SHALL display an "Analyze" button adjacent to the input field
4. WHEN the User clicks the "Analyze" button with a non-empty statement THEN the Application SHALL trigger the analysis process
5. WHEN the User clicks the "Analyze" button with an empty statement THEN the Application SHALL prevent the analysis and maintain the current state

### Requirement 2

**User Story:** As a User, I want to see a color-coded world map, so that I can quickly understand geographic patterns in sentiment.

#### Acceptance Criteria

1. WHEN the Application displays the World Map THEN the Application SHALL render all major countries including US, CN, RU, GB, FR, DE, TR, AZ, IR, JP, BR, IN, CA, and AU
2. WHEN a country has a Sentiment Score between -100 and -50 THEN the Application SHALL color that country in shades of red
3. WHEN a country has a Sentiment Score between -49 and +49 THEN the Application SHALL color that country in shades of gray
4. WHEN a country has a Sentiment Score between +50 and +100 THEN the Application SHALL color that country in shades of green
5. WHEN the User interacts with the World Map THEN the Application SHALL support zoom functionality

### Requirement 3

**User Story:** As a User, I want to hover over countries on the map, so that I can see detailed sentiment information for each country.

#### Acceptance Criteria

1. WHEN the User hovers over a country THEN the Application SHALL display a Tooltip containing the country name
2. WHEN the User hovers over a country THEN the Application SHALL display the Sentiment Score in the Tooltip
3. WHEN the User hovers over a country THEN the Application SHALL display a one-sentence rationale in the Tooltip
4. WHEN the User moves the cursor away from a country THEN the Application SHALL hide the Tooltip
5. WHEN the Tooltip is displayed THEN the Application SHALL position it near the cursor without obscuring the country

### Requirement 4

**User Story:** As a User, I want the application to generate mock sentiment data, so that I can see how the visualization works before connecting to a real API.

#### Acceptance Criteria

1. WHEN the Analysis Function is invoked with a Statement THEN the Analysis Function SHALL return sentiment data for at least 14 major countries
2. WHEN the Analysis Function generates data THEN the Analysis Function SHALL include a Sentiment Score between -100 and +100 for each country
3. WHEN the Analysis Function generates data THEN the Analysis Function SHALL include a one-sentence rationale for each country
4. WHEN the Analysis Function is called multiple times with the same Statement THEN the Analysis Function SHALL produce varied results to simulate realistic data
5. WHEN the Analysis Function returns data THEN the data SHALL be structured as a JSON object with country codes as keys

### Requirement 5

**User Story:** As a User, I want to see aggregated statistics, so that I can understand overall global sentiment patterns.

#### Acceptance Criteria

1. WHEN sentiment data is available THEN the Application SHALL display a Statistics Panel showing top supporters
2. WHEN sentiment data is available THEN the Application SHALL display a Statistics Panel showing top opponents
3. WHEN calculating top supporters THEN the Application SHALL identify and display the three countries with the highest positive Sentiment Scores
4. WHEN calculating top opponents THEN the Application SHALL identify and display the three countries with the highest negative Sentiment Scores
5. WHEN sentiment data is available THEN the Application SHALL calculate and display a Global Consensus score as the average of all Sentiment Scores
6. WHEN displaying the Global Consensus THEN the Application SHALL render it as a visual progress bar or percentage indicator

### Requirement 6

**User Story:** As a User, I want the application to work well on different screen sizes, so that I can use it on desktop and mobile devices.

#### Acceptance Criteria

1. WHEN the Application is viewed on a desktop screen THEN the Application SHALL allocate the majority of screen space to the World Map
2. WHEN the Application is viewed on a desktop screen THEN the Application SHALL position the Statistics Panel on the side of the World Map
3. WHEN the Application is viewed on a mobile screen THEN the Application SHALL reposition the Statistics Panel to the bottom of the World Map
4. WHEN the User interacts with the Statistics Panel THEN the Application SHALL support collapsing or expanding the panel
5. WHEN the viewport size changes THEN the Application SHALL adjust the layout without requiring a page reload

### Requirement 7

**User Story:** As a developer, I want the application built with modern React tooling, so that it is maintainable and performant.

#### Acceptance Criteria

1. WHEN the Application is initialized THEN the Application SHALL use Vite as the build tool and development server
2. WHEN styling components THEN the Application SHALL use Tailwind CSS for all visual styling
3. WHEN rendering the World Map THEN the Application SHALL use the react-simple-maps library with standard world geoJSON data
4. WHEN displaying icons THEN the Application SHALL use the lucide-react icon library
5. WHEN rendering charts or visual indicators THEN the Application SHALL use recharts or CSS-based visualizations
