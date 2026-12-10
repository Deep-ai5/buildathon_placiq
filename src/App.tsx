import { useEffect } from "react";
import { HashRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import Shell from "./components/Shell";
import Toaster from "./components/Toaster";
import Landing from "./pages/Landing";
import Explore from "./pages/Explore";
import Dashboard from "./pages/Dashboard";
import Batches from "./pages/Batches";
import { Candidates, CandidateProfile } from "./pages/Candidates";
import JDMatcher from "./pages/JDMatcher";
import TestRooms from "./pages/TestRooms";
import Gateway from "./pages/Gateway";
import Architecture from "./pages/Architecture";
import Portal from "./pages/Portal";

import LearnShell from "./pages/learn/LearnShell";
import { Home, Readiness, Profile } from "./pages/learn/Overview";
import { Dsa, Coding, Copilot, Memory } from "./pages/learn/LearnViews";
import { Resume, Portfolio, Analyzer, Projects } from "./pages/learn/BuildViews";
import { Career, Company, Passport, Github, Hiring, Rewards, Settings } from "./pages/learn/CareerViews";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <Toaster />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/explore" element={<Explore />} />

        <Route path="/enterprise" element={<Shell />}>
          <Route index element={<Dashboard />} />
          <Route path="batches" element={<Batches />} />
          <Route path="candidates" element={<Candidates />} />
          <Route path="candidates/:id" element={<CandidateProfile />} />
          <Route path="jd-match" element={<JDMatcher />} />
          <Route path="rooms" element={<TestRooms />} />
          <Route path="gateway" element={<Gateway />} />
          <Route path="architecture" element={<Architecture />} />
        </Route>

        <Route path="/learn" element={<LearnShell />}>
          <Route index element={<Home />} />
          <Route path="readiness" element={<Readiness />} />
          <Route path="profile" element={<Profile />} />
          <Route path="dsa" element={<Dsa />} />
          <Route path="coding" element={<Coding />} />
          <Route path="copilot" element={<Copilot />} />
          <Route path="memory" element={<Memory />} />
          <Route path="resume" element={<Resume />} />
          <Route path="portfolio" element={<Portfolio />} />
          <Route path="analyzer" element={<Analyzer />} />
          <Route path="projects" element={<Projects />} />
          <Route path="career" element={<Career />} />
          <Route path="company" element={<Company />} />
          <Route path="passport" element={<Passport />} />
          <Route path="github" element={<Github />} />
          <Route path="hiring" element={<Hiring />} />
          <Route path="rewards" element={<Rewards />} />
          <Route path="settings" element={<Settings />} />
        </Route>

        <Route path="/candidate" element={<Shell />}>
          <Route index element={<Portal />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </HashRouter>
  );
}
