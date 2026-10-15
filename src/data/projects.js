import project1 from "../assets/projectsImage/bdnews24.png";
import project2 from "../assets/projectsImage/bazar-dor.png";
import project3 from "../assets/projectsImage/fitLog.png";

const projects = [
  {
    id: 1,
    title: "Bangla-News-24 ",
    image: project1,
    category: "News & Media",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "MongoDB",
      "Better Auth",
      "REST API",
      "Google OAuth",
      "GitHub OAuth",
      "Vercel",
    ],
    description:
      "Bangla News 24 is a modern, responsive, and user-friendly online news portal designed to provide readers with the latest news and updates in an organized and accessible way. The platform allows users to explore news articles, browse different categories, and read detailed news stories through a clean and intuitive interface. It offers a smooth reading experience across desktop, tablet, and mobile devices. The application includes user authentication with email and password, Google, and GitHub, allowing users to securely access protected pages. Built with Next.js, TypeScript, Tailwind CSS, MongoDB, and Better Auth, the project demonstrates my practical experience in full-stack web development, API integration, database connectivity, authentication, and route protection. Through this project, I have strengthened my ability to build dynamic, scalable, and secure web applications while improving my understanding of modern web technologies and real-world development practices.",
    live: "https://bangla-news-24-blond.vercel.app/",
    github: "https://github.com/DevMohim/Bangla-news-24",
    challenges: [
      "Implemented Better Auth with email/password, Google, and GitHub authentication.",
      "Integrated MongoDB using the MongoDB adapter and configured environment variables.",
      "Protected private routes using Next.js proxy configuration and redirected unauthenticated users to the sign-in page.",
      "Integrated external REST APIs and handled unexpected HTML responses and JSON parsing errors.",
      "Resolved dynamic route parameter and asynchronous data-fetching issues.",
      "Debugged Vercel production build errors related to MongoDB connectivity and environment variable configuration.",
      "Improved error handling, debugging, and deployment workflows for a full-stack Next.js application.",
    ],
    future: [
      "Browse the latest news and updates.",
      "Explore news articles by category.",
      "View detailed news articles on dynamic pages.",
      "Secure user authentication with email and password.",
      "Sign in with Google and GitHub using OAuth.",
      "Protected routes for authenticated users.",
      "Dynamic data fetching from external REST APIs.",
      "MongoDB integration for authentication and data management.",
      "Responsive user interface for desktop, tablet, and mobile devices.",
      "Deployed on Vercel for online accessibility.",
    ],
  },
  {
    id: 2,
    title: "Bazar-Dor",
    image: project2,
    category: "Market Price Information Web App",
    technologies: ["React", "TypeScript", "Tailwind CSS", "REST API"],
    description:
      "Bazar-Dor is a responsive market price information web application designed to help users stay informed about the latest prices of everyday essential commodities. The platform provides an intuitive interface for exploring product prices and understanding current market rates, helping users make informed purchasing decisions. With a clean design and responsive layout, Bazar-Dor aims to make market price information more accessible and convenient for everyone.",
    live: "https://bazar-dor-rose.vercel.app/",
    github: "https://github.com/DevMohim/B14-A07-BazarDor",
    challenges: [
      "Fetching and displaying market price data from external APIs.",
      "Handling asynchronous data fetching and unexpected API responses.",
      "Organizing product information to make market rates easy to understand.",
      "Designing a responsive interface for different screen sizes.",
      "Presenting price information clearly to improve readability and user experience.",
    ],
    future: [
      "Integrate a reliable API for regularly updated market prices.",
      "Add category-based filtering for different essential commodities.",
      "Implement search functionality to find products quickly.",
      "Display historical price data and price comparison charts.",
      "Add district-wise market price comparisons.",
      "Provide price change indicators to highlight increases and decreases.",
    ],
  },

  {
    id: 3,
    title: "FitLog",
    image: project3,
    category: "Fitness & Workout Planner",
    technologies: [
      "Next.js",
      "Tailwind CSS",
      "JavaScript (ES6+)",
      "App router",
      "LocalStorage",
    ],
    description:
      "FitLog is a user-friendly fitness and workout planning web application designed to help users explore workout plans and organize their fitness routines. Users can browse available exercises, save their preferred workout plans, and add exercises to their personal workout list for easy access. Built with React and Tailwind CSS, the application features a clean, responsive interface and uses LocalStorage to preserve saved workout data across browser sessions. FitLog aims to make workout planning more convenient and help users stay organized with their fitness goals.",
    live: "https://fit-log-steel.vercel.app/",
    github: "https://github.com/DevMohim/B14-A6-FitLog",
    challenges: [
      "Managing workout plan selection and personal workout list state in React.",
      "Using LocalStorage to persist saved workout plans across browser sessions.",
      "Preventing duplicate exercises from being added to the workout list.",
      "Building reusable components to display workout information consistently.",
      "Creating a responsive and user-friendly interface for different screen sizes.",
    ],
    future: [
      "Add user authentication and personalized fitness profiles.",
      "Implement workout progress tracking and completion status.",
      "Add custom workout plan creation and editing features.",
      "Introduce workout categories and difficulty-based filtering.",
      "Add weekly workout schedules and fitness goal tracking.",
      "Include workout history and progress visualization charts.",
    ],
  },
];

export default projects;
