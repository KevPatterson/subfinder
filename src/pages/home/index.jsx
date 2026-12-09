import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthenticatedHeader from "components/ui/AuthenticatedHeader";
import HeroSection from "./components/HeroSection";
import SearchBar from "./components/SearchBar";
import LanguageSelector from "./components/LanguageSelector";
import PopularSearches from "./components/PopularSearches";
import { useAuth } from "../../contexts/AuthContext";
import { supabase } from "../../lib/supabase";

const Home = () => {
  const [query, setQuery] = useState("");
  const [selectedLanguage, setSelectedLanguage] = useState("es");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { user, signOut } = useAuth();

  const handleSearch = () => {
    if (!query?.trim()) return;

    if (user) {
      supabase
        ?.from('search_history')
        ?.insert({
          user_id: user?.id,
          query: query?.trim(),
          language: selectedLanguage,
        })
        ?.then(() => {})
        ?.catch(() => {});
    }

    navigate("/results", { state: { query: query?.trim(), language: selectedLanguage } });
  };

  const handlePopularSelect = (term) => {
    setQuery(term);
  };

  const handleLogout = async () => {
    try {
      await signOut();
    } catch (err) {
      // ignore
    }
    navigate("/login");
  };

  const userName = user?.user_metadata?.full_name || user?.email || '';

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: "var(--color-background)" }}
    >
      <AuthenticatedHeader
        isAuthenticated={!!user}
        userName={userName}
        onLogout={handleLogout}
      />
      <main className="flex-1 flex flex-col items-center justify-center px-4 md:px-6 lg:px-8 py-12 md:py-16">
        <div className="w-full max-w-2xl mx-auto">
          <HeroSection />

          <div className="space-y-4">
            <LanguageSelector
              selectedLanguage={selectedLanguage}
              onLanguageChange={setSelectedLanguage}
            />
            <SearchBar
              query={query}
              onQueryChange={setQuery}
              onSubmit={handleSearch}
              isLoading={isLoading}
            />
          </div>

          <PopularSearches onSelect={handlePopularSelect} />
        </div>
      </main>
      <footer
        className="py-4 text-center text-xs border-t"
        style={{
          borderColor: "var(--color-border)",
          color: "var(--color-muted-foreground)",
          fontFamily: "var(--font-mono)",
        }}
      >
        &copy; {new Date()?.getFullYear()} SubFinder · Todos los derechos reservados
      </footer>
    </div>
  );
};

export default Home;