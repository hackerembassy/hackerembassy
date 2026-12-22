const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on) {
      on("before:browser:launch", (browser, launchOptions) => {
        // MapLibre needs WebGL on runners without a GPU.
        if (["true", "1"].includes(process.env.CI) && browser.name === "chrome" && browser.isHeadless) {
          launchOptions.args.push("--enable-unsafe-swiftshader");
        }
        return launchOptions;
      });
    },
    baseUrl: "http://localhost:8080",
    expose: {
      api: "https://gateway.hackem.cc",
    },
  },
});
