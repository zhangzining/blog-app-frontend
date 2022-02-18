var webpack = require('webpack');
module.exports = {
  transpileDependencies: [
    'vuetify'
  ],
  configureWebpack: {
    plugins: [
      new webpack.ProvidePlugin({
        'window.Quill': 'quill/dist/quill.js',
        'Quill': 'quill/dist/quill.js'
      })
    ]
  },
  chainWebpack:config=>{
    config.set('externals',{
      vue: 'Vue',
      'vue-router':'VueRouter',
      vuex:'Vuex',
      axios:'axios',
      qs:'Qs',
      cropperjs:'Cropper',
      vuetify:'Vuetify',
      'vue-quill-editor':'VueQuillEditor',
    })
  }
}


