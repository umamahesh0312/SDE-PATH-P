# Pages Directory

This folder contains page components that represent different routes/views in your application.

## Structure

```
pages/
├── Home/
│   ├── Home.tsx
│   └── Home.css
├── About/
│   ├── About.tsx
│   └── About.css
└── NotFound/
    ├── NotFound.tsx
    └── NotFound.css
```

## Guidelines

- Each page should be in its own folder
- Keep page components focused on layout and composition
- Use smaller components from the `components/` folder for UI elements
- Connect to services and hooks as needed
- Follow the naming convention: `PageName.tsx` for the main component
