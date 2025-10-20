import { useEffect, useState } from 'react';
import { Toaster } from '@/components/ui/toaster';
import { Toaster as Sonner } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { storage } from '@/lib/storage';
import Onboarding from './components/Onboarding';
import Dashboard from './pages/Dashboard';
import LogFood from './pages/LogFood';
import Goals from './pages/Goals';
import Chat from './pages/Chat';
import Meals from './pages/Meals';
import CreateMeal from './pages/CreateMeal';
import Settings from './pages/Settings';
import NotFound from './pages/NotFound';

const queryClient = new QueryClient();

const App = () => {
  const [isOnboarded, setIsOnboarded] = useState<boolean | null>(null);

  useEffect(() => {
    const profile = storage.getProfile();
    setIsOnboarded(profile?.onboarded ?? false);
  }, []);

  if (isOnboarded === null) {
    return null; // Loading state
  }

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route 
              path="/" 
              element={isOnboarded ? <Navigate to="/dashboard" /> : <Onboarding />} 
            />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/log-food" element={<LogFood />} />
            <Route path="/goals" element={<Goals />} />
            <Route path="/chat" element={<Chat />} />
            <Route path="/meals" element={<Meals />} />
            <Route path="/create-meal" element={<CreateMeal />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
