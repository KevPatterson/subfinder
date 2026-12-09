const { parse } = require('node-html-parser');

const DEFAULT_HEADERS = {
  'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120.0.0.0 Safari/537.36',
  'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
  'Accept-Language': 'es-ES,es;q=0.9,en;q=0.8',
};

async function fetchWithTimeout(url, options = {}, timeoutMs = 10000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      ...options,
      signal: controller.signal,
      headers: { ...DEFAULT_HEADERS, ...(options.headers || {}) },
    });
    clearTimeout(timer);
    return res;
  } catch (err) {
    clearTimeout(timer);
    throw err;
  }
}

async function scrapeSubdivx(query) {
  try {
    const user = process.env.SUBDIVX_USER || '';
    const pass = process.env.SUBDIVX_PASS || '';
    const apiKey = process.env.SUBDIVX_API_KEY || '';

    if (!user || !pass || !apiKey) return [];

    const url = `https://subdivx.com/api/?user=${encodeURIComponent(user)}&pass=${encodeURIComponent(pass)}&search=${encodeURIComponent(query)}&api_key=${encodeURIComponent(apiKey)}`;
    const res = await fetchWithTimeout(url, {
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) return [];

    const json = await res.json();
    const items = Array.isArray(json) ? json : (json?.data || json?.results || []);
    if (!items.length) return [];

    return items.slice(0, 8).map((item) => ({
      source: 'Subdivx',
      title: item?.titulo || item?.title || item?.descripcion || query,
      release: item?.titulo || item?.title || '',
      language: 'es',
      downloads: item?.descargas || item?.downloads || 0,
      rating: item?.ci || item?.rating || 0,
      download_url: item?.id
        ? `https://subdivx.com/descargar.php?id=${item.id}`
        : `https://www.subdivx.com/?buscar=${encodeURIComponent(query)}&accion=5`,
      type: 'api',
    }));
  } catch {
    return [];
  }
}

async function scrapeSubtitulamos(query) {
  try {
    const url = `https://www.subtitulamos.tv/search?q=${encodeURIComponent(query)}`;
    const res = await fetchWithTimeout(url);
    if (!res.ok) return [];
    let html = await res.text();
    const root = parse(html);

    const items = root.querySelectorAll(
      '.show-result a, .search-result a, a[href*="/shows/"], a[href*="/episodes/"], .media-heading a, h4.media-heading a'
    );

    const results = [];
    const seen = new Set();
    for (const el of items) {
      const title = el.text.trim();
      const href = el.getAttribute('href') || '';
      if (!title || seen.has(title.toLowerCase())) continue;
      seen.add(title.toLowerCase());
      const downloadUrl = href
        ? (href.startsWith('http') ? href : `https://www.subtitulamos.tv${href.startsWith('/') ? '' : '/'}${href}`)
        : `https://www.subtitulamos.tv/search?q=${encodeURIComponent(query)}`;
      results.push({
        source: 'Subtitulamos',
        title,
        release: title,
        language: 'es',
        downloads: 0,
        rating: 0,
        download_url: downloadUrl,
        type: 'scrape',
      });
      if (results.length >= 8) break;
    }
    return results;
  } catch {
    return [];
  }
}

async function scrapeMySubsEs(query) {
  try {
    const urls = [
      `https://www.my-subs.co/search?q=${encodeURIComponent(query)}`,
      `https://es.my-subs.com/search?q=${encodeURIComponent(query)}`,
    ];

    let html = '';
    for (const url of urls) {
      try {
        const res = await fetchWithTimeout(url);
        if (res.ok) {
          html = await res.text();
          break;
        }
      } catch {
        continue;
      }
    }
    if (!html) return [];

    const root = parse(html);
    const items = root.querySelectorAll(
      '.subtitle-item, .sub-item, .result, tr.sub, li.subtitle, article.subtitle, .movie-item, .search-item, table tr'
    );
    const results = [];
    const max = Math.min(items.length, 8);
    for (let i = 0; i < max; i++) {
      const item = items[i];
      const linkEl = item.querySelector(
        'a[href*="subtitle"], a[href*="sub"], h2 a, h3 a, .title a, td a, a'
      );
      const title = linkEl
        ? linkEl.text.trim()
        : item.querySelector('h2, h3, .title, strong, td')?.text?.trim() || '';
      if (!title || title.length < 3) continue;
      const href = linkEl ? linkEl.getAttribute('href') || '' : '';
      const downloadUrl = href
        ? (href.startsWith('http') ? href : `https://www.my-subs.co${href.startsWith('/') ? '' : '/'}${href}`)
        : `https://www.my-subs.co/search?q=${encodeURIComponent(query)}`;
      results.push({
        source: 'MySubs',
        title,
        release: title,
        language: 'es',
        downloads: 0,
        rating: 0,
        download_url: downloadUrl,
        type: 'scrape',
      });
    }
    return results;
  } catch {
    return [];
  }
}

async function scrapeSubsource(query, lang) {
  try {
    const langMap = {
      es: 'Spanish', spa: 'Spanish',
      en: 'English', eng: 'English',
      fr: 'French', fre: 'French',
      pt: 'Portuguese', por: 'Portuguese',
      de: 'German', ger: 'German',
      it: 'Italian', ita: 'Italian',
    };
    const langName = langMap[lang] || 'Spanish';

    const url = `https://subsource.net/search/${encodeURIComponent(query)}`;
    const res = await fetchWithTimeout(url);
    if (!res.ok) return [];
    let html = await res.text();
    const root = parse(html);

    const items = root.querySelectorAll(
      'a[href*="/subtitles/"], .subtitle-item, .result-item, article, .movie-result, h2 a, h3 a'
    );
    const results = [];
    const seen = new Set();
    for (const el of items) {
      const isAnchor = el.tagName === 'A';
      const linkEl = isAnchor ? el : el.querySelector('a');
      const title = (linkEl?.text || el.text || '').trim();
      const href = linkEl?.getAttribute('href') || '';
      if (!title || title.length < 3 || seen.has(title.toLowerCase())) continue;
      seen.add(title.toLowerCase());
      const downloadUrl = href
        ? (href.startsWith('http') ? href : `https://subsource.net${href.startsWith('/') ? '' : '/'}${href}`)
        : `https://subsource.net/search/${encodeURIComponent(query)}`;
      results.push({
        source: 'SubSource',
        title,
        release: title,
        language: lang || 'es',
        downloads: 0,
        rating: 0,
        download_url: downloadUrl,
        type: 'scrape',
      });
      if (results.length >= 8) break;
    }
    return results;
  } catch {
    return [];
  }
}

async function scrapeOpenSubtitlesOrg(query, lang) {
  try {
    const langMap = { es: 'spa', en: 'eng', fr: 'fre', pt: 'por', de: 'ger', it: 'ita' };
    const langCode = langMap[lang] || 'all';
    const url = `https://www.opensubtitles.org/en/search2/sublanguageid-${langCode}/moviename-${encodeURIComponent(query)}/sort-7/asc-0`;
    const res = await fetchWithTimeout(url, {
      headers: {
        ...DEFAULT_HEADERS,
        'Referer': 'https://www.opensubtitles.org/',
      },
    });
    if (!res.ok) return [];
    let html = await res.text();
    const root = parse(html);

    const rows = root.querySelectorAll('tr.change, .bnone, .odd, tr[id^="name"]');
    const results = [];
    const max = Math.min(rows.length, 8);
    for (let i = 0; i < max; i++) {
      const row = rows[i];
      const linkEl = row.querySelector(
        'a[href*="/en/subtitles/"], a[href*="subtitleserve"], td:nth-child(2) a, .bnone a'
      );
      if (!linkEl) continue;
      const title = linkEl.text.trim();
      if (!title) continue;
      const href = linkEl.getAttribute('href') || '';
      const downloadUrl = href.startsWith('http')
        ? href
        : `https://www.opensubtitles.org${href}`;
      results.push({
        source: 'OpenSubtitles.org',
        title,
        release: title,
        language: lang || 'es',
        downloads: 0,
        rating: 0,
        download_url: downloadUrl,
        type: 'scrape',
      });
    }
    return results;
  } catch {
    return [];
  }
}

module.exports = async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Content-Type', 'application/json');

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  const { q: query, lang } = req.query;

  if (!query) {
    res.status(200).json([]);
    return;
  }

  const isSpanish = lang === 'es' || lang === 'spa';

  const scraperPromises = [
    ...(isSpanish
      ? [
          scrapeSubdivx(query),
          scrapeMySubsEs(query),
          scrapeSubtitulamos(query),
        ]
      : []),
    scrapeOpenSubtitlesOrg(query, lang || 'es'),
    scrapeSubsource(query, lang || 'es'),
  ];

  try {
    const settled = await Promise.allSettled(scraperPromises);
    const combined = [];
    for (const result of settled) {
      if (result.status === 'fulfilled' && Array.isArray(result.value)) {
        combined.push(...result.value);
      }
    }
    res.status(200).json(combined);
  } catch {
    res.status(200).json([]);
  }
};
