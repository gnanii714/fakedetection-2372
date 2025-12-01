import { ThemeProvider } from "@/components/ThemeProvider";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AutumnProvider } from "autumn-js/react";
import { StrictMode } from "react";
import ReactDOM from "react-dom/client";
import App from "./app.tsx";
import "./styles/global.css";

const queryClient = new QueryClient();

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').then(
      (registration) => {
        console.log('Service Worker registered successfully:', registration.scope);
        
        registration.addEventListener('updatefound', () => {
          const newWorker = registration.installing;
          if (newWorker) {
            newWorker.addEventListener('statechange', () => {
              if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                console.log('New version available! Please refresh.');
              }
            });
          }
        });
      },
      (error) => {
        console.error('Service Worker registration failed:', error);
      }
    );
  });
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider>
      <AutumnProvider betterAuthUrl={import.meta.env.VITE_BETTER_AUTH_URL}>
        <QueryClientProvider client={queryClient}>
          <App />
        </QueryClientProvider>
      </AutumnProvider>
    </ThemeProvider>
  </StrictMode>
);
