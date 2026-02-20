# Implementation Plan: DM-Home React Conversion

## Overview

This implementation plan breaks down the conversion of the DM-Home website from vanilla HTML/CSS/JavaScript to React.js with Tailwind CSS into discrete, incremental tasks. Each task builds on previous work, with testing integrated throughout to catch issues early. The plan ensures all academic requirements are met for full marks (10/10).

## Tasks

- [ ] 1. Project setup and configuration
  - Initialize React project using Create React App or Vite
  - Install and configure Tailwind CSS
  - Set up folder structure (components/, hooks/, data/, utils/)
  - Install testing dependencies (@testing-library/react, @testing-library/user-event, @fast-check/jest)
  - Create basic App.jsx with placeholder content
  - Verify project runs with `npm start`
  - _Requirements: 7.1, 7.2, 7.3, 7.4_

- [ ] 2. Create data files and static content
  - Create src/data/navigation.js with menu items array
  - Create src/data/collections.js with collection items (6 items with id, title, image, description, link)
  - Create src/data/brands.js with brand items (logos and links)
  - Create src/data/projects.js with project items (6 items with id, title, image, category, description)
  - Create src/data/stats.js with statistics data (4 stats with value, label, suffix)
  - _Requirements: 2.2, 2.3_

- [ ] 3. Implement custom hooks
  - [ ] 3.1 Create useScrollPosition hook
    - Implement throttled scroll event listener
    - Track scrollY and scrollDirection ('up' | 'down')
    - Clean up listener on unmount
    - _Requirements: 5.1_
  
  - [ ]* 3.2 Write property test for useScrollPosition
    - **Property 6: Scroll-Triggered State Updates**
    - **Validates: Requirements 5.1**
  
  - [ ] 3.3 Create useIntersectionObserver hook
    - Implement IntersectionObserver with configurable threshold
    - Return ref, isVisible, and hasBeenVisible states
    - Include fallback for browsers without IntersectionObserver support
    - _Requirements: 5.3, 5.4_
  
  - [ ]* 3.4 Write property test for useIntersectionObserver
    - **Property 7: Intersection Observer Visibility**
    - **Validates: Requirements 5.3, 5.4**
  
  - [ ] 3.5 Create useLocalStorage hook
    - Implement localStorage read on mount with error handling
    - Sync state updates to localStorage
    - Handle JSON serialization/deserialization
    - Graceful fallback if localStorage unavailable
    - _Requirements: 3.6_
  
  - [ ]* 3.6 Write property test for useLocalStorage
    - **Property 5: LocalStorage Persistence Round-Trip**
    - **Validates: Requirements 3.6**
  
  - [ ] 3.7 Create useCountUp hook
    - Implement number animation using requestAnimationFrame
    - Accept start, end, duration, and trigger parameters
    - Apply easing function for natural motion
    - _Requirements: 5.4_
  
  - [ ]* 3.8 Write unit tests for useCountUp
    - Test counter reaches target value
    - Test counter only runs when triggered
    - _Requirements: 5.4_

- [ ] 4. Build Header component with navigation
  - [ ] 4.1 Create Header component structure
    - Implement Header.jsx with logo, Navigation, and MobileMenuButton
    - Accept menuItems, activeSection, mobileMenuOpen, onToggleMobileMenu, onNavigate as props
    - Implement scroll-based state (scrolled, visible) using useScrollPosition hook
    - Apply Tailwind classes for layout and responsive design
    - _Requirements: 1.2, 2.3, 5.1_
  
  - [ ]* 4.2 Write property test for Header navigation rendering
    - **Property 1: Component Rendering with Props**
    - **Validates: Requirements 2.3**
  
  - [ ] 4.3 Implement navbar scroll effects
    - Show/hide navbar based on scroll direction
    - Change background opacity when scrolled past threshold
    - Highlight active section based on activeSection prop
    - _Requirements: 5.1_
  
  - [ ]* 4.4 Write unit tests for Header
    - Test navbar visibility toggles on scroll direction change
    - Test active section highlighting
    - Test mobile menu button click
    - _Requirements: 5.1, 3.5_

- [ ] 5. Build Hero component with parallax
  - [ ] 5.1 Create Hero component
    - Accept title, subtitle, backgroundImage, ctaText, onCtaClick as props
    - Implement parallax effect using scroll position and transform
    - Create ScrollIndicator sub-component with animation
    - Apply Tailwind classes for responsive layout
    - _Requirements: 1.3, 5.2, 5.6_
  
  - [ ]* 5.2 Write property test for parallax calculation
    - **Property 6: Scroll-Triggered State Updates**
    - **Validates: Requirements 5.2**
  
  - [ ]* 5.3 Write unit tests for Hero
    - Test Hero renders with provided props
    - Test CTA button click triggers callback
    - Test ScrollIndicator displays on mount
    - _Requirements: 1.3, 5.5, 5.6_

- [ ] 6. Build reusable CardList and card components
  - [ ] 6.1 Create CardList component
    - Accept items array and CardComponent as props
    - Render responsive grid using Tailwind (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)
    - Map over items and render CardComponent for each
    - _Requirements: 1.4, 2.2_
  
  - [ ]* 6.2 Write property test for CardList rendering
    - **Property 1: Component Rendering with Props**
    - **Validates: Requirements 2.2**
  
  - [ ] 6.3 Create CollectionCard component
    - Accept title, image, description, link, onCardClick as props
    - Implement fade-in animation using useIntersectionObserver
    - Implement hover state with scale and shadow effects
    - Handle card click to trigger onCardClick callback
    - _Requirements: 5.3, 5.8_
  
  - [ ]* 6.4 Write property test for hover state
    - **Property 10: Hover State Changes**
    - **Validates: Requirements 5.8**
  
  - [ ]* 6.5 Write unit tests for CollectionCard
    - Test card renders with all props
    - Test fade-in triggers when visible
    - Test click handler called with title
    - _Requirements: 2.2, 5.3_

- [ ] 7. Build StatsSection with animated counters
  - [ ] 7.1 Create StatsSection component
    - Accept stats array as props
    - Render grid of StatCounter components
    - Apply Tailwind classes for responsive layout
    - _Requirements: 5.4_
  
  - [ ] 7.2 Create StatCounter component
    - Accept targetValue, label, suffix, duration as props
    - Use useCountUp and useIntersectionObserver hooks
    - Animate counter when element becomes visible
    - Only animate once per page load
    - _Requirements: 5.4_
  
  - [ ]* 7.3 Write property test for counter animation
    - **Property 7: Intersection Observer Visibility**
    - **Validates: Requirements 5.4**
  
  - [ ]* 7.4 Write unit tests for StatCounter
    - Test counter animates to target value
    - Test counter only animates once
    - _Requirements: 5.4_

- [ ] 8. Checkpoint - Verify core components
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 9. Build BrandCarousel component
  - [ ] 9.1 Create BrandCarousel component
    - Accept brands array and autoScrollSpeed as props
    - Implement auto-scroll using setInterval in useEffect
    - Implement drag-to-scroll functionality with mouse events
    - Pause auto-scroll on hover
    - Apply infinite loop effect
    - _Requirements: 2.2, 5.7_
  
  - [ ]* 9.2 Write property test for carousel auto-scroll
    - **Property 9: Carousel Auto-Scroll Progression**
    - **Validates: Requirements 5.7**
  
  - [ ] 9.3 Create BrandCard component
    - Accept name, logo, link as props
    - Apply hover effects
    - _Requirements: 5.8_
  
  - [ ]* 9.4 Write unit tests for BrandCarousel
    - Test carousel renders all brands
    - Test auto-scroll increments index
    - Test drag updates scroll position
    - Test pause on hover
    - _Requirements: 5.7_

- [ ] 10. Build ProjectsSection with tilt effect
  - [ ] 10.1 Create ProjectsSection and ProjectGrid components
    - ProjectGrid accepts projects array as props
    - Render responsive grid of ProjectCard components
    - _Requirements: 2.2_
  
  - [ ] 10.2 Create ProjectCard component
    - Accept title, image, category, description, onProjectClick as props
    - Implement tilt effect based on mouse position
    - Calculate tiltX and tiltY from mouse coordinates
    - Apply 3D transform on hover
    - Reset tilt on mouse leave
    - _Requirements: 5.9_
  
  - [ ]* 10.3 Write property test for tilt calculation
    - **Property 10: Hover State Changes**
    - **Validates: Requirements 5.9**
  
  - [ ]* 10.4 Write unit tests for ProjectCard
    - Test card renders with all props
    - Test tilt applies on mouse move
    - Test tilt resets on mouse leave
    - _Requirements: 5.9_

- [ ] 11. Build ContactForm with validation
  - [ ] 11.1 Create ContactForm component
    - Accept onSubmitSuccess callback as prop
    - Implement form state (formData, errors, isSubmitting, submitted)
    - Implement validation rules (name min 2 chars, valid email, message min 10 chars)
    - Show inline error messages below fields
    - Validate on blur and on submit
    - Display success animation on submit
    - _Requirements: 3.3, 5.10_
  
  - [ ]* 11.2 Write property test for form submission flow
    - **Property 11: Form Submission State Flow**
    - **Validates: Requirements 5.10**
  
  - [ ]* 11.3 Write unit tests for ContactForm
    - Test validation errors display correctly
    - Test form submits with valid data
    - Test success callback triggered
    - Test error messages for invalid inputs
    - _Requirements: 5.10_

- [ ] 12. Build Modal component for notifications
  - [ ] 12.1 Create Modal component
    - Accept show, message, type, onClose as props
    - Render overlay with message content
    - Apply different styles based on type (success, error, info)
    - Auto-close after 3 seconds using useEffect
    - Support manual close via X button or click outside
    - _Requirements: 3.3_
  
  - [ ]* 12.2 Write property test for modal display
    - **Property 3: Interactive Feedback Display**
    - **Validates: Requirements 3.3**
  
  - [ ]* 12.3 Write unit tests for Modal
    - Test modal renders when show is true
    - Test modal auto-closes after timeout
    - Test manual close triggers onClose
    - _Requirements: 3.3_

- [ ] 13. Build Footer component
  - Create Footer.jsx with footer content
  - Apply Tailwind classes for layout
  - Include social links, copyright, etc.
  - _Requirements: 1.5_

- [ ] 14. Build AboutSection component
  - Create AboutSection.jsx with about content
  - Apply fade-in animation using useIntersectionObserver
  - Apply Tailwind classes for responsive layout
  - _Requirements: 5.3_

- [ ] 15. Implement App component state management
  - [ ] 15.1 Set up App-level state
    - Implement mobileMenuOpen state with toggle function
    - Implement activeSection state with setter
    - Implement theme state with useLocalStorage hook
    - Implement modalContent state (show, message, type)
    - Implement visitCount state with useLocalStorage
    - _Requirements: 3.2, 3.4, 3.5, 3.6_
  
  - [ ]* 15.2 Write property test for toggle state
    - **Property 2: Toggle State Consistency**
    - **Validates: Requirements 3.2, 3.4**
  
  - [ ]* 15.3 Write property test for active navigation
    - **Property 4: Active Navigation State**
    - **Validates: Requirements 3.5**
  
  - [ ] 15.4 Implement theme toggle functionality
    - Create toggleTheme function that switches between 'light' and 'dark'
    - Apply theme class to root element or use Tailwind dark mode
    - Persist theme to localStorage
    - _Requirements: 3.4, 3.6_
  
  - [ ] 15.5 Implement modal control functions
    - Create showModal(message, type) function
    - Create closeModal() function
    - Wire up to card clicks and form submission
    - _Requirements: 3.3_

- [ ] 16. Wire up all components in App
  - [ ] 16.1 Import all components and data files
    - Import Header, Hero, StatsSection, CollectionSection, BrandsSection, ProjectsSection, AboutSection, ContactSection, Footer, Modal
    - Import data from data files (navigation, collections, brands, projects, stats)
    - _Requirements: 1.1_
  
  - [ ] 16.2 Compose App component structure
    - Render Header with navigation props and state
    - Render Hero with content and CTA handler
    - Render StatsSection with stats data
    - Render CollectionSection with CardList and collection data
    - Render BrandsSection with BrandCarousel and brand data
    - Render ProjectsSection with ProjectGrid and project data
    - Render AboutSection
    - Render ContactSection with ContactForm
    - Render Footer
    - Render Modal with modal state
    - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5_
  
  - [ ] 16.3 Implement smooth scroll utility
    - Create smoothScroll function in utils/smoothScroll.js
    - Handle anchor link clicks to scroll to sections
    - Update activeSection state based on scroll position
    - _Requirements: 5.5, 3.5_
  
  - [ ]* 16.4 Write property test for smooth scroll
    - **Property 8: Smooth Scroll Navigation**
    - **Validates: Requirements 5.5**

- [ ] 17. Implement image lazy loading
  - [ ] 17.1 Add lazy loading to image elements
    - Use loading="lazy" attribute on img tags
    - Or implement custom lazy loading with useIntersectionObserver
    - _Requirements: 5.11_
  
  - [ ]* 17.2 Write property test for lazy loading
    - **Property 12: Lazy Loading Trigger**
    - **Validates: Requirements 5.11**

- [ ] 18. Styling and responsive design
  - [ ] 18.1 Apply Tailwind CSS classes throughout
    - Ensure all components use Tailwind utilities
    - Implement responsive breakpoints (sm, md, lg, xl)
    - Match original site's color scheme and typography
    - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5, 4.6_
  
  - [ ] 18.2 Add custom animations in index.css
    - Define fadeIn keyframes animation
    - Define tilt transform animations
    - Define scroll indicator animation
    - Define form submission success animation
    - _Requirements: 4.7, 5.3, 5.9, 5.10_
  
  - [ ] 18.3 Test responsive layouts
    - Verify desktop layout (1024px+)
    - Verify tablet layout (768px-1023px)
    - Verify mobile layout (<768px)
    - _Requirements: 4.2, 4.3, 4.5_

- [ ] 19. Checkpoint - Full integration test
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 20. Performance optimizations
  - [ ] 20.1 Add React.memo to pure components
    - Wrap CollectionCard, BrandCard, ProjectCard, StatCounter with React.memo
    - _Requirements: 6.7_
  
  - [ ] 20.2 Memoize callbacks and values
    - Use useCallback for event handlers passed as props
    - Use useMemo for expensive calculations
    - _Requirements: 6.7_
  
  - [ ] 20.3 Verify no DOM manipulation
    - Code review to ensure no document.getElementById, querySelector, etc.
    - Verify all UI changes driven by React state
    - _Requirements: 3.8, 6.4, 6.5_

- [ ] 21. Documentation and submission materials
  - [ ] 21.1 Create README.md
    - Add project description
    - Add setup instructions (npm install, npm start)
    - Add build instructions (npm run build)
    - Add testing instructions (npm test)
    - List all dependencies
    - _Requirements: 7.5_
  
  - [ ] 21.2 Take screenshots
    - Capture desktop view screenshot
    - Capture mobile view screenshot
    - Capture 2 interactive features (e.g., mobile menu open, modal displayed)
    - _Requirements: 8.1, 8.2, 8.3_
  
  - [ ] 21.3 Write submission note
    - Document components created (list all 7+ components)
    - Document features implemented (list all 6 interactive features)
    - Document where props and state were used
    - Keep to 6-8 lines
    - Map to academic requirements
    - _Requirements: 8.4, 8.5, 8.6, 8.7_

- [ ] 22. Final verification and testing
  - [ ] 22.1 Run all tests
    - Execute `npm test` and verify all tests pass
    - Check test coverage report
    - _Requirements: 6.7_
  
  - [ ] 22.2 Verify academic requirements checklist
    - Confirm minimum 5 reusable components (should have 7+)
    - Confirm at least 2 components receive props (should have 4+)
    - Confirm at least 4 interactive features with state (should have 6)
    - Confirm UI matches original on desktop and mobile
    - Confirm Tailwind CSS used for styling
    - Confirm no DOM manipulation methods used
    - Confirm clean folder structure
    - _Requirements: 1.1, 2.1, 3.1, 4.1, 4.4, 6.1, 6.4_
  
  - [ ] 22.3 Final build and run test
    - Execute `npm run build` and verify successful build
    - Test production build runs correctly
    - _Requirements: 7.4_

## Notes

- Tasks marked with `*` are optional and can be skipped for faster MVP
- Each task references specific requirements for traceability
- Checkpoints ensure incremental validation at key milestones
- Property tests validate universal correctness properties (minimum 100 iterations each)
- Unit tests validate specific examples and edge cases
- All interactive features use React state, no DOM manipulation
- Components are designed for reusability with props-based data flow
- The implementation ensures all academic requirements are met for 10/10 marks
