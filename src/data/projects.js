import project1 from "../assets/projectsImage/pizza-hub-black.vercel.app-2026-11-27-1648.png";
import project2 from "../assets/projectsImage/go-gather-devx.vercel.app-2026-11-27-1646.png";
import project3 from "../assets/projectsImage/bazar-dor.png";


const projects = [
  {
    id: 1,
    title: "PizzaHub",
    image: project1,
    category: "Food & Delivery",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Better Auth",
      "Stripe",
      "ImgBB",
      "Vercel",
      "Render",
    ],
    description:
      "PizzaHub is a full-stack, role-based pizza ordering and delivery platform. Customers browse local pizza shops, search and filter the menu, and place orders with a delivery date and address. Vendors manage their restaurant menus, publish items for admin approval, and accept or reject incoming orders. Admins moderate menu items, block or unblock users, and review all transactions. Vendors can upgrade to a Premium subscription through Stripe Checkout, and Premium is activated only after a verified Stripe webhook. The project demonstrates authentication with JWT and server-side role verification, RESTful API design with Express, MongoDB data modeling with ownership checks, payment integration with webhooks, and a responsive, themed user interface.",
    live: "https://pizza-hub-black.vercel.app",
    github: "https://github.com/DevMohim/PizzaHub",
    challenges: [
      "Implemented role-based access control with JWT verification and server-side role checks on every protected API.",
      "Built advanced menu search, category and location filters, and price sorting with escaped regex queries.",
      "Integrated Stripe Checkout and webhooks so Premium status is activated only after verified payment.",
      "Enforced free-plan limits of 3 active menu items on the server.",
      "Designed ownership checks so vendors and customers can only modify their own items and orders.",
      "Handled deployment across Vercel (frontend) and Render (backend), including CORS and environment configuration.",
      "Built a responsive, pizza-themed UI with reusable shadcn/ui components and role-based dashboards.",
    ],
    future: [
      "Real-time order status updates for customers and vendors.",
      "Customer reviews and ratings for menu items.",
      "Favorites and wishlist for customers.",
      "Email notifications when orders are accepted or rejected.",
      "Order status timeline on the order details page.",
      "Dark and light mode toggle.",
      "Premium vendor analytics dashboard.",
    ],
  },
  {
    id: 2,
    title: "GoGather",
    image: project2,
    category: "Social Events",
    technologies: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "shadcn/ui",
      "Express.js",
      "MongoDB",
      "Better Auth",
      "Google OAuth",
      "JWT",
      "next-themes",
      "Framer Motion",
    ],
    description:
      "GoGather is a modern social events management platform where anyone can create, discover, and join events, from workshops and meetups to conferences. Users can publish an event in minutes with a title, date, venue, thumbnail, category, and description, then reserve their spot with a single click. Each event shows the organizer's profile and a live list of attendees, and users can manage the events they host from a dedicated dashboard. Visitors can browse upcoming events sorted by date and filter them by type. The platform supports sign-up and login with email and password or Google through Better Auth, a personalized profile with an editable display name and avatar, and a dark and light theme with a fully responsive layout. The project demonstrates full-stack development with a Next.js frontend, an Express and MongoDB REST API, JWT-protected routes, and date validation that prevents selecting past dates.",
    live: "https://go-gather-devx.vercel.app",
    github: "https://github.com/DevMohim/GoGather-Client",
    challenges: [
      "Built one-click event joining that saves each event to the user's Joined Events list.",
      "Displayed a live attendee list and organizer profile on every event page.",
      "Added date validation so past dates cannot be selected when creating or editing events.",
      "Implemented email/password and Google OAuth authentication with Better Auth and JWT-protected API routes.",
      "Created a dashboard where users can edit or delete their own events, sorted by upcoming date.",
      "Built event type filtering and date-sorted discovery for upcoming events.",
      "Implemented a dark and light theme with a custom green-tinted dark palette and a responsive layout.",
    ],
    future: [
      "Real-time attendee counter updates without page refresh.",
      "Event reminders by email before the event date.",
      "Map view for event venues.",
      "Calendar export for joined events.",
      "Event comments and discussion threads.",
    ],
  },
  {
    id: 3,
    title: "Bazar-Dor",
    image: project3,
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

  
];

export default projects;
