/**
 * AegisFlasher Universal Resilient Binary Downloader
 * 4-Tier Strategy to completely eliminate 'Failed to fetch' CORS errors
 * With 15-second AbortController timeout per tier for reliable UX
 */

const FETCH_TIMEOUT_MS = 15000;
// Firmware images are megabytes, not JSON responses. 15 s is enough for an API
// call but not for an 8 MB binary on a phone connection, so binary downloads get
// their own budget.
const BINARY_TIMEOUT_MS = 90000;

function fetchWithTimeout(
  url: string,
  options: RequestInit = {},
  timeoutMs: number = FETCH_TIMEOUT_MS
): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  return fetch(url, { ...options, signal: controller.signal }).finally(() =>
    clearTimeout(timer)
  );
}

/**
 * Resolves the expected byte length of a firmware URL without downloading it.
 * GitHub release assets answer with Content-Length on a HEAD request, so a
 * truncated transfer can be detected instead of flashed. Returns 0 when the
 * length is unknown (the caller then trusts the download).
 */
async function probeContentLength(url: string): Promise<number> {
  try {
    const resp = await fetchWithTimeout(url, { method: "HEAD" }, FETCH_TIMEOUT_MS);
    if (!resp.ok) return 0;
    const raw = resp.headers.get("content-length");
    const len = raw ? parseInt(raw, 10) : 0;
    return Number.isFinite(len) && len > 0 ? len : 0;
  } catch {
    return 0;
  }
}

export async function downloadBinaryWithFallback(url: string): Promise<Uint8Array> {
  // Normalize GitHub blob URLs to raw
  let targetUrl = url;
  if (targetUrl.includes('github.com') && targetUrl.includes('/blob/')) {
    targetUrl = targetUrl
      .replace('github.com', 'raw.githubusercontent.com')
      .replace('/blob/', '/');
  }

  // A truncated image flashes a bricked board, so the length is checked before
  // the bytes are handed to the flasher.
  const expectedLength = await probeContentLength(targetUrl);
  const looksComplete = (data: Uint8Array) =>
    data.byteLength > 0 && (expectedLength === 0 || data.byteLength === expectedLength);

  const rejectReason: string[] = [];

  const tryDownload = async (label: string, downloadUrl: string) => {
    try {
      const resp = await fetchWithTimeout(downloadUrl, {}, BINARY_TIMEOUT_MS);
      if (!resp.ok) {
        rejectReason.push(`${label}: HTTP ${resp.status}`);
        return null;
      }
      const ab = await resp.arrayBuffer();
      const data = new Uint8Array(ab);
      if (!looksComplete(data)) {
        rejectReason.push(
          `${label}: ${data.byteLength} B / ${expectedLength || "?"} B (truncated)`
        );
        return null;
      }
      return data;
    } catch (err: any) {
      rejectReason.push(`${label}: ${err?.name === "AbortError" ? "timeout" : err?.message || "failed"}`);
      return null;
    }
  };

  // Tier 1: Direct Fetch (works when GitHub sends CORS headers)
  const direct = await tryDownload("direct", targetUrl);
  if (direct) return direct;

  // Tier 2: Internal AegisFlasher Server Proxy (highest reliability)
  const proxied = await tryDownload("proxy", `/api/flasher/proxy?url=${encodeURIComponent(targetUrl)}`);
  if (proxied) return proxied;

  // Tier 3: External CORS proxy
  const corsProxied = await tryDownload(
    "corsproxy",
    `https://corsproxy.io/?${encodeURIComponent(targetUrl)}`
  );
  if (corsProxied) return corsProxied;

  // Tier 4: AllOrigins raw proxy
  const allOrigins = await tryDownload(
    "allorigins",
    `https://api.allorigins.win/raw?url=${encodeURIComponent(targetUrl)}`
  );
  if (allOrigins) return allOrigins;

  throw new Error(
    `Firmware indirilemedi (${targetUrl}). ${rejectReason.join("; ")}`
  );
}
