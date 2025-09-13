const { format } = require('date-fns');

// 定义作品类别
const categories = [
  "纪录片",
  "平面摄影",
  "时尚摄影",
  "街头摄影",
  "人像摄影",
  "风景摄影"
];

module.exports = function (eleventyConfig) {
  // 添加作品集合
  eleventyConfig.addCollection("works", function (collectionApi) {
    return collectionApi.getFilteredByGlob("src/works/*.md");
  });

  // 添加按类别分类的集合
  eleventyConfig.addCollection("worksByCategory", function(collectionApi) {
    const works = collectionApi.getFilteredByGlob("src/works/*.md");
    const categorized = {};
    
    // 初始化所有类别
    categories.forEach(category => {
      categorized[category] = [];
    });
    
    // 将作品分配到各个类别
    works.forEach(work => {
      const category = work.data.category;
      if (category && categorized[category]) {
        categorized[category].push(work);
      }
    });
    
    return categorized;
  });

  // 添加日期格式化过滤器
  eleventyConfig.addFilter("date", (dateObj, formatStr) => {
    return format(new Date(dateObj), formatStr);
  });

  // 添加中文日期格式化过滤器
  eleventyConfig.addFilter("cnDate", (dateObj) => {
    if (!dateObj) return '未知日期';
    return new Date(dateObj).toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    });
  });

    // 添加 slug 过滤器（将中文转换为拼音或英文slug）
    eleventyConfig.addFilter("slug", (str) => {
    if (!str) return '';
    
    // 简单实现：将非字母数字字符替换为连字符
    return str
        .toLowerCase()
        .replace(/[^\w\u4e00-\u9fff]+/g, '-')
        .replace(/^-+|-+$/g, '');
    });


  // 复制静态资源
  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/images");

  // 将类别列表暴露给全局数据
  eleventyConfig.addGlobalData("categories", categories);

  return {
    dir: {
      input: "src",
      includes: "_includes",
      output: "_site"
    }
  };
};