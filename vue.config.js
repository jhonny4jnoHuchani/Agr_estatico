const { defineConfig } = require("@vue/cli-service");

module.exports = defineConfig({
  transpileDependencies: true,
  lintOnSave: false,
  outputDir: "Agro_estatico",
  configureWebpack: {
    resolve: {
      fallback: {
        util: false,
        crypto: false,
        stream: false,
        buffer: false,
      },
    },
  },
});
