const fs = require('fs');

let css = fs.readFileSync('src/styles/global.css', 'utf8');

css = css.replace(
  /.specs-slide-up \{\n  width: 100%;/g,
  '.specs-slide-up {\n  width: 100%;\n  max-width: 100%;\n  overflow: hidden;'
);

css = css.replace(
  /.spec-val \{\n  font-size: 0.85rem;\n  color: var\(--text\);\n  line-height: 1.3;/g,
  '.spec-val {\n  font-size: 0.85rem;\n  color: var(--text);\n  line-height: 1.3;\n  word-wrap: break-word;'
);

fs.writeFileSync('src/styles/global.css', css);
