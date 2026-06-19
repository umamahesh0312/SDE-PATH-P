// src/data/topicContent.ts
// NEW FILE — learning content for every topic
// TopicLearning page reads from this using resourceId from the URL
// Structure: intro → concepts → practice → extras (links)

export interface TopicSection {
  title: string;
  content: string;
}

export interface TopicExtra {
  label: string;
  url: string;
}

export interface TopicContent {
  title: string;
  intro: string;
  sections: TopicSection[];
  practice: string[];
  extras: TopicExtra[];
}

export const topicContent: Record<string, TopicContent> = {

  html: {
    title: 'HTML',
    intro: 'HTML (HyperText Markup Language) is the standard language for creating web pages. It describes the structure of a page using elements and tags.',
    sections: [
      { title: 'What is HTML?', content: 'HTML uses elements represented by tags like <h1>, <p>, <div> to structure content on a web page. Every webpage you visit is built on HTML.' },
      { title: 'Core Concepts', content: 'Key concepts include: Document structure (DOCTYPE, html, head, body), Semantic elements (header, nav, main, footer), Forms and inputs, Tables, Links and images, Attributes and metadata.' },
      { title: 'HTML5 Features', content: 'HTML5 introduced semantic tags, audio/video elements, canvas for graphics, local storage, and new form input types like email, date, and range.' },
    ],
    practice: [
      'Build a personal portfolio page using only HTML',
      'Create a form with validation attributes',
      'Build a table showing a weekly schedule',
      'Create a webpage with semantic HTML5 structure',
    ],
    extras: [
      { label: 'MDN HTML Guide', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML' },
      { label: 'W3Schools HTML', url: 'https://www.w3schools.com/html' },
      { label: 'HTML Reference', url: 'https://htmlreference.io' },
    ],
  },

  css: {
    title: 'CSS',
    intro: 'CSS (Cascading Style Sheets) is used to style and layout web pages — controlling colors, fonts, spacing, and positioning of HTML elements.',
    sections: [
      { title: 'What is CSS?', content: 'CSS rules consist of a selector and declarations. Selectors target HTML elements and declarations define how they look — color, size, layout, etc.' },
      { title: 'Core Concepts', content: 'Box model (margin, padding, border), Flexbox for 1D layouts, CSS Grid for 2D layouts, Positioning (static, relative, absolute, fixed), Responsive design with media queries, CSS variables and custom properties.' },
      { title: 'Modern CSS', content: 'Modern CSS includes: CSS animations and transitions, CSS custom properties (variables), CSS Grid and Subgrid, Container queries, Logical properties.' },
    ],
    practice: [
      'Recreate a landing page layout using Flexbox',
      'Build a responsive card grid using CSS Grid',
      'Create a CSS animation for a loading spinner',
      'Build a dark/light theme toggle using CSS variables',
    ],
    extras: [
      { label: 'MDN CSS Guide', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS' },
      { label: 'CSS Tricks', url: 'https://css-tricks.com' },
      { label: 'Flexbox Froggy', url: 'https://flexboxfroggy.com' },
      { label: 'CSS Grid Garden', url: 'https://cssgridgarden.com' },
    ],
  },

  javascript: {
    title: 'JavaScript',
    intro: 'JavaScript is the programming language of the web. It makes pages interactive and dynamic — handling events, updating the DOM, and communicating with servers.',
    sections: [
      { title: 'What is JavaScript?', content: 'JS runs in the browser and on servers (via Node.js). It is a dynamically typed, interpreted language supporting object-oriented, functional, and event-driven programming.' },
      { title: 'Core Concepts', content: 'Variables (var, let, const), Data types, Functions and arrow functions, DOM manipulation, Events and listeners, Promises and async/await, Fetch API, ES6+ features (destructuring, spread, modules).' },
      { title: 'Advanced Topics', content: 'Closures, Prototype chain and inheritance, Event loop and call stack, Error handling, Modules (CommonJS, ESM), Regular expressions.' },
    ],
    practice: [
      'Build a todo list app with localStorage',
      'Create a weather app using a public API',
      'Build a quiz app with score tracking',
      'Implement a debounce and throttle function from scratch',
    ],
    extras: [
      { label: 'MDN JavaScript', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript' },
      { label: 'javascript.info', url: 'https://javascript.info' },
      { label: 'Eloquent JavaScript', url: 'https://eloquentjavascript.net' },
    ],
  },

  react: {
    title: 'React',
    intro: 'React is a JavaScript library for building user interfaces using a component-based architecture. It efficiently updates the DOM using a virtual DOM.',
    sections: [
      { title: 'What is React?', content: 'React lets you build UIs out of reusable components. Each component manages its own state and renders based on props and state changes.' },
      { title: 'Core Concepts', content: 'JSX syntax, Functional components, Props and State, Hooks (useState, useEffect, useContext), Component lifecycle, Conditional rendering, Lists and keys, Forms.' },
      { title: 'Ecosystem', content: 'React Router for navigation, Redux/Zustand for state management, React Query for server state, Styled Components / Tailwind for styling, Vite / Next.js for build tooling.' },
    ],
    practice: [
      'Build a task manager app with React hooks',
      'Create a shopping cart with global state',
      'Build a multi-page app with React Router',
      'Fetch and display data from a REST API',
    ],
    extras: [
      { label: 'React Official Docs', url: 'https://react.dev' },
      { label: 'React Tutorial', url: 'https://react.dev/learn' },
      { label: 'Scrimba React Course', url: 'https://scrimba.com/learn/learnreact' },
    ],
  },

  typescript: {
    title: 'TypeScript',
    intro: 'TypeScript is a strongly typed superset of JavaScript that compiles to plain JS. It adds static typing, interfaces, and better tooling support.',
    sections: [
      { title: 'What is TypeScript?', content: 'TypeScript adds type annotations to JavaScript, catching errors at compile time rather than runtime. It integrates with all major JS frameworks.' },
      { title: 'Core Concepts', content: 'Type annotations, Interfaces vs Types, Generics, Union and Intersection types, Enums, Type inference, Utility types (Partial, Pick, Omit), Modules and namespaces.' },
      { title: 'TypeScript with React', content: 'Typing props with interfaces, Typing hooks (useState<T>), Typing event handlers, Typing API responses, tsconfig.json configuration.' },
    ],
    practice: [
      'Convert a JavaScript project to TypeScript',
      'Build a typed React component library',
      'Create a generic data fetching hook',
      'Type a full REST API client',
    ],
    extras: [
      { label: 'TypeScript Official Docs', url: 'https://www.typescriptlang.org/docs' },
      { label: 'TypeScript Handbook', url: 'https://www.typescriptlang.org/docs/handbook/intro.html' },
      { label: 'Total TypeScript', url: 'https://www.totaltypescript.com' },
    ],
  },

  nodejs: {
    title: 'Node.js',
    intro: 'Node.js is a JavaScript runtime built on Chrome\'s V8 engine. It lets you run JavaScript on the server side, enabling backend development with JS.',
    sections: [
      { title: 'What is Node.js?', content: 'Node.js is event-driven and non-blocking, making it efficient for I/O-heavy applications like APIs, real-time apps, and streaming.' },
      { title: 'Core Concepts', content: 'Event loop, Modules (require/import), File system (fs), HTTP module, npm and package management, Environment variables, Streams and buffers, Error handling.' },
      { title: 'Building APIs', content: 'Creating HTTP servers, Routing, Middleware pattern, Reading request body, Sending JSON responses, Connecting to databases, Authentication with JWT.' },
    ],
    practice: [
      'Build a simple REST API with the http module',
      'Create a CLI tool using Node.js',
      'Build a file watcher that logs changes',
      'Create a chat server using Node.js and WebSockets',
    ],
    extras: [
      { label: 'Node.js Official Docs', url: 'https://nodejs.org/en/docs' },
      { label: 'Node.js Best Practices', url: 'https://github.com/goldbergyoni/nodebestpractices' },
      { label: 'The Odin Project Node', url: 'https://www.theodinproject.com/paths/full-stack-javascript' },
    ],
  },

  mongodb: {
    title: 'MongoDB',
    intro: 'MongoDB is a NoSQL document database that stores data in flexible, JSON-like BSON documents instead of rows and columns like relational databases.',
    sections: [
      { title: 'What is MongoDB?', content: 'MongoDB stores data as documents in collections. It is schema-flexible, horizontally scalable, and great for applications with varying data structures.' },
      { title: 'Core Concepts', content: 'Collections and Documents, BSON data types, CRUD operations, Query operators ($eq, $gt, $in, etc.), Indexes, Aggregation pipeline, Schema design patterns.' },
      { title: 'MongoDB with Node.js', content: 'Mongoose ODM, Schema and Model definition, Validation, Population (references), Transactions, Connection pooling, Atlas cloud setup.' },
    ],
    practice: [
      'Build a blog API with MongoDB and Mongoose',
      'Create an aggregation pipeline for analytics',
      'Implement full-text search with MongoDB Atlas Search',
      'Design a schema for an e-commerce product catalog',
    ],
    extras: [
      { label: 'MongoDB Official Docs', url: 'https://www.mongodb.com/docs' },
      { label: 'MongoDB University', url: 'https://learn.mongodb.com' },
      { label: 'Mongoose Docs', url: 'https://mongoosejs.com/docs' },
    ],
  },

  docker: {
    title: 'Docker',
    intro: 'Docker is a platform for packaging, distributing, and running applications in containers — isolated environments that include everything the app needs to run.',
    sections: [
      { title: 'What is Docker?', content: 'Containers package code and dependencies together, ensuring your app runs the same everywhere — on your laptop, a server, or in the cloud.' },
      { title: 'Core Concepts', content: 'Images vs Containers, Dockerfile instructions (FROM, RUN, COPY, EXPOSE, CMD), docker build and docker run, Volumes for data persistence, Networks for container communication, Docker Hub registry.' },
      { title: 'Docker Compose', content: 'Docker Compose lets you define multi-container apps in a YAML file. Services, networks, and volumes are defined and started with docker compose up.' },
    ],
    practice: [
      'Containerize a Node.js Express API',
      'Set up a React + Node + MongoDB stack with Docker Compose',
      'Create a multi-stage Dockerfile for production builds',
      'Push a custom image to Docker Hub',
    ],
    extras: [
      { label: 'Docker Official Docs', url: 'https://docs.docker.com' },
      { label: 'Play with Docker', url: 'https://labs.play-with-docker.com' },
      { label: 'Docker Curriculum', url: 'https://docker-curriculum.com' },
    ],
  },

  // ── Generic fallback for topics without custom content ──
  // All other resourceIds will use this pattern with their title filled in

};

// Helper — returns content for a topic or a generic fallback
export function getTopicContent(resourceId: string): TopicContent {
  if (topicContent[resourceId]) return topicContent[resourceId];

  // Generic fallback for topics not yet in the file
  const title = resourceId
    .split('-')
    .map(w => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');

  return {
    title,
    intro: `${title} is an important concept in software engineering. Master it to level up your skills.`,
    sections: [
      { title: 'Introduction', content: `${title} covers foundational concepts that are essential for building real-world applications. Start with the basics and progressively tackle advanced topics.` },
      { title: 'Key Concepts', content: 'Study the core principles, understand the underlying theory, and apply your knowledge through hands-on projects and exercises.' },
      { title: 'Best Practices', content: 'Follow industry best practices, study open source codebases, and build projects that demonstrate your understanding of the topic.' },
    ],
    practice: [
      `Build a project that uses ${title}`,
      `Read the official documentation for ${title}`,
      `Complete coding exercises focused on ${title}`,
      `Contribute to an open source project that uses ${title}`,
    ],
    extras: [
      { label: `Search ${title} on MDN`, url: `https://developer.mozilla.org/en-US/search?q=${encodeURIComponent(title)}` },
      { label: `${title} on Wikipedia`, url: `https://en.wikipedia.org/wiki/${encodeURIComponent(title)}` },
    ],
  };
}