# Components Directory

This folder contains reusable UI components that can be used across multiple pages.

## Structure

```
components/
├── Common/
│   ├── Header/
│   │   ├── Header.tsx
│   │   └── Header.css
│   ├── Footer/
│   │   ├── Footer.tsx
│   │   └── Footer.css
│   └── Navbar/
│       ├── Navbar.tsx
│       └── Navbar.css
├── Button/
│   ├── Button.tsx
│   └── Button.css
├── Card/
│   ├── Card.tsx
│   └── Card.css
└── Modal/
    ├── Modal.tsx
    └── Modal.css
```

## Guidelines

- Create reusable components that can be used multiple times
- Keep components small and focused on a single responsibility
- Always include PropTypes or TypeScript interfaces
- Write self-contained styles (CSS modules or inline styles)
- Document complex components with JSDoc comments
