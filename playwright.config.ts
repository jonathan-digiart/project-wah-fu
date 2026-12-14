import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "./tests",
  testMatch: "**/*.spec.ts",
  workers: 1,
  retries: 0,
  use: { baseURL: "http://127.0.0.1:4173", screenshot: "only-on-failure" },
  projects: [
    {
      name: "chromium",
      use: {
        browserName: "chromium",
        launchOptions: {
          chromiumSandbox: true,
          // Give headless Linux CI an explicit GLES driver without enabling
          // Chromium's unsafe WebGL fallback or weakening the sandbox.
          ...(process.env.GITHUB_ACTIONS === "true" &&
          process.platform === "linux"
            ? { args: ["--use-gl=angle", "--use-angle=swiftshader"] }
            : {}),
          ignoreDefaultArgs: [
            "--enable-unsafe-swiftshader",
            "--unsafely-disable-devtools-self-xss-warnings",
          ],
          ...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH
            ? {
                executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH,
              }
            : {}),
        },
      },
    },
    { name: "webkit", use: { browserName: "webkit" } },
  ],
  webServer: [
    {
      command:
        "npm run build:procedural && npm exec -- vite preview --host 127.0.0.1 --outDir dist-procedural --port 4175 --strictPort",
      url: "http://127.0.0.1:4175/procedural.html",
      reuseExistingServer: false,
    },
    {
      command:
        "npm exec -- vite preview --host 127.0.0.1 --outDir dist-legacy --port 4173 --strictPort",
      url: "http://127.0.0.1:4173",
      reuseExistingServer: false,
    },
    {
      command: "npm run preview -- 4174",
      url: "http://127.0.0.1:4174",
      reuseExistingServer: false,
    },
  ],
});
