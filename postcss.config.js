// postcss.config.js
module.exports = {
  plugins: {
    // tailwindcss: {},//在Tailwind CSS v4 中，PostCSS 插件已从主包分离到单独的 @tailwindcss/postcss 包中，不再直接支持 tailwindcss: {} 这种写法
    "@tailwindcss/postcss": {}, // 替换 tailwindcss: {}
    autoprefixer: {},
  },
};
