export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });
  eleventyConfig.addPassthroughCopy({
    "src/documents/musharaf_resume.pdf": "musharaf_resume.pdf",
  });
  eleventyConfig.addPassthroughCopy({
    "src/documents/cv-musharaf-work.pdf": "cv-musharaf-work.pdf",
  });

  return {
    dir: {
      input: "src",
      includes: "_includes",
      data: "_data",
      output: "_site",
    },
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk",
    templateFormats: ["njk"],
  };
}
