# Design Document: DM-Home React Conversion

## Overview

This design document outlines the architecture and implementation approach for converting the DM-Home website from vanilla HTML/CSS/JavaScript to a React.js single-page application with Tailwind CSS. The conversion prioritizes meeting all academic requirements while maintaining visual fidelity and implementing React best practices.

### Key Design Principles

1. **Component-Based Architecture**: Break down the UI into reusable, composable components
2. **State-Driven UI**: All dynamic behavior controlled through React state, no direct DOM manipulation
3. **Props for Data Flow**: Parent-to-child data passing for reusability
4. **Responsive-First**: Tailwind CSS utilities for mobile and desktop layouts
5. **Performance**: Lazy loading, optimized re-renders, and efficient state management

### Academic Requirements Mapping

- **Component Structure (2 marks)**: 7+ reusable components organized in clear hierarchy
- **Props Usage (2 marks)**: CardList, Header, BrandCarousel, and ProjectGrid receive data via props
- **State + Events (3 marks)**: 6 interactive features implemented (mobile menu, modal system, theme toggle, active nav, image slider, localStorage)
- **UI Match + Responsiveness (2 marks)**: Tailwind CSS with custom animations, pixel-perfect match
- **Code Quality (1 mark)**: Clean folder structure, no DOM manipulation, React patterns only

## Architecture

### Component Hierarchy

```
App
├── Header
│   ├── Logo
│   ├── Navigation
│   └── MobileMenuButton
├── Hero
│   └── ScrollIndicator
├── StatsSection
│   └── StatCounter (x4)
├── CollectionSection
│   └── CardList
│       └── CollectionCard (x6)
├── BrandsSection
│   └── BrandCarousel
│       └── BrandCard (xN)
├── ProjectsSection
│   └── ProjectGrid
│       └── ProjectCard (x6)
├── AboutSection
├── ContactSection
│   └── ContactForm
└── Footer
```

### State Management Strategy

**Component-Level State**: Each component manages its own UI state (hover, active, open/closed)

**Lifted State**: Shared state lifted to nearest common ancestor
- Mobile menu state: App level
- Active navigation section: App level
- Theme preference: App level (with localStorage)
- Modal/notification state: App level

**No Global State Library Needed**: Project complexity doesn't warrant Redux/Context API for most state. Use Context only for theme if needed.

### Folder Structure

```
src/
├── components/
│   ├── Header/
│   │   ├── Header.jsx
│   │   ├── Navigation.jsx
│   │   └── MobileMenuButton.jsx
│   ├── Hero/
│   │   ├── Hero.jsx
│   │   └── ScrollIndicator.jsx
│   ├── Stats/
│   │   ├── StatsSection.jsx
│   │   └── StatCounter.jsx
│   ├── Collections/
│   │   ├── CollectionSection.jsx
│   │   ├── CardList.jsx
│   │   └── CollectionCard.jsx
│   ├── Brands/
│   │   ├── BrandsSection.jsx
│   │   ├── BrandCarousel.jsx
│   │   └── BrandCard.jsx
│   ├── Projects/
│   │   ├── ProjectsSection.jsx
│   │   ├── ProjectGrid.jsx
│   │   └── ProjectCard.jsx
│   ├── Contact/
│   │   ├── ContactSection.jsx
│   │   └── ContactForm.jsx
│   ├── About/
│   │   └── AboutSection.jsx
│   ├── Footer/
│   │   └── Footer.jsx
│   └── UI/
│       ├── Modal.jsx
│       └── Button.jsx
├── hooks/
│   ├── useScrollPosition.js
│   ├── useIntersectionObserver.js
│   ├── useLocalStorage.js
│   └── useCountUp.js
├── data/
│   ├── collections.js
│   ├── brands.js
│   ├── projects.js
│   └── navigation.js
├── utils/
│   └── smoothScroll.js
├── App.jsx
├── index.css (Tailwind imports)
└── main.jsx
```

## Components and Interfaces

### Core Components

#### 1. App Component

**Responsibility**: Root component, manages global state, coordinates child components

**State**:
```javascript
{
  mobileMenuOpen: boolean,
  activeSection: string,
  theme: 'light' | 'dark',
  modalContent: { show: boolean, message: string, type: string },
  visitCount: number
}
```

**Props**: None (root component)

**Key Methods**:
- `toggleMobileMenu()`: Toggle mobile menu visibility
- `setActiveSection(section)`: Update active navigation section
- `toggleTheme()`: Switch between light/dark theme
- `showModal(message, type)`: Display modal notification
- `closeModal()`: Hide modal

#### 2. Header Component

**Responsibility**: Navigation bar with scroll effects, mobile menu toggle

**Props**:
```javascript
{
  menuItems: Array<{ id: string, label: string, href: string }>,
  activeSection: string,
  mobileMenuOpen: boolean,
  onToggleMobileMenu: () => void,
  onNavigate: (section: string) => void
}
```

**State**:
```javascript
{
  scrolled: boolean,
  visible: boolean,
  lastScrollY: number
}
```

**Hooks Used**:
- `useScrollPosition()`: Track scroll position for navbar effects
- `useEffect()`: Add/remove scroll listeners

**Behavior**:
- Shows/hides based on scroll direction
- Changes background opacity when scrolled
- Highlights active section
- Toggles mobile menu on small screens

#### 3. Hero Component

**Responsibility**: Main banner with parallax effect

**Props**:
```javascript
{
  title: string,
  subtitle: string,
  backgroundImage: string,
  ctaText: string,
  onCtaClick: () => void
}
```

**State**:
```javascript
{
  parallaxOffset: number
}
```

**Hooks Used**:
- `useEffect()`: Scroll listener for parallax
- `useRef()`: Reference to hero element

**Behavior**:
- Applies parallax transform based on scroll position
- Smooth scroll to next section on CTA click

#### 4. CardList Component

**Responsibility**: Reusable grid layout for displaying cards

**Props**:
```javascript
{
  items: Array<{
    id: string,
    title: string,
    image: string,
    description: string,
    link?: string
  }>,
  columns: number,
  CardComponent: React.Component
}
```

**State**: None (presentational)

**Behavior**:
- Maps over items array
- Renders provided CardComponent for each item
- Responsive grid using Tailwind

#### 5. CollectionCard Component

**Responsibility**: Individual collection item with hover effects

**Props**:
```javascript
{
  title: string,
  image: string,
  description: string,
  link: string,
  onCardClick: (title: string) => void
}
```

**State**:
```javascript
{
  isHovered: boolean,
  isVisible: boolean
}
```

**Hooks Used**:
- `useIntersectionObserver()`: Trigger fade-in animation
- `useState()`: Hover state

**Behavior**:
- Fades in when scrolled into view
- Scale and shadow effects on hover
- Calls onCardClick when clicked

#### 6. StatsSection Component

**Responsibility**: Display animated statistics counters

**Props**:
```javascript
{
  stats: Array<{
    id: string,
    value: number,
    label: string,
    suffix: string
  }>
}
```

**State**: None (delegates to StatCounter children)

**Behavior**:
- Renders grid of StatCounter components
- Passes individual stat data as props

#### 7. StatCounter Component

**Responsibility**: Animated number counter

**Props**:
```javascript
{
  targetValue: number,
  label: string,
  suffix: string,
  duration: number
}
```

**State**:
```javascript
{
  currentValue: number,
  hasAnimated: boolean
}
```

**Hooks Used**:
- `useCountUp()`: Custom hook for counter animation
- `useIntersectionObserver()`: Trigger animation when visible

**Behavior**:
- Animates from 0 to targetValue when scrolled into view
- Only animates once per page load

#### 8. BrandCarousel Component

**Responsibility**: Auto-scrolling carousel with drag support

**Props**:
```javascript
{
  brands: Array<{
    id: string,
    name: string,
    logo: string,
    link: string
  }>,
  autoScrollSpeed: number
}
```

**State**:
```javascript
{
  currentIndex: number,
  isDragging: boolean,
  startX: number,
  scrollLeft: number
}
```

**Hooks Used**:
- `useEffect()`: Auto-scroll interval
- `useRef()`: Reference to carousel container

**Behavior**:
- Auto-scrolls continuously
- Pauses on hover
- Supports mouse drag to scroll
- Infinite loop effect

#### 9. ProjectCard Component

**Responsibility**: Project showcase card with tilt effect

**Props**:
```javascript
{
  title: string,
  image: string,
  category: string,
  description: string,
  onProjectClick: (title: string) => void
}
```

**State**:
```javascript
{
  tiltX: number,
  tiltY: number,
  isHovered: boolean
}
```

**Behavior**:
- Calculates tilt based on mouse position
- Applies 3D transform on hover
- Resets on mouse leave

#### 10. ContactForm Component

**Responsibility**: Form with validation and submission feedback

**Props**:
```javascript
{
  onSubmitSuccess: (message: string) => void
}
```

**State**:
```javascript
{
  formData: { name: string, email: string, message: string },
  errors: { name?: string, email?: string, message?: string },
  isSubmitting: boolean,
  submitted: boolean
}
```

**Behavior**:
- Validates fields on blur and submit
- Shows inline error messages
- Displays success animation on submit
- Calls onSubmitSuccess callback

#### 11. Modal Component

**Responsibility**: Reusable modal/notification overlay

**Props**:
```javascript
{
  show: boolean,
  message: string,
  type: 'success' | 'error' | 'info',
  onClose: () => void
}
```

**State**: None (controlled component)

**Behavior**:
- Renders overlay with message
- Auto-closes after 3 seconds
- Click outside or X button to close
- Different styles based on type

### Custom Hooks

#### useScrollPosition

**Purpose**: Track window scroll position and direction

**Returns**:
```javascript
{
  scrollY: number,
  scrollDirection: 'up' | 'down' | null
}
```

**Implementation**:
- Throttled scroll event listener
- Compares current vs previous scroll position
- Cleans up listener on unmount

#### useIntersectionObserver

**Purpose**: Detect when element enters viewport

**Parameters**:
```javascript
{
  threshold: number,
  rootMargin: string
}
```

**Returns**:
```javascript
{
  ref: React.RefObject,
  isVisible: boolean,
  hasBeenVisible: boolean
}
```

**Implementation**:
- Creates IntersectionObserver instance
- Tracks visibility state
- Remembers if element has ever been visible

#### useLocalStorage

**Purpose**: Persist state to localStorage with React state sync

**Parameters**:
```javascript
{
  key: string,
  initialValue: any
}
```

**Returns**:
```javascript
[value, setValue]
```

**Implementation**:
- Reads from localStorage on mount
- Updates localStorage on value change
- Handles JSON serialization
- Graceful fallback if localStorage unavailable

#### useCountUp

**Purpose**: Animate number from start to end value

**Parameters**:
```javascript
{
  end: number,
  duration: number,
  start: number,
  trigger: boolean
}
```

**Returns**:
```javascript
{
  value: number
}
```

**Implementation**:
- Uses requestAnimationFrame for smooth animation
- Easing function for natural motion
- Only runs when trigger is true

## Data Models

### Navigation Item

```javascript
{
  id: string,           // Unique identifier
  label: string,        // Display text
  href: string          // Section anchor (e.g., "#about")
}
```

### Collection Item

```javascript
{
  id: string,           // Unique identifier
  title: string,        // Collection name
  image: string,        // Image URL or path
  description: string,  // Short description
  link: string          // URL to collection page
}
```

### Brand Item

```javascript
{
  id: string,           // Unique identifier
  name: string,         // Brand name
  logo: string,         // Logo image URL
  link: string          // Brand website URL
}
```

### Project Item

```javascript
{
  id: string,           // Unique identifier
  title: string,        // Project name
  image: string,        // Project image URL
  category: string,     // Project category
  description: string   // Project description
}
```

### Stat Item

```javascript
{
  id: string,           // Unique identifier
  value: number,        // Target number
  label: string,        // Stat description
  suffix: string        // Unit suffix (e.g., "+", "K", "%")
}
```

### Form Data

```javascript
{
  name: string,         // User's name
  email: string,        // User's email
  message: string       // User's message
}
```

### Form Errors

```javascript
{
  name?: string,        // Name field error message
  email?: string,       // Email field error message
  message?: string      // Message field error message
}
```

### Modal Content

```javascript
{
  show: boolean,        // Whether modal is visible
  message: string,      // Message to display
  type: 'success' | 'error' | 'info'  // Visual style
}
```

## Data Files

All static data will be stored in separate files for easy maintenance:

**src/data/navigation.js**:
```javascript
export const navigationItems = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'collections', label: 'Collections', href: '#collections' },
  { id: 'brands', label: 'Brands', href: '#brands' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'contact', label: 'Contact', href: '#contact' }
];
```

**src/data/collections.js**: Array of collection items with images and descriptions

**src/data/brands.js**: Array of brand items with logos

**src/data/projects.js**: Array of project items with images and categories

**src/data/stats.js**: Array of statistics for the stats section


## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property Reflection

After analyzing all acceptance criteria, I identified the following testable properties. During reflection, I found these opportunities for consolidation:

- Properties 2.2 and 2.3 (CardList and Header receiving props) can be combined into a single property about components rendering data from props
- Properties 3.2 and 3.4 (mobile menu toggle and theme toggle) both test toggle behavior and can be combined
- Properties 5.8 and 5.9 (hover effects on collections and tilt on projects) both test hover state changes and can be combined

After consolidation, here are the unique correctness properties:

### Property 1: Component Rendering with Props

*For any* component that receives data via props (CardList with card items, Header with menu items), rendering the component with that data should produce output that includes all the data elements passed in.

**Validates: Requirements 2.2, 2.3**

**Testing Approach**: Generate random arrays of card data and menu items, pass to components, verify rendered output contains all items.

### Property 2: Toggle State Consistency

*For any* toggle-based UI element (mobile menu, theme switcher), toggling twice should return to the original state.

**Validates: Requirements 3.2, 3.4**

**Testing Approach**: Generate random initial states, apply toggle twice, verify state returns to original.

### Property 3: Interactive Feedback Display

*For any* user interaction with cards or buttons, the interaction should trigger a state change that displays feedback (modal, message, or notification).

**Validates: Requirements 3.3**

**Testing Approach**: Simulate clicks on various interactive elements, verify modal/feedback state becomes visible.

### Property 4: Active Navigation State

*For any* section navigation event, the active navigation state should update to match the current section, and only one section should be active at a time.

**Validates: Requirements 3.5**

**Testing Approach**: Generate random section IDs, trigger navigation, verify active state updates correctly and is exclusive.

### Property 5: LocalStorage Persistence Round-Trip

*For any* user preference value (theme, username, visit count), saving to localStorage then reading back should return an equivalent value.

**Validates: Requirements 3.6**

**Testing Approach**: Generate random preference values, save to localStorage, read back, verify equality.

### Property 6: Scroll-Triggered State Updates

*For any* scroll position change, components that depend on scroll (navbar visibility, parallax offset) should update their state based on the scroll position.

**Validates: Requirements 5.1, 5.2**

**Testing Approach**: Generate random scroll positions, trigger scroll events, verify navbar and parallax state updates correctly.

### Property 7: Intersection Observer Visibility

*For any* element using intersection observer (fade-in animations, stat counters), when the element enters the viewport, its visibility state should change from false to true.

**Validates: Requirements 5.3, 5.4**

**Testing Approach**: Mock IntersectionObserver, trigger intersection events, verify visibility state changes.

### Property 8: Smooth Scroll Navigation

*For any* anchor link click, the application should trigger a scroll action to the corresponding section.

**Validates: Requirements 5.5**

**Testing Approach**: Generate random section IDs, simulate link clicks, verify scroll function is called with correct target.

### Property 9: Carousel Auto-Scroll Progression

*For any* carousel state, after the auto-scroll interval elapses, the current index should increment (or wrap to 0 at the end).

**Validates: Requirements 5.7**

**Testing Approach**: Set up carousel with random number of items, advance time, verify index increments correctly with wrapping.

### Property 10: Hover State Changes

*For any* hoverable element (collection cards, project cards), mouse enter should set hover state to true, and mouse leave should set it to false.

**Validates: Requirements 5.8, 5.9**

**Testing Approach**: Simulate mouse enter/leave events on various elements, verify hover state toggles correctly.

### Property 11: Form Submission State Flow

*For any* valid form data, submitting the form should transition through states: isSubmitting becomes true, then submitted becomes true, then feedback is displayed.

**Validates: Requirements 5.10**

**Testing Approach**: Generate random valid form data, submit form, verify state transitions occur in correct order.

### Property 12: Lazy Loading Trigger

*For any* image element with lazy loading, the image should only begin loading when it enters or is near the viewport.

**Validates: Requirements 5.11**

**Testing Approach**: Mock IntersectionObserver, verify images don't load until intersection event fires.

## Error Handling

### Form Validation Errors

**Validation Rules**:
- Name: Required, minimum 2 characters
- Email: Required, valid email format (regex: `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`)
- Message: Required, minimum 10 characters

**Error Display**:
- Inline error messages below each field
- Red border on invalid fields
- Errors shown on blur and on submit attempt
- Errors cleared when user corrects input

**Error States**:
```javascript
{
  name: "Name must be at least 2 characters",
  email: "Please enter a valid email address",
  message: "Message must be at least 10 characters"
}
```

### Scroll Event Throttling

**Problem**: Scroll events fire very frequently, causing performance issues

**Solution**: Throttle scroll event handlers to fire at most once per 16ms (60fps)

**Implementation**:
```javascript
const throttle = (func, delay) => {
  let lastCall = 0;
  return (...args) => {
    const now = Date.now();
    if (now - lastCall >= delay) {
      lastCall = now;
      func(...args);
    }
  };
};
```

### IntersectionObserver Fallback

**Problem**: Older browsers may not support IntersectionObserver

**Solution**: Provide fallback that immediately marks elements as visible

**Implementation**:
```javascript
if (!('IntersectionObserver' in window)) {
  // Fallback: mark all elements as immediately visible
  setIsVisible(true);
  return;
}
```

### LocalStorage Availability

**Problem**: localStorage may be unavailable (private browsing, disabled, quota exceeded)

**Solution**: Graceful fallback to in-memory state only

**Implementation**:
```javascript
const useLocalStorage = (key, initialValue) => {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.warn(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  const setValue = (value) => {
    try {
      setStoredValue(value);
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.warn(`Error setting localStorage key "${key}":`, error);
      // Continue with in-memory state only
    }
  };

  return [storedValue, setValue];
};
```

### Image Loading Errors

**Problem**: Images may fail to load (404, network error)

**Solution**: Display placeholder or fallback image

**Implementation**:
```javascript
const [imageError, setImageError] = useState(false);

<img
  src={imageError ? '/placeholder.jpg' : image}
  onError={() => setImageError(true)}
  alt={title}
/>
```

### Carousel Drag Boundary

**Problem**: User may drag carousel beyond boundaries

**Solution**: Clamp scroll position to valid range

**Implementation**:
```javascript
const handleDrag = (deltaX) => {
  const maxScroll = carouselRef.current.scrollWidth - carouselRef.current.clientWidth;
  const newScroll = Math.max(0, Math.min(maxScroll, scrollLeft + deltaX));
  carouselRef.current.scrollLeft = newScroll;
};
```

### Modal Auto-Close Timer

**Problem**: Modal should auto-close but user might close it manually first

**Solution**: Clear timeout when modal is manually closed

**Implementation**:
```javascript
useEffect(() => {
  if (show) {
    const timer = setTimeout(() => {
      onClose();
    }, 3000);
    
    return () => clearTimeout(timer);
  }
}, [show, onClose]);
```

## Testing Strategy

### Dual Testing Approach

This project requires both unit tests and property-based tests for comprehensive coverage:

- **Unit Tests**: Verify specific examples, edge cases, and error conditions
- **Property Tests**: Verify universal properties across all inputs

Both testing approaches are complementary and necessary. Unit tests catch concrete bugs in specific scenarios, while property tests verify general correctness across a wide range of inputs.

### Property-Based Testing Configuration

**Library**: We'll use `@fast-check/jest` for property-based testing in JavaScript/React

**Configuration**:
- Minimum 100 iterations per property test (due to randomization)
- Each property test must reference its design document property
- Tag format: `// Feature: dm-home-react-conversion, Property {number}: {property_text}`

**Example Property Test Structure**:
```javascript
import fc from 'fast-check';

// Feature: dm-home-react-conversion, Property 1: Component Rendering with Props
test('CardList renders all items passed via props', () => {
  fc.assert(
    fc.property(
      fc.array(fc.record({
        id: fc.string(),
        title: fc.string(),
        image: fc.string(),
        description: fc.string()
      })),
      (items) => {
        const { container } = render(<CardList items={items} />);
        items.forEach(item => {
          expect(container.textContent).toContain(item.title);
        });
      }
    ),
    { numRuns: 100 }
  );
});
```

### Unit Testing Focus Areas

**Component Rendering**:
- Header renders with navigation items
- Hero renders with title and CTA
- Footer renders with content
- CardList renders empty state correctly

**Edge Cases**:
- Empty arrays passed to CardList
- Invalid email format in form validation
- Scroll position at page boundaries (0, max)
- Carousel at first/last item

**Error Conditions**:
- Form submission with missing required fields
- Image load failures
- localStorage unavailable
- IntersectionObserver not supported

**Integration Points**:
- App component coordinates state between children
- Modal opens when card is clicked
- Form submission triggers modal
- Navigation click triggers scroll and active state update

### Testing Tools

- **Test Runner**: Jest (included with Create React App)
- **React Testing**: @testing-library/react
- **Property Testing**: @fast-check/jest
- **User Interactions**: @testing-library/user-event
- **Mocking**: Jest mocks for IntersectionObserver, localStorage, scroll events

### Test Organization

```
src/
├── components/
│   ├── Header/
│   │   ├── Header.jsx
│   │   ├── Header.test.jsx
│   │   └── Header.properties.test.jsx
│   ├── Collections/
│   │   ├── CardList.jsx
│   │   ├── CardList.test.jsx
│   │   └── CardList.properties.test.jsx
│   └── ...
├── hooks/
│   ├── useScrollPosition.js
│   ├── useScrollPosition.test.js
│   └── useScrollPosition.properties.test.js
└── ...
```

**Naming Convention**:
- `*.test.jsx`: Unit tests and integration tests
- `*.properties.test.jsx`: Property-based tests

### Coverage Goals

- **Component Coverage**: All components have unit tests
- **Property Coverage**: Each correctness property has a property-based test
- **Hook Coverage**: All custom hooks have unit and property tests
- **Integration Coverage**: Key user flows tested end-to-end

### Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm test -- --watch

# Run tests with coverage
npm test -- --coverage

# Run only property tests
npm test -- --testNamePattern="Property"

# Run only unit tests
npm test -- --testNamePattern="^((?!Property).)*$"
```

## Implementation Notes

### Tailwind CSS Setup

**Installation**:
```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

**Configuration** (tailwind.config.js):
```javascript
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#your-primary-color',
        secondary: '#your-secondary-color',
      },
      fontFamily: {
        sans: ['Your-Font', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
```

**Import in index.css**:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

/* Custom animations */
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

.fade-in {
  animation: fadeIn 0.6s ease-out forwards;
}
```

### Performance Optimizations

1. **React.memo**: Wrap pure components to prevent unnecessary re-renders
2. **useCallback**: Memoize event handlers passed as props
3. **useMemo**: Memoize expensive calculations
4. **Lazy Loading**: Use React.lazy for code splitting if needed
5. **Image Optimization**: Use appropriate image formats and sizes
6. **Throttle/Debounce**: Limit frequency of scroll and resize handlers

### Accessibility Considerations

1. **Semantic HTML**: Use proper heading hierarchy, nav, main, footer elements
2. **ARIA Labels**: Add aria-label to icon buttons and interactive elements
3. **Keyboard Navigation**: Ensure all interactive elements are keyboard accessible
4. **Focus Management**: Manage focus when opening/closing modal
5. **Alt Text**: Provide descriptive alt text for all images
6. **Color Contrast**: Ensure sufficient contrast ratios for text

### Browser Compatibility

**Target Browsers**:
- Chrome (last 2 versions)
- Firefox (last 2 versions)
- Safari (last 2 versions)
- Edge (last 2 versions)

**Polyfills Needed**:
- IntersectionObserver (for older browsers)
- Smooth scroll behavior (for Safari < 15.4)

### Development Workflow

1. **Start Development Server**: `npm start`
2. **Run Tests**: `npm test`
3. **Build for Production**: `npm run build`
4. **Preview Production Build**: `npm run preview` (if using Vite)

### Academic Requirements Checklist

Before submission, verify:

- [ ] Minimum 5 reusable components created
- [ ] At least 2 components receive data via props
- [ ] At least 4 interactive features with state implemented
- [ ] UI matches original site on desktop and mobile
- [ ] Tailwind CSS used for styling
- [ ] No DOM manipulation methods used
- [ ] Clean folder structure
- [ ] Screenshots taken (desktop, mobile, 2 interactions)
- [ ] Submission note written (6-8 lines)
- [ ] All tests passing
- [ ] Application runs without errors

### Submission Note Template

```
This React.js conversion of the DM-Home website implements 7 reusable components 
(Header, Hero, CardList, CollectionCard, BrandCarousel, ProjectCard, ContactForm, Footer). 
Props are used extensively in CardList (receives card data), Header (receives menu items), 
and BrandCarousel (receives brand data). State management powers 6 interactive features: 
mobile menu toggle, theme switcher with localStorage persistence, modal notifications, 
active navigation highlighting, form validation, and carousel auto-scroll. The application 
maintains pixel-perfect responsiveness using Tailwind CSS while avoiding all direct DOM 
manipulation in favor of React state-driven UI updates.
```
