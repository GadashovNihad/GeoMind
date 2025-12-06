# Implementation Plan

- [x] 1. Initialize project with Vite, React, and dependencies





  - Create new Vite + React + TypeScript project
  - Install dependencies: react-simple-maps, topojson-client, lucide-react, tailwindcss
  - Install dev dependencies: vitest, @testing-library/react, @testing-library/jest-dom, fast-check
  - Configure Tailwind CSS with custom color scales for sentiment visualization
  - Set up Vitest configuration for testing
  - _Requirements: 7.1, 7.2, 7.3, 7.4, 7.5_

- [x] 2. Create data models and mock data generation


  - Define TypeScript interfaces: SentimentData, CountrySentiment, CountryScore
  - Implement simulateAnalysis function with randomized score generation
  - Ensure function returns data for 14 major countries (US, CN, RU, GB, FR, DE, TR, AZ, IR, JP, BR, IN, CA, AU)
  - Add realistic rationale text generation using templates
  - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5_

- [ ]* 2.1 Write property test for analysis function country coverage
  - **Property 7: Analysis function country coverage**
  - **Validates: Requirements 4.1**

- [ ]* 2.2 Write property test for generated data validity
  - **Property 8: Generated data validity**
  - **Validates: Requirements 4.2, 4.3**

- [ ]* 2.3 Write property test for analysis randomization
  - **Property 9: Analysis randomization**
  - **Validates: Requirements 4.4**

- [ ]* 2.4 Write property test for data structure consistency
  - **Property 10: Data structure consistency**
  - **Validates: Requirements 4.5**


- [x] 3. Implement color mapping utility

  - Create getCountryColor function that maps sentiment scores to colors
  - Implement linear interpolation for red range (-100 to -50)
  - Implement linear interpolation for gray range (-49 to +49)
  - Implement linear interpolation for green range (+50 to +100)
  - _Requirements: 2.2, 2.3, 2.4_

- [ ]* 3.1 Write property test for color mapping consistency
  - **Property 3: Color mapping consistency**
  - **Validates: Requirements 2.2, 2.3, 2.4**

- [ ]* 3.2 Write unit tests for color mapping boundaries
  - Test specific scores at boundaries: -100, -50, -49, 0, 49, 50, 100
  - _Requirements: 2.2, 2.3, 2.4_

- [x] 4. Build InputSection component


  - Create StatementInput component with text input field
  - Create AnalyzeButton component
  - Implement input change handler
  - Implement analyze button click handler
  - Add validation to prevent empty statement submission
  - Style components with Tailwind CSS
  - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5_

- [ ]* 4.1 Write property test for input acceptance
  - **Property 1: Input acceptance without limits**
  - **Validates: Requirements 1.2**

- [ ]* 4.2 Write property test for non-empty analysis trigger
  - **Property 2: Non-empty statements trigger analysis**
  - **Validates: Requirements 1.4**

- [ ]* 4.3 Write unit tests for input validation
  - Test that empty input prevents analysis
  - Test that Analyze button is disabled with empty input
  - _Requirements: 1.5_



- [x] 5. Build MapVisualization component with react-simple-maps

  - Set up ComposableMap with world-110m topology
  - Configure geoMercator projection
  - Implement Geography components for each country
  - Apply color mapping based on sentiment scores
  - Add zoom functionality (min scale 1, max scale 8)
  - Ensure all 14 major countries render correctly
  - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5_

- [ ]* 5.1 Write unit test for major countries rendering
  - Test that all 14 specified countries appear in the map
  - _Requirements: 2.1_

- [x] 6. Implement tooltip functionality


  - Create CountryTooltip component
  - Add hover event handlers to Geography components
  - Track hovered country and tooltip position in state
  - Display country name, sentiment score, and rationale in tooltip
  - Position tooltip near cursor without obscuring country
  - Hide tooltip when cursor leaves country
  - Style tooltip with Tailwind CSS
  - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5_

- [ ]* 6.1 Write property test for tooltip content completeness
  - **Property 4: Tooltip content completeness**
  - **Validates: Requirements 3.1, 3.2, 3.3**

- [ ]* 6.2 Write property test for tooltip visibility toggle
  - **Property 5: Tooltip visibility toggle**
  - **Validates: Requirements 3.4**

- [ ]* 6.3 Write property test for tooltip positioning
  - **Property 6: Tooltip positioning**
  - **Validates: Requirements 3.5**



- [ ] 7. Build StatisticsPanel component
  - Create panel container with collapse/expand functionality
  - Implement calculateTopSupporters function (top 3 highest scores)
  - Implement calculateTopOpponents function (top 3 lowest scores)
  - Implement calculateGlobalConsensus function (average of all scores)
  - Create TopSupporters display component
  - Create TopOpponents display component
  - Create GlobalConsensus progress bar component
  - Add lucide-react icons for visual enhancement
  - Style panel with Tailwind CSS
  - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5, 5.6_

- [ ]* 7.1 Write property test for top supporters identification
  - **Property 11: Top supporters identification**
  - **Validates: Requirements 5.3**

- [ ]* 7.2 Write property test for top opponents identification
  - **Property 12: Top opponents identification**
  - **Validates: Requirements 5.4**

- [ ]* 7.3 Write property test for global consensus calculation
  - **Property 13: Global consensus calculation**
  - **Validates: Requirements 5.5**

- [ ]* 7.4 Write unit tests for statistics calculations
  - Test calculateTopSupporters returns exactly 3 countries
  - Test calculateTopOpponents returns exactly 3 countries
  - Test edge cases with fewer than 3 countries
  - _Requirements: 5.3, 5.4_



- [ ] 8. Implement responsive layout
  - Configure desktop layout with map taking majority of space
  - Position StatisticsPanel on the side for desktop
  - Implement mobile layout with panel at bottom
  - Add viewport size detection using window resize listener
  - Ensure layout adjusts without page reload
  - Add panel collapse/expand toggle button
  - Style responsive breakpoints with Tailwind CSS
  - _Requirements: 6.1, 6.2, 6.3, 6.4, 6.5_

- [ ]* 8.1 Write unit tests for responsive behavior
  - Test desktop layout positioning
  - Test mobile layout positioning
  - Test panel collapse/expand functionality
  - _Requirements: 6.1, 6.2, 6.3, 6.4_



- [ ] 9. Build App component and integrate all pieces
  - Create App component with state management
  - Integrate InputSection, MapVisualization, and StatisticsPanel
  - Implement handleStatementChange method
  - Implement handleAnalyze method with loading state
  - Implement togglePanel method
  - Add error handling for data generation failures
  - Wire up all component props and event handlers
  - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 2.1, 3.1, 5.1_

- [ ]* 9.1 Write integration test for complete flow
  - Test: input statement → analyze → map updates → statistics update
  - _Requirements: 1.4, 2.1, 5.1_

- [ ] 10. Add error handling and loading states
  - Display loading indicator during analysis
  - Show error message if simulateAnalysis fails
  - Handle missing country data gracefully (default neutral color)
  - Add fallback message if map fails to load
  - Ensure application doesn't crash on errors
  - _Requirements: 4.1, 2.1_

- [ ] 11. Polish UI and add final touches
  - Refine color gradients for visual appeal
  - Add smooth transitions for hover effects
  - Optimize tooltip positioning algorithm
  - Add subtle animations for panel collapse/expand
  - Ensure consistent spacing and typography
  - Test and refine mobile experience
  - _Requirements: 3.5, 6.1, 6.2, 6.3_

- [ ] 12. Final checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.
