const fs = require('fs');

let css = fs.readFileSync('src/styles/global.css', 'utf8');

// Revert the sed mistake globally
css = css.replace(/flex-direction: column;/g, 'align-items: center;');

// Now manually restore the ones that were SUPPOSED to be flex-direction: column
const toRestore = [
  '.user-side-panel {\n  position: fixed;\n  top: 0;\n  left: -350px;\n  width: 320px;\n  height: 100vh;\n  background: linear-gradient(180deg, #14151b, #0d0e12);\n  z-index: 2000;\n  transition: left var(--transition-bounce);\n  border-right: 2px solid var(--border-primary);\n  box-shadow: 10px 0 30px rgba(0, 0, 0, 0.8);\n  display: flex;\n  align-items: center;',

  '.panel-nav {\n  padding: 1.5rem;\n  display: flex;\n  align-items: center;',

  '.store-controls {\n    align-items: center;\n  }',

  '.glass-card {\n  background: rgba(30, 30, 36, 0.6);\n  backdrop-filter: blur(12px);\n  -webkit-backdrop-filter: blur(12px);\n  border: 1px solid rgba(255, 255, 255, 0.05);\n  border-radius: var(--radius-lg);\n  overflow: hidden;\n  display: flex;\n  align-items: center;',

  '.product-overlay {\n  position: absolute;\n  top: 0;\n  left: 0;\n  width: 100%;\n  height: 100%;\n  background: rgba(18, 18, 18, 0.85);\n  backdrop-filter: blur(4px);\n  opacity: 0;\n  transition: opacity 0.4s ease;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 1.5rem;\n}',

  '.spec-detail {\n  display: flex;\n  align-items: center;\n}',

  '.product-info {\n  padding: 1.5rem;\n  display: flex;\n  align-items: center;',

  '.error-card {\n  grid-column: 1 / -1;\n  text-align: center;\n  padding: 3rem;\n  border-color: rgba(255, 75, 43, 0.3);\n  color: var(--danger);\n  display: flex;\n  align-items: center;\n  align-items: center;\n  gap: 1rem;\n}',

  '.empty-state {\n  grid-column: 1 / -1;\n  text-align: center;\n  padding: 5rem 2rem;\n  display: flex;\n  align-items: center;\n  align-items: center;\n  gap: 1rem;\n}',

  '.footer-content {\n  max-width: 800px;\n  margin: 0 auto;\n  display: flex;\n  align-items: center;\n  align-items: center;\n  gap: 1rem;\n}'
];

const replacements = [
  '.user-side-panel {\n  position: fixed;\n  top: 0;\n  left: -350px;\n  width: 320px;\n  height: 100vh;\n  background: linear-gradient(180deg, #14151b, #0d0e12);\n  z-index: 2000;\n  transition: left var(--transition-bounce);\n  border-right: 2px solid var(--border-primary);\n  box-shadow: 10px 0 30px rgba(0, 0, 0, 0.8);\n  display: flex;\n  flex-direction: column;',

  '.panel-nav {\n  padding: 1.5rem;\n  display: flex;\n  flex-direction: column;',

  '.store-controls {\n    flex-direction: column;\n  }',

  '.glass-card {\n  background: rgba(30, 30, 36, 0.6);\n  backdrop-filter: blur(12px);\n  -webkit-backdrop-filter: blur(12px);\n  border: 1px solid rgba(255, 255, 255, 0.05);\n  border-radius: var(--radius-lg);\n  overflow: hidden;\n  display: flex;\n  flex-direction: column;',

  '.product-overlay {\n  position: absolute;\n  top: 0;\n  left: 0;\n  width: 100%;\n  height: 100%;\n  background: rgba(18, 18, 18, 0.85);\n  backdrop-filter: blur(4px);\n  opacity: 0;\n  transition: opacity 0.4s ease;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  padding: 1.5rem;\n  box-sizing: border-box;\n}',

  '.spec-detail {\n  display: flex;\n  flex-direction: column;\n}',

  '.product-info {\n  padding: 1.5rem;\n  display: flex;\n  flex-direction: column;',

  '.error-card {\n  grid-column: 1 / -1;\n  text-align: center;\n  padding: 3rem;\n  border-color: rgba(255, 75, 43, 0.3);\n  color: var(--danger);\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 1rem;\n}',

  '.empty-state {\n  grid-column: 1 / -1;\n  text-align: center;\n  padding: 5rem 2rem;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 1rem;\n}',

  '.footer-content {\n  max-width: 800px;\n  margin: 0 auto;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 1rem;\n}'
];

for (let i = 0; i < toRestore.length; i++) {
  css = css.replace(toRestore[i], replacements[i]);
}

// Clean up duplicate align-items: center; align-items: center;
css = css.replace(/align-items: center;\s*align-items: center;/g, 'align-items: center;');

// Fix btn-cyber missing flex-direction column if it had one? No, it shouldn't.

fs.writeFileSync('src/styles/global.css', css);
