const OS_LANG_MAP = {
  es: "spa", spa: "spa", en: "eng", eng: "eng", fr: "fre", fre: "fre",
  pt: "por", por: "por", de: "ger", ger: "ger", it: "ita", ita: "ita",
  ja: "jpn", jpn: "jpn", ko: "kor", kor: "kor", zh: "chi", chi: "chi",
  ar: "ara", ara: "ara", ru: "rus", rus: "rus",
};

const SUBDL_LANG_MAP = {
  es: "ES", spa: "ES", en: "EN", eng: "EN", fr: "FR", fre: "FR",
  pt: "PT", por: "PT", de: "DE", ger: "DE", it: "IT", ita: "IT",
  ja: "JA", jpn: "JA", ko: "KO", kor: "KO", zh: "ZH", chi: "ZH",
  ar: "AR", ara: "AR", ru: "RU", rus: "RU",
};

async function fetchWithTimeout(url, options = {}, timeoutMs = 12000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

function sendError(res, status, message) {
  res.setHeader("Content-Type", "application/json");
  return res.status(status).json({ message });
}

module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("Content-Type", "application/json");

  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return sendError(res, 405, "Método no permitido");
  }

  const source = String(req.query?.source || "").toLowerCase();
  const query = String(req.query?.query || "").trim();
  const language = String(req.query?.language || "es").toLowerCase();

  if (!query) return sendError(res, 400, "Debes indicar el título que quieres buscar");
  if (query.length > 150) return sendError(res, 400, "La búsqueda supera la longitud permitida");

  let url;
  let headers = { Accept: "application/json" };

  if (source === "opensubtitles") {
    const apiKey = process.env.OPENSUBTITLES_API_KEY;
    if (!apiKey) return sendError(res, 503, "OpenSubtitles no está configurado en el servidor");

    const langCode = OS_LANG_MAP[language] || "spa";
    const params = new URLSearchParams({
      query,
      languages: langCode,
      order_by: "download_count",
      order_direction: "desc",
    });
    url = "https://api.opensubtitles.com/api/v1/subtitles?" + params.toString();
    headers = {
      ...headers,
      "Api-Key": apiKey,
      "X-User-Agent": "SubFinder v1.0",
    };
  } else if (source === "subdl") {
    const apiKey = process.env.SUBDL_API_KEY;
    if (!apiKey) return sendError(res, 503, "Subdl no está configurado en el servidor");

    const langCode = SUBDL_LANG_MAP[language] || "ES";
    const params = new URLSearchParams({
      api_key: apiKey,
      film_name: query,
      languages: langCode,
      subs_per_page: "30",
    });
    url = "https://api.subdl.com/api/v1/subtitles?" + params.toString();
  } else {
    return sendError(res, 400, "Proveedor de subtítulos no válido");
  }

  try {
    const upstream = await fetchWithTimeout(url, { method: "GET", headers });
    if (upstream.status === 401) {
      return sendError(res, 401, "La credencial del proveedor es inválida o ha expirado");
    }
    if (upstream.status === 403) {
      return sendError(res, 403, "El proveedor ha denegado el acceso; revisa la configuración de la API key");
    }
    if (upstream.status === 429) {
      return sendError(res, 429, "Se alcanzó el límite de solicitudes del proveedor; intenta más tarde");
    }
    if (!upstream.ok) {
      return sendError(res, 502, "El proveedor de subtítulos devolvió un error HTTP " + upstream.status);
    }

    const data = await upstream.json();
    return res.status(200).json(data);
  } catch (error) {
    if (error?.name === "AbortError") {
      return sendError(res, 504, "El proveedor de subtítulos tardó demasiado en responder");
    }
    return sendError(res, 502, "No se pudo conectar con el proveedor de subtítulos");
  }
};
