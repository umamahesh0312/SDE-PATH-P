/**
 * React Context providers
 * Place all context definitions and providers here
 */

// Example:
// import { createContext, useContext, useCallback, useState } from 'react';
//
// interface AppContextType {
//   theme: 'light' | 'dark';
//   toggleTheme: () => void;
// }
//
// const AppContext = createContext<AppContextType | undefined>(undefined);
//
// export const AppProvider = ({ children }: { children: React.ReactNode }) => {
//   const [theme, setTheme] = useState<'light' | 'dark'>('light');
//
//   const toggleTheme = useCallback(() => {
//     setTheme(prev => prev === 'light' ? 'dark' : 'light');
//   }, []);
//
//   return (
//     <AppContext.Provider value={{ theme, toggleTheme }}>
//       {children}
//     </AppContext.Provider>
//   );
// };
//
// export const useAppContext = () => {
//   const context = useContext(AppContext);
//   if (!context) {
//     throw new Error('useAppContext must be used within AppProvider');
//   }
//   return context;
// };
