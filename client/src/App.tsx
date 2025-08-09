import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { LanguageProvider } from "./hooks/useLanguage";
import { useAuth } from "./hooks/useAuth";
import Home from "./pages/home";
import StudyAbroad from "./pages/study-abroad";
import CountryDashboard from "./pages/country-dashboard";
import AllCountries from "./pages/all-countries";
import Universities from "./pages/universities";
import UniversityDetail from "./pages/university-detail";
import Dashboard from "./pages/dashboard";
import Programs from "./pages/programs";
import Profile from "./pages/profile";
import Applications from "./pages/applications";
import Purchases from "./pages/purchases";
import Solutions from "./pages/solutions";
import Landing from "./pages/landing";
import NotFound from "@/pages/not-found";

function Router() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <Switch>
      {!isAuthenticated ? (
        <>
          <Route path="/" component={Landing} />
          <Route path="/studyabroad" component={StudyAbroad} />
          <Route path="/countries" component={AllCountries} />
          <Route path="/country/:country" component={CountryDashboard} />
          <Route path="/universities/:country" component={Universities} />
          <Route path="/university/:country/:university" component={UniversityDetail} />
          <Route path="/solutions" component={Solutions} />
          <Route component={Landing} />
        </>
      ) : (
        <>
          <Route path="/" component={Home} />
          <Route path="/dashboard" component={Dashboard} />
          <Route path="/programs" component={Programs} />
          <Route path="/profile" component={Profile} />
          <Route path="/applications" component={Applications} />
          <Route path="/purchases" component={Purchases} />
          <Route path="/studyabroad" component={StudyAbroad} />
          <Route path="/countries" component={AllCountries} />
          <Route path="/country/:country" component={CountryDashboard} />
          <Route path="/universities/:country" component={Universities} />
          <Route path="/university/:country/:university" component={UniversityDetail} />
          <Route path="/solutions" component={Solutions} />
          <Route component={NotFound} />
        </>
      )}
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <LanguageProvider>
          <Toaster />
          <Router />
        </LanguageProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
