
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Index from "./pages/Index";
import KYCForm from "./pages/KYCForm";
import Passport from "./pages/Passport";
import NotFound from "./pages/NotFound";
import Navbar from "./components/Navbar";

// Create context for user data
import React from "react";

export interface UserData {
  fullName: string;
  email: string;
  dob: string;
  country: string;
  photo: string | null;
  did: string | null;
  walletConnected: boolean;
  walletAddress?: string;
}

export const UserContext = React.createContext<{
  userData: UserData;
  setUserData: React.Dispatch<React.SetStateAction<UserData>>;
}>({
  userData: {
    fullName: "",
    email: "",
    dob: "",
    country: "",
    photo: null,
    did: null,
    walletConnected: false,
  },
  setUserData: () => { },
});

const queryClient = new QueryClient();

const App = () => {
  const [userData, setUserData] = useState<UserData>({
    fullName: "",
    email: "",
    dob: "",
    country: "",
    photo: null,
    did: null,
    walletConnected: false,
  });

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <UserContext.Provider value={{ userData, setUserData }}>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Navbar />
            <div className="pt-16"> {/* Add padding to account for fixed navbar */}
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/kyc" element={<KYCForm />} />
                <Route path="/passport" element={<Passport />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </div>
          </BrowserRouter>
        </UserContext.Provider>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
