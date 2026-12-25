const fs = require('fs');
let babel;
try {
  babel = require('@babel/core');
} catch (e) {
  console.log('Babel not found, cannot check syntax accurately.');
  process.exit(0);
}
const code = fs.readFileSync('src/pages/Create.jsx', 'utf8');
try {
  babel.transformSync(code, {
    filename: 'Create.jsx',
    presets: ['@babel/preset-react']
  });
  console.log('Syntax is OK');
} catch (e) {
  console.error('SYNTAX ERROR:', e.message);
}
