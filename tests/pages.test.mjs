import test from "node:test";
import assert from "node:assert/strict";
// The app is client-only. Use the production renderer for this render smoke test.
process.env.NODE_ENV = "production";
const { createElement } = await import("react");
const { renderToString } = await import("react-dom/server");
const { MemoryRouter } = await import("react-router-dom");
const { createServer } = await import("vite");

test("all public pages render inside the demo provider", async () => {
  const server = await createServer({ server: { middlewareMode: true }, appType: "custom" });
  try {
    const { EcoProvider } = await server.ssrLoadModule("/src/components/EcoProvider.tsx");
    for (const [page, route, heading] of [
      ["Index", "/", "EcoSync"],
      ["Dashboard", "/dashboard", "Your Eco Balance"],
      ["Rewards", "/rewards", "Available Balance"],
      ["Insights", "/insights", "Insights"],
      ["Leaderboard", "/leaderboard", "Leaderboard"],
      ["Profile", "/profile", "Reward history"],
      ["NotFound", "/missing", "Page not found"],
    ]) {
      const { default: Page } = await server.ssrLoadModule(`/src/pages/${page}.tsx`);
      const html = renderToString(createElement(MemoryRouter, { initialEntries: [route] },
        createElement(EcoProvider, null, createElement(Page))));
      assert.ok(html.includes(heading), `${page} should render ${heading}`);
    }
  } finally {
    await server.close();
  }
});
