import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { devServerHost } from "./dev-server-host.mjs";
import { projectRoot } from "./with-app-env.mjs";

test("binds loopback when DEV_BIND_HOST is unset, empty, or not a string", () => {
  assert.equal(devServerHost({}), "127.0.0.1");
  assert.equal(devServerHost({ DEV_BIND_HOST: "" }), "127.0.0.1");
  assert.equal(devServerHost({ DEV_BIND_HOST: "   " }), "127.0.0.1");
  assert.equal(devServerHost({ DEV_BIND_HOST: /** @type {any} */ (0) }), "127.0.0.1");
});

test("uses an explicit DEV_BIND_HOST, including the sandbox all-interfaces opt-in", () => {
  assert.equal(devServerHost({ DEV_BIND_HOST: "0.0.0.0" }), "0.0.0.0");
  assert.equal(devServerHost({ DEV_BIND_HOST: "  0.0.0.0  " }), "0.0.0.0");
  assert.equal(devServerHost({ DEV_BIND_HOST: "127.0.0.1" }), "127.0.0.1");
  assert.equal(devServerHost({ DEV_BIND_HOST: "::1" }), "::1");
});

test("npm run dev does not pass --host 0.0.0.0", () => {
  const pkg = JSON.parse(readFileSync(join(projectRoot(), "package.json"), "utf8"));
  assert.equal(pkg.scripts.dev.includes("0.0.0.0"), false);
  assert.match(pkg.scripts.dev, /\bvite dev\b/);
  assert.match(pkg.scripts.dev, /--port 8080\b/);
});
