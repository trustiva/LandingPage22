import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { LanguageProvider } from "./hooks/useLanguage";
import Home from "./pages/home";
import StudyAbroad from "./pages/study-abroad";
import CountryDashboard from "./pages/country-dashboard";
import AllCountries from "./pages/all-countries";
import Universities from "./pages/universities";
import UniversityDetail from "./pages/university-detail";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/studyabroad" component={StudyAbroad} />
      <Route path="/countries" component={AllCountries} />
      <Route path="/country/:country" component={CountryDashboard} />
      <Route path="/universities/:country" component={Universities} />
      <Route path="/university/:country/:university" component={UniversityDetail} />
      <Route component={NotFound} />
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
