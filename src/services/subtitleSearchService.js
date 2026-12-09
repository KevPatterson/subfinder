// Subtitle provider requests are proxied through Vercel serverless functions.
// Private API keys must never be read through import.meta.env or bundled into the client.

const OS_LANG_MAP = {
  es: "spa", en: "eng", fr: "fre", pt: "por", de: "ger", it: "ita",
  ja: "jpn", ko: "kor", zh: "chi", ar: "ara", ru: "rus",
};

const SUBDL_LANG_MAP = {
  es: "ES", en: "EN", fr: "FR", pt: "PT", de: "DE", it: "IT",
  ja: "JA", ko: "KO", zh: "ZH", ar: "AR", ru: "RU",
};

const LANG_NAMES = {
  spa: "Español", eng: "English", fre: "Français", por: "Português",
  ger: "Deutsch", ita: "Italiano", jpn: "日本語", kor: "한국어",
  chi: "中文", ara: "العربية", rus: "Русский",
  ES: "Español", EN: "English", FR: "Français", PT: "Português",
  DE: "Deutsch", IT: "Italiano", JA: "日本語", KO: "한국어",
  ZH: "中文", AR: "العربية", RU: "Русский",
};

const fetchProvider = async (source, query, language) => {
  const params = new URLSearchParams({
    source,
    query: String(query || "").trim(),
    language: String(language || "es"),
  });

  const response = await fetch("/api/subtitle-provider?" + params.toString(), {
    method: "GET",
    headers: { Accept: "application/json" },
  });

  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(payload?.message || (source + ": Error HTTP " + response.status));
  }
  return payload;
};

export const searchOpenSubtitles = async (query, language) => {
  const langCode = OS_LANG_MAP[language] || "spa";
  const json = await fetchProvider("opensubtitles", query, langCode);
  const items = json?.data || [];

  return items.map((item) => {
    const attrs = item?.attributes || {};
    const file = attrs?.files?.[0] || {};
    const feature = attrs?.feature_details || {};
    const langLabel = LANG_NAMES[attrs?.language] || attrs?.language || "Desconocido";

    return {
      id: "os-" + item?.id,
      source: "OpenSubtitles",
      title: feature?.title || query,
      releaseName: file?.file_name || attrs?.release || "",
      language: langLabel,
      year: feature?.year || null,
      downloadCount: attrs?.download_count || 0,
      fileId: file?.file_id || null,
      downloadUrl: attrs?.url || ("https://www.opensubtitles.com/en/subtitles/" + item?.id),
      posterUrl: attrs?.related_links?.img_url || null,
    };
  });
};

export const searchSubdl = async (query, language) => {
  const langCode = SUBDL_LANG_MAP[language] || "ES";
  const json = await fetchProvider("subdl", query, langCode);

  if (json?.status === false) {
    const apiError = json?.error || "";
    if (apiError.toLowerCase().includes("api") || apiError.toLowerCase().includes("key")) {
      throw new Error("Subdl: API key inválida o sin permisos");
    }
    throw new Error(apiError ? ("Subdl: " + apiError) : "Subdl: No se encontraron resultados");
  }

  const subtitles = json?.subtitles || [];
  const firstResult = json?.results?.[0] || {};

  return subtitles.map((item, idx) => {
    const langLabel = LANG_NAMES[item?.language] || item?.language || "Desconocido";
    const dlPath = item?.url || "";
    const downloadUrl = dlPath
      ? ("https://dl.subdl.com" + dlPath)
      : ("https://subdl.com/subtitle/" + (item?.sd_id || idx));

    return {
      id: "sd-" + (item?.sd_id || idx),
      source: "Subdl",
      title: firstResult?.name || query,
      releaseName: item?.release_name || item?.name || "",
      language: langLabel,
      year: firstResult?.year || null,
      downloadCount: item?.download_count || 0,
      fileId: item?.sd_id || null,
      downloadUrl,
      posterUrl: null,
    };
  });
};

export const searchAllSources = async (query, language) => {
  const results = { opensubtitles: [], subdl: [], scraped: {}, errors: [] };

  const fetchScraper = async (q, lang) => {
    const params = new URLSearchParams({ q, lang: lang || "es" });
    const res = await fetch("/api/scrape?" + params.toString());
    if (!res?.ok) return [];
    const data = await res.json();

    return (data || []).map((item, idx) => ({
      id: "scr-" + (item?.source?.toLowerCase()?.replace(/[^a-z0-9]/g, "") || "source") +
        "-" + idx + "-" + encodeURIComponent((item?.title || "").slice(0, 20)),
      source: item?.source || "Scrape",
      title: item?.title || q,
      releaseName: item?.release || item?.title || "",
      language: item?.language === "es" ? "Español" : (item?.language || "Español"),
      year: null,
      downloadCount: item?.downloads || 0,
      fileId: null,
      downloadUrl: item?.download_url || "",
      posterUrl: null,
    }));
  };

  const [osResult, sdResult, scraperResult] = await Promise.allSettled([
    searchOpenSubtitles(query, language),
    searchSubdl(query, language),
    fetchScraper(query, language),
  ]);

  if (osResult.status === "fulfilled") {
    results.opensubtitles = osResult.value;
  } else {
    results.errors.push({ source: "OpenSubtitles", message: osResult.reason?.message || "Error desconocido" });
  }

  if (sdResult.status === "fulfilled") {
    results.subdl = sdResult.value;
  } else {
    results.errors.push({ source: "Subdl", message: sdResult.reason?.message || "Error desconocido" });
  }

  const scraperItems = scraperResult.status === "fulfilled" ? (scraperResult.value || []) : [];
  const scraperBySource = {};
  for (const item of scraperItems) {
    const source = item?.source || "Scrape";
    if (!scraperBySource[source]) scraperBySource[source] = [];
    scraperBySource[source].push(item);
  }
  results.scraped = scraperBySource;

  const allArrays = [results.opensubtitles, results.subdl, ...Object.values(scraperBySource)];
  const merged = [];
  const maxLen = Math.max(0, ...allArrays.map((items) => items?.length || 0));

  for (let i = 0; i < maxLen; i++) {
    for (const items of allArrays) {
      if (items?.[i]) merged.push(items[i]);
    }
  }

  const sourceCounts = {
    opensubtitles: results.opensubtitles.length,
    subdl: results.subdl.length,
  };
  for (const [source, items] of Object.entries(scraperBySource)) {
    sourceCounts[source.toLowerCase().replace(/[^a-z0-9]/g, "")] = items.length;
  }
  sourceCounts.subdivx = scraperBySource.Subdivx?.length || 0;

  return {
    subtitles: merged,
    errors: results.errors,
    sourceCounts,
  };
};
