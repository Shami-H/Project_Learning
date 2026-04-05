export const SKILL_PROJECTS = {
  react: [
    {
      title: "Private Task Dashboard",
      steps: [
        "Create a React component structure with useState for tasks list",
        "Build a form input to add new tasks with title and priority",
        "Implement task filtering with tabs (All, Active, Completed)",
        "Add localStorage to persist tasks between page refreshes",
        "Create smooth animations for task additions and removals",
        "Style with gradient background and card-based layout",
        "Add dark mode toggle functionality with context API"
      ]
    },
    {
      title: "Weather App Mini",
      steps: [
        "Set up React state to manage city input and weather data",
        "Create a reusable Card component for weather display",
        "Implement API call using fetch (use mock data or free API)",
        "Add error handling for invalid city inputs",
        "Display temperature, humidity, and weather conditions",
        "Build a search history using localStorage",
        "Add loading skeleton while fetching data"
      ]
    },
    {
      title: "E-Commerce Product Filter",
      steps: [
        "Create mock product data with different categories",
        "Build filter components for price, category, and rating",
        "Implement dynamic filtering logic with useState",
        "Create a product grid that updates based on filters",
        "Add sorting options (price, rating, newest)",
        "Implement pagination for large product lists",
        "Add smooth animations when filters are applied"
      ]
    },
    {
      title: "Notes App with Search",
      steps: [
        "Design a note-taking interface with markdown support",
        "Create components for note list and note editor",
        "Implement search functionality that filters notes in real-time",
        "Add categories and tags to organize notes",
        "Build a sidebar with quick navigation",
        "Add timestamps and edit indicators",
        "Use useReducer for complex state management"
      ]
    },
    {
      title: "Quiz Game Builder",
      steps: [
        "Create a quiz data structure with questions and answers",
        "Build components for question display and answer options",
        "Track score and progress with React hooks",
        "Implement a timer for each question (optional)",
        "Build a results screen showing score and breakdown",
        "Add different difficulty levels",
        "Create smooth transitions between questions"
      ]
    }
  ],

  javascript: [
    {
      title: "Interactive Calculator",
      steps: [
        "Create HTML markup with display and number buttons",
        "Implement calculator logic with operators (+, -, *, /)",
        "Add event listeners for keyboard and mouse inputs",
        "Build expression parsing and evaluation system",
        "Implement clear and delete functions",
        "Add history of calculations",
        "Style with modern glassmorphism design"
      ]
    },
    {
      title: "Pomodoro Timer",
      steps: [
        "Build timer components with work and break periods",
        "Implement interval logic with setInterval/setTimeout",
        "Create start, pause, and reset controls",
        "Add notifications when timer ends",
        "Build progress visualization",
        "Track sessions completed per day",
        "Add customizable work/break durations"
      ]
    },
    {
      title: "Movie Search Application",
      steps: [
        "Create DOM elements for search input and results",
        "Implement API calls to a free movie database",
        "Build search debouncing to limit API calls",
        "Display movie cards with image, title, and rating",
        "Add sorting and filtering capabilities",
        "Implement pagination for results",
        "Store and display search history"
      ]
    },
    {
      title: "Password Strength Checker",
      steps: [
        "Create input field with real-time validation",
        "Implement strength calculation (weak, medium, strong)",
        "Add visual feedback with color-coded bars",
        "Generate suggestions for stronger passwords",
        "Build password visibility toggle",
        "Add copy-to-clipboard functionality",
        "Display password requirements checklist"
      ]
    },
    {
      title: "Image Gallery with Filter",
      steps: [
        "Create image dataset with categories",
        "Build gallery grid with CSS or flexbox",
        "Implement filter buttons for categories",
        "Add smooth transitions between gallery views",
        "Build lightbox modal for image preview",
        "Add image navigation (next/previous)",
        "Track and display image metadata"
      ]
    }
  ],

  python: [
    {
      title: "Personal Finance Tracker",
      steps: [
        "Design database schema for expenses and income",
        "Create functions to add, update, and delete transactions",
        "Implement category-based expense analysis",
        "Build monthly and yearly financial reports",
        "Create budget tracking with overspending alerts",
        "Generate data visualization (charts/graphs)",
        "Add data export to CSV functionality"
      ]
    },
    {
      title: "Web Scraper for News",
      steps: [
        "Learn BeautifulSoup or Selenium basics",
        "Identify target website structure and selectors",
        "Build parser to extract article titles and links",
        "Implement error handling for missing elements",
        "Store scraped data in JSON or CSV",
        "Add scheduling with APScheduler for daily runs",
        "Create filtering by categories or keywords"
      ]
    },
    {
      title: "Expense Categorizer CLI",
      steps: [
        "Create command-line interface with argparse",
        "Build CSV file reader for expense data",
        "Implement regex patterns for smart categorization",
        "Generate category statistics and summaries",
        "Add export functionality to multiple formats",
        "Create data visualization in terminal",
        "Build configuration file support"
      ]
    },
    {
      title: "Book Recommendation Engine",
      steps: [
        "Create dataset of books with ratings and genres",
        "Implement similarity calculation between books",
        "Build content-based filtering algorithm",
        "Create function to suggest similar books",
        "Add user rating and preference tracking",
        "Implement collaborative filtering concepts",
        "Generate top recommendations based on ratings"
      ]
    },
    {
      title: "API Rate Limiter",
      steps: [
        "Understand rate limiting concepts (tokens, buckets)",
        "Implement token bucket algorithm",
        "Create decorator to apply rate limiting to functions",
        "Build in-memory cache for tracking requests",
        "Add configuration for different limits",
        "Implement sliding window algorithm",
        "Create test suite to verify limits"
      ]
    }
  ],

  java: [
    {
      title: "Student Grade Manager",
      steps: [
        "Design class structure for Student and Course",
        "Implement methods to calculate GPA and average grades",
        "Create file I/O for storing student records",
        "Build search and filter functionality",
        "Implement grade analysis and statistics",
        "Create report generation with formatted output",
        "Add data validation for inputs"
      ]
    },
    {
      title: "ATM Simulation System",
      steps: [
        "Design Account and Bank classes with inheritance",
        "Implement deposit and withdrawal logic",
        "Add balance validation and transaction limits",
        "Create transaction history tracking",
        "Build user authentication system",
        "Implement different account types",
        "Add interest calculation for savings accounts"
      ]
    },
    {
      title: "Library Management System",
      steps: [
        "Design Book, Member, and Library classes",
        "Implement book issuance and return logic",
        "Add late fee calculation for overdue books",
        "Create search functionality by title or author",
        "Implement member management system",
        "Add reservation queue for unavailable books",
        "Create reports for inventory and usage"
      ]
    },
    {
      title: "Game Snake",
      steps: [
        "Create game board using 2D arrays",
        "Implement snake movement logic and collision detection",
        "Build food generation at random positions",
        "Add score tracking and game states",
        "Implement keyboard controls for direction changes",
        "Create game-over and restart logic",
        "Build rendering system and graphics"
      ]
    },
    {
      title: "File Compression Utility",
      steps: [
        "Learn file I/O and byte stream handling",
        "Implement basic compression algorithms (RLE, LZ)",
        "Create file reading and writing methods",
        "Add progress tracking for compression",
        "Implement decompression functionality",
        "Build command-line interface",
        "Add compression ratio statistics"
      ]
    }
  ],

  "css": [
    {
      title: "Responsive Landing Page",
      steps: [
        "Create semantic HTML structure with sections",
        "Implement mobile-first responsive design",
        "Build flexible navigation with CSS Grid",
        "Create hero section with gradient backgrounds",
        "Implement smooth scroll behavior",
        "Add hover effects and transitions",
        "Ensure cross-browser compatibility"
      ]
    },
    {
      title: "Animated Icon Library",
      steps: [
        "Design SVG icons for common actions",
        "Implement CSS animations for hover states",
        "Create keyframe animations for loading",
        "Build icon grid with smooth transitions",
        "Add animation timing and delays",
        "Implement different animation styles",
        "Create documentation page"
      ]
    },
    {
      title: "Dark Mode UI Framework",
      steps: [
        "Design color variables for light and dark modes",
        "Build component styles (buttons, cards, inputs)",
        "Implement CSS custom properties (variables)",
        "Create smooth transition between themes",
        "Add accessibility features (contrast ratios)",
        "Build theme switcher component",
        "Create style guide documentation"
      ]
    },
    {
      title: "Card Component Variations",
      steps: [
        "Create base card component structure",
        "Build 5+ different card style variations",
        "Implement interactive hover states",
        "Add shadow and elevation effects",
        "Create responsive grid layouts",
        "Implement smooth transitions",
        "Add animation presets (slide, fade, scale)"
      ]
    },
    {
      title: "Navigation Bar Patterns",
      steps: [
        "Design fixed navigation bar layout",
        "Implement hamburger menu for mobile",
        "Create dropdown menu functionality",
        "Add active link highlighting",
        "Build smooth scroll-spy behavior",
        "Implement sticky positioning",
        "Add animation effects"
      ]
    }
  ],

  nodejs: [
    {
      title: "File Management API",
      steps: [
        "Create Express server with file routes",
        "Implement file upload using multer",
        "Build directory listing endpoint",
        "Add file deletion and renaming logic",
        "Implement file search functionality",
        "Add error handling and validation",
        "Create middleware for authentication"
      ]
    },
    {
      title: "URL Shortener Service",
      steps: [
        "Design database schema for URL mappings",
        "Create endpoints for URL creation and redirection",
        "Implement unique short code generation",
        "Add click tracking and analytics",
        "Build expiration logic for URLs",
        "Create custom short URL support",
        "Add rate limiting per user"
      ]
    },
    {
      title: "Real-time Chat Server",
      steps: [
        "Set up WebSocket using Socket.io",
        "Implement user connection and disconnect logic",
        "Create message broadcasting system",
        "Build typing indicator feature",
        "Implement private messaging",
        "Add message history storage",
        "Create room/channel functionality"
      ]
    },
    {
      title: "Job Queue System",
      steps: [
        "Set up job queue with Bull or similar",
        "Create job producers and consumers",
        "Implement retry logic for failed jobs",
        "Add job priority handling",
        "Build monitoring and logging",
        "Implement scheduled jobs",
        "Create dashboard for job status"
      ]
    },
    {
      title: "Email Service Integration",
      steps: [
        "Set up Nodemailer or similar service",
        "Create email template system",
        "Build SMTP configuration",
        "Implement batch email sending",
        "Add email scheduling",
        "Create bounce and unsubscribe handling",
        "Build email tracking analytics"
      ]
    }
  ],

  vue: [
    {
      title: "Blog Platform Interface",
      steps: [
        "Create Vue components for blog layout",
        "Implement post listing with Vue loops",
        "Build search and filter functionality",
        "Add pagination for posts",
        "Create post detail view",
        "Implement comment section component",
        "Add share and like functionality"
      ]
    },
    {
      title: "Music Player App",
      steps: [
        "Design Vue component hierarchy",
        "Implement playlist management",
        "Create audio player controls",
        "Build progress bar with seek functionality",
        "Add volume control",
        "Implement song queue system",
        "Create visualizer component"
      ]
    },
    {
      title: "Todo App with Categories",
      steps: [
        "Create Vue components for todos list",
        "Implement category filtering",
        "Build drag-and-drop sorting",
        "Add due date and priority features",
        "Create recurring task logic",
        "Implement notifications for due tasks",
        "Add localStorage persistence"
      ]
    },
    {
      title: "Analytics Dashboard",
      steps: [
        "Design dashboard layout with grid",
        "Create chart components with Vue Chart.js",
        "Implement data filtering",
        "Build date range selector",
        "Add real-time data updates",
        "Create metric cards with KPIs",
        "Implement export functionality"
      ]
    },
    {
      title: "E-commerce Cart System",
      steps: [
        "Create product component with details",
        "Implement shopping cart state management",
        "Build cart item management (add, remove, update)",
        "Add quantity and price calculations",
        "Create discount code functionality",
        "Implement checkout flow",
        "Add order summary"
      ]
    }
  ],

  typescript: [
    {
      title: "Expense Calculator with Types",
      steps: [
        "Define interfaces for expenses and categories",
        "Create type-safe expense methods",
        "Implement category system with enums",
        "Build report generation functions",
        "Add date filtering with type checking",
        "Create CSV export with type validation",
        "Implement statistics calculations"
      ]
    },
    {
      title: "User Authentication System",
      steps: [
        "Define user and token interfaces",
        "Implement JWT token generation",
        "Create validation functions with strict types",
        "Build password hashing utilities",
        "Add session management",
        "Implement refresh token logic",
        "Create role-based access control"
      ]
    },
    {
      title: "Generic API Response Handler",
      steps: [
        "Design generic Response<T> interface",
        "Create error handling wrapper",
        "Implement retry logic with backoff",
        "Build request interceptor system",
        "Add response parsing with types",
        "Create error serialization",
        "Implement request queuing"
      ]
    },
    {
      title: "State Management Library",
      steps: [
        "Define Store interface with generics",
        "Implement state mutation system",
        "Create subscriber/observer pattern",
        "Build devtools integration",
        "Add time-travel debugging",
        "Implement middleware system",
        "Create plugin architecture"
      ]
    },
    {
      title: "Data Validation Library",
      steps: [
        "Define validation rule interfaces",
        "Create validator factory functions",
        "Implement custom error messages",
        "Build async validation support",
        "Add schema validation",
        "Implement conditional validation",
        "Create validation pipeline"
      ]
    }
  ]
};

/**
 * Generate a generic project for unknown skills
 */
export function generateGenericProject(skill) {
  const genericProjects = [
    {
      title: `${skill} Learning Builder`,
      steps: [
        `Create a basic project structure using ${skill} fundamentals`,
        `Implement core functionality with proper error handling`,
        `Add input validation and data processing`,
        `Build a user interface or API endpoint`,
        `Implement persistence (database or file storage)`,
        `Add comprehensive logging and debugging`,
        `Create unit tests for main functions`
      ]
    },
    {
      title: `${skill} Real-World Problem Solver`,
      steps: [
        `Identify a real-world problem in your domain`,
        `Design solution architecture in ${skill}`,
        `Implement core business logic`,
        `Add configuration management`,
        `Build reporting and analytics`,
        `Implement performance optimization`,
        `Create documentation and examples`
      ]
    },
    {
      title: `${skill} Interactive Tool`,
      steps: [
        `Plan tool requirements and features`,
        `Create modular ${skill} components`,
        `Implement user input handling`,
        `Build output formatting system`,
        `Add advanced features and options`,
        `Optimize performance and responsiveness`,
        `Deploy and document usage`
      ]
    }
  ];

  return genericProjects[Math.floor(Math.random() * genericProjects.length)];
}

/**
 * Get project ideas for a skill with randomization
 */
export function getProjectForSkill(skill) {
  const normalizedSkill = skill.toLowerCase().trim();
  const projects = SKILL_PROJECTS[normalizedSkill];

  if (!projects) {
    return generateGenericProject(skill);
  }

  // Return random project from available projects
  return projects[Math.floor(Math.random() * projects.length)];
}
