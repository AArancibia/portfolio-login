const { defineConfig } = require('@vue/cli-service')
module.exports = defineConfig({
  transpileDependencies: true,
  pluginOptions: {
    "single-spa": {
      // defaults to false
      outputSystemJS: true
    }
  },
  configureWebpack: {
    output: {
      libraryTarget: 'system',
    }
  }
})
