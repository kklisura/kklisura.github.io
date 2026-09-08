const MarkdownIt = require('markdown-it');
const footnote = require('markdown-it-footnote');
const anchor = require('markdown-it-anchor');
const hljs = require('highlight.js');

function highlight(str, lang) {
  if (lang && hljs.getLanguage(lang)) {
    try {
      return (
        '<pre class="hljs"><code>' +
        hljs.highlight(str, { language: lang, ignoreIllegals: true }).value +
        '</code></pre>'
      );
    } catch (__) {}
  }

  return (
    '<pre class="hljs"><code>' + md.utils.escapeHtml(str) + '</code></pre>'
  );
}

const md = new MarkdownIt({
  html: true,
  linkify: true,
  typographer: true,
  highlight,
})
  .use(footnote)
  .use(anchor, { permalink: false });

module.exports = function renderMarkdown(source) {
  return md.render(source);
};
