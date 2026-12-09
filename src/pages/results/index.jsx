import React, { useState, useEffect, useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import AuthenticatedHeader from "components/ui/AuthenticatedHeader";
import SubtitleCard from "./components/SubtitleCard";
import ResultsHeader from "./components/ResultsHeader";
import EmptyState from "./components/EmptyState";
import LoadingGrid from "./components/LoadingGrid";
import ToastNotification from "./components/ToastNotification";
import ApiErrorBanner from "./components/ApiErrorBanner";
import { useAuth } from "../../contexts/AuthContext";
import { addFavorite, removeFavorite, getFavoriteId, getFavorites } from "../../services/favoritesService";
import { searchAllSources } from "../../services/subtitleSearchService";

let toastCounter = 0;
const createToast = (message, type = "info") => ({
  id: ++toastCounter,
  message,
  type,
});

const SOURCE_PRIORITY = {
  OpenSubtitles: 0,
  Subdl: 1,
  Subdivx: 2,
  Subcenter: 3,
  "OpenSubtitles.org": 4,
  "OpenSubtitles.com": 5,
  MySubs: 6,
  Subtitulamos: 7,
  Sobsource: 8,
};

const mergeResults = (subtitles) => {
  const seenPerSource = {};
  const deduped = [];

  for (const s of subtitles) {
    const source = s?.source || 'Unknown';
    const rawRelease = (s?.releaseName || '')?.trim();

    if (!rawRelease) continue;

    const key = rawRelease?.toLowerCase();

    if (!seenPerSource?.[source]) seenPerSource[source] = new Set();

    if (seenPerSource?.[source]?.has(key)) continue;

    seenPerSource?.[source]?.add(key);
    deduped?.push(s);
  }

  return deduped?.sort((a, b) => {
    const countDiff = (b?.downloadCount || 0) - (a?.downloadCount || 0);
    if (countDiff !== 0) return countDiff;
    const aPriority = SOURCE_PRIORITY?.[a?.source] ?? 99;
    const bPriority = SOURCE_PRIORITY?.[b?.source] ?? 99;
    return aPriority - bPriority;
  });
};

const ResultsPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, signOut } = useAuth();

  const searchParams = location?.state || {};
  const query = searchParams?.query || "";
  const language = searchParams?.language || "es";

  const [isLoading, setIsLoading] = useState(true);
  const [subtitles, setSubtitles] = useState([]);
  const [apiErrors, setApiErrors] = useState([]);
  const [sourceCounts, setSourceCounts] = useState(null);
  const [favoriteIds, setFavoriteIds] = useState(new Set());
  const [toasts, setToasts] = useState([]);

  const handleLogout = useCallback(async () => {
    try {
      await signOut();
    } catch (err) {
      // ignore
    }
    navigate("/login");
  }, [navigate, signOut]);

  useEffect(() => {
    if (!query) {
      navigate("/home");
      return;
    }

    let cancelled = false;
    setIsLoading(true);
    setApiErrors([]);
    setSubtitles([]);

    searchAllSources(query, language)
      ?.then(({ subtitles: results, errors, sourceCounts: counts }) => {
        if (cancelled) return;
        setSubtitles(mergeResults(results));
        setApiErrors(errors);
        setSourceCounts(counts || null);
      })
      ?.catch((err) => {
        if (cancelled) return;
        setApiErrors([{ source: "General", message: err?.message || "Error al buscar subtítulos" }]);
        setSubtitles([]);
      })
      ?.finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => { cancelled = true; };
  }, [query, language, navigate]);

  useEffect(() => {
    if (!user) return;
    getFavorites(user?.id)
      ?.then((favs) => {
        setFavoriteIds(new Set(favs?.map((f) => f?.subtitleId)));
      })
      ?.catch(() => {});
  }, [user]);

  const addToast = useCallback((message, type = "info") => {
    const toast = createToast(message, type);
    setToasts((prev) => [...prev, toast]);
    setTimeout(() => {
      setToasts((prev) => prev?.filter((t) => t?.id !== toast?.id));
    }, 3500);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev?.filter((t) => t?.id !== id));
  }, []);

  const isFavorite = useCallback(
    (subtitle) => favoriteIds?.has(subtitle?.id),
    [favoriteIds]
  );

  const handleToggleFavorite = useCallback(
    async (subtitle) => {
      if (!user) {
        addToast("Inicia sesión para guardar favoritos", "info");
        return;
      }
      const alreadyFav = favoriteIds?.has(subtitle?.id);
      if (alreadyFav) {
        try {
          const favId = await getFavoriteId(user?.id, subtitle?.id);
          if (favId) await removeFavorite(favId, user?.id);
          setFavoriteIds((prev) => { const next = new Set(prev); next?.delete(subtitle?.id); return next; });
          addToast("Eliminado de favoritos", "info");
        } catch {
          addToast("Error al eliminar de favoritos", "error");
        }
      } else {
        try {
          await addFavorite(user?.id, subtitle);
          setFavoriteIds((prev) => new Set([...prev, subtitle?.id]));
          addToast("Guardado en favoritos ✓", "success");
        } catch {
          addToast("Error al buscar subtítulos", "error");
        }
      }
    },
    [user, favoriteIds, addToast]
  );

  const handleDownload = useCallback(
    (subtitle) => {
      window.open(subtitle?.downloadUrl, "_blank", "noopener,noreferrer");
    },
    []
  );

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
      <main className="flex-1 w-full max-w-screen-xl mx-auto px-4 md:px-6 lg:px-8 py-6 md:py-8 lg:py-10">
        <div className="mb-6 md:mb-8">
          <ResultsHeader
            query={query}
            language={language}
            totalCount={isLoading ? 0 : subtitles?.length}
            isLoading={isLoading}
            sourceCounts={sourceCounts}
          />
        </div>

        {!isLoading && apiErrors?.length > 0 && (
          <ApiErrorBanner errors={apiErrors} />
        )}

        {isLoading ? (
          <LoadingGrid count={12} />
        ) : subtitles?.length === 0 ? (
          <EmptyState query={query} />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-5 lg:gap-6">
            {subtitles?.map((subtitle, index) => (
              <div
                key={subtitle?.id}
                className="stagger-reveal"
                style={{ animationDelay: `${Math.min(index * 40, 400)}ms` }}
              >
                <SubtitleCard
                  subtitle={subtitle}
                  isFavorite={isFavorite(subtitle)}
                  onToggleFavorite={handleToggleFavorite}
                  onDownload={handleDownload}
                  isAuthenticated={!!user}
                />
              </div>
            ))}
          </div>
        )}
      </main>
      <ToastNotification toasts={toasts} onRemove={removeToast} />
    </div>
  );
};

export default ResultsPage;