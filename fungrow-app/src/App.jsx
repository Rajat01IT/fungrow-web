import { Routes, Route, Outlet, useOutletContext } from "react-router-dom";
import { useState, useLayoutEffect } from "react";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import ScrollProgressBar from "./components/ui/ScrollProgressBar";
import BackToTop from "./components/ui/BackToTop";

import HomePage from "./pages/HomePage";
import TeenPage from "./pages/TeenPage";
import CompanyPage from "./pages/CompanyPage";
import ProjectsPage from "./pages/ProjectsPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";

import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";

// Placeholder component
const Placeholder = ({ title }) => (
  <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-dark-800 pt-24 md:pt-32">
    <h1 className="text-4xl font-bold text-secondary dark:text-white">
      {title}
    </h1>
  </div>
);

// Root container
const AppContainer = () => {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== "undefined") {
      if (
        localStorage.theme === "dark" ||
        (!("theme" in localStorage) &&
          window.matchMedia("(prefers-color-scheme: dark)").matches)
      ) {
        return true;
      }
    }

    return false;
  });

  useLayoutEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
      localStorage.theme = "dark";
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.theme = "light";
    }
  }, [isDark]);

  const toggleDark = () => {
    setIsDark((prev) => !prev);
  };

  return (
    <div className="bg-white dark:bg-dark-900 text-secondary dark:text-gray-300 font-sans">
      <Outlet context={{ isDark, toggleDark }} />
    </div>
  );
};

// Main layout
const MainLayout = () => {
  const { isDark, toggleDark } = useOutletContext();

  return (
    <>
      <ScrollProgressBar />

      <Navbar isDark={isDark} toggleDark={toggleDark} />

      <main>
        <Outlet />
      </main>

      <Footer />

      <BackToTop />
    </>
  );
};

// Auth layout
const AuthLayout = () => {
  return (
    <main>
      <Outlet />
    </main>
  );
};

function App() {
  return (
    <Routes>
      <Route element={<AppContainer />}>
        {/* Main Website */}
        <Route element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path="teen" element={<TeenPage />} />
          <Route path="company" element={<CompanyPage />} />
          <Route path="projects" element={<ProjectsPage />} />
          <Route path="pricing" element={<Placeholder title="Pricing" />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="careers" element={<Placeholder title="Careers" />} />
          <Route path="blog" element={<Placeholder title="Blog" />} />
          <Route path="help" element={<Placeholder title="Help Center" />} />
          <Route
            path="privacy"
            element={<Placeholder title="Privacy Policy" />}
          />
          <Route
            path="terms"
            element={<Placeholder title="Terms of Service" />}
          />
          <Route
            path="cookies"
            element={<Placeholder title="Cookie Policy" />}
          />
          <Route
            path="*"
            element={<Placeholder title="404 - Page Not Found" />}
          />
        </Route>

        {/* Authentication */}
        <Route element={<AuthLayout />}>
          <Route path="login" element={<LoginPage />} />
          <Route path="signup" element={<SignupPage />} />
          <Route path="signup-company" element={<SignupPage />} />
          <Route
            path="forgot-password"
            element={<ForgotPasswordPage />}
          />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;