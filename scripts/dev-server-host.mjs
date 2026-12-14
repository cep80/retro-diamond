/**
 * Bind address for `vite dev`.
 *
 * Loopback unless `DEV_BIND_HOST` is a non-empty host. The Grok sandbox live
 * preview is reached from outside this process (the preview proxy is not on
 * 127.0.0.1), so that environment opts in with `DEV_BIND_HOST=0.0.0.0`.
 * Port 8080 stays the live-preview contract either way.
 *
 * @param {NodeJS.ProcessEnv} [env]
 * @returns {string}
 */
export function devServerHost(env = process.env) {
  const raw = env.DEV_BIND_HOST;
  if (typeof raw !== "string") return "127.0.0.1";
  const host = raw.trim();
  return host === "" ? "127.0.0.1" : host;
}
