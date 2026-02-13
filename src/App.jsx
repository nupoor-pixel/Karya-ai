// App.jsx
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import './App.css';
import './styles/preferences.css';
import { PreferencesProvider } from './contexts/PreferencesContext';

// Pages
import HomePage from './pages/HomePage.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import WelcomeOnboard from './components/onboarding-owner/Welcomeonboard.jsx';
import ProfileSetup from './components/onboarding-owner/Profilesetup.jsx';
import PlatformUsage from './components/onboarding-owner/PlatformUsage.jsx';
import CompanyDetails from './components/onboarding-owner/CompanyDetails.jsx';
import BrandSetup from './components/onboarding-owner/Brandsetup.jsx';
import ICPDefinition from './components/onboarding-owner/ICP.jsx';
import MarketingActivities from './components/onboarding-owner/MarketingActivities.jsx';
import QuickWins from './components/onboarding-owner/Quickwins.jsx';
import ExpertProfileSetup from './components/onboarding-expert/ExpertProfileSetup.jsx';
import ExpertSkills from './components/onboarding-expert/ExpertSkills.jsx';
import ExpertServices from './components/onboarding-expert/ExpertServices.jsx';
import ExpertPortfolio from './components/onboarding-expert/ExpertPortfolio.jsx';
import BusinessLanding from './pages/owner/BusinessLanding.jsx';
import ExpertLanding from './pages/expert/ExpertLanding.jsx';
import ExpertMarketplace from './pages/owner/ExpertMarketplace.jsx';
import ExpertProfile from './pages/expert/ExpertProfile.jsx';
import CaseStudyDetail from './pages/expert/CaseStudyDetail.jsx';
import BusinessDashboard from './pages/owner/BusinessDashboard.jsx';
import ExpertDashboard from './pages/expert/ExpertDashboard.jsx';
import ProjectWorkspace from './pages/owner/ProjectWorkspace.jsx';
import KnowledgeBase from './pages/owner/KnowledgeBase.jsx';
import LegalCompliance from './pages/LegalCompliance.jsx';
import SupportHelp from './pages/SupportHelp.jsx';
import Preferences from './pages/Preferences.jsx';
import PreferencesTest from './pages/PreferencesTest.jsx';
import LeadsDashboard from './components/leads/LeadsDashboard.jsx';
import LeadsSearch from './components/leads/LeadsSearch.jsx';

const DebugNotFound = () => {
  const loc = useLocation();
  return <div style={{ padding: 20, color: 'white' }}>No route matched: {loc.pathname}</div>;
};

// import Onboarding from './pages/Onboarding';
// import Dashboard from './pages/Dashboard';
// import Experts from './pages/Experts';
// import Chat from './pages/Chat';
// import Projects from './pages/Projects';
// import Settings from './pages/Settings';
//import NotFound from './pages/NotFound';

// Components
//import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <PreferencesProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/business-landing" element={<BusinessLanding />} />
        <Route path="/expert-landing" element={<ExpertLanding />} />
        <Route path="/business-dashboard" element={<BusinessDashboard />} />
         <Route path="/knowledge-base" element={<KnowledgeBase />} />
        <Route path="/business-dashboard/project-workspace/:projectId" element={<ProjectWorkspace />} />
        <Route path="/legal-compliance" element={<LegalCompliance />} />
        <Route path="/support-help" element={<SupportHelp />} />
        <Route path="/preferences" element={<Preferences />} />
        <Route path="/preferences-test" element={<PreferencesTest />} />
        <Route path="/expert-dashboard" element={<ExpertDashboard />} />
        

        

          
        <Route path="/onboarding-owner/welcome" element={<WelcomeOnboard />} />
        <Route path="/onboarding-owner/profile-setup" element={<ProfileSetup />} />
        <Route path="/onboarding-owner/platform-usage" element={<PlatformUsage />} />
        <Route path="/onboarding-owner/company-details" element={<CompanyDetails />} />
        <Route path="/onboarding-owner/brand-setup" element={<BrandSetup />} />
        <Route path="/onboarding-owner/icp-definition" element={<ICPDefinition />} />
        <Route path="/onboarding-owner/marketing-activities" element={<MarketingActivities />} />
        <Route path="/onboarding-owner/quick-wins" element={<QuickWins />} />


        <Route path="/onboarding-expert/profile-setup" element={<ExpertProfileSetup />} />
        <Route path="/onboarding-expert/skills" element={<ExpertSkills />} />
        <Route path="/onboarding-expert/services" element={<ExpertServices />} />
        <Route path="/onboarding-expert/portfolio" element={<ExpertPortfolio />} />


        <Route path="/expert-marketplace" element={<ExpertMarketplace />} />
        <Route path="/expert-profile/:expertId" element={<ExpertProfile />} />
        <Route path="/expert-profile/:expertId/case-study/:caseStudyId" element={<CaseStudyDetail />} />

       



        {/* Leads Routes */}
        <Route path="/leads" element={<LeadsDashboard />} />
        <Route path="/leads/search" element={<LeadsSearch />} />

        {/* Protected Routes - Require Authentication
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/experts" element={<Experts />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
         */}
       

        {/* 404 Not Found */}
        {/* <Route path="*" element={<DebugNotFound />} /> */}
        {/* <Route path="/404" element={<NotFound />} />
        <Route path="*" element={<Navigate to="/404" replace />} /> */}
      </Routes>
    </BrowserRouter>
    </PreferencesProvider>
  );
}

export default App;