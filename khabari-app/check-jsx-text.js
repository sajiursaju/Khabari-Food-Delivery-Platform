const fs = require('fs');
const path = require('path');
const parser = require('@babel/parser');

const root = path.join(process.cwd(), 'src');
let found = 0;

function scanDirectory(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      scanDirectory(file);
      continue;
    }

    if (!entry.isFile() || !entry.name.endsWith('.js')) continue;

    const source = fs.readFileSync(file, 'utf8');

    try {
      const ast = parser.parse(source, {
        sourceType: 'unambiguous',
        plugins: ['jsx'],
      });

      function walk(node, insideText = false) {
        if (!node || typeof node !== 'object') return;

        if (Array.isArray(node)) {
          node.forEach(child => walk(child, insideText));
          return;
        }

        let textContext = insideText;

        if (node.type === 'JSXElement') {
          const name = node.openingElement.name;
          textContext =
            insideText ||
            (name.type === 'JSXIdentifier' && name.name === 'Text');
        }

        if (node.type === 'JSXText' && node.value.trim() && !insideText) {
          const line = node.loc.start.line;
          console.log(`POSSIBLE ERROR: ${file}:${line}`);
          console.log(`  Text: ${JSON.stringify(node.value.trim())}`);
          found++;
        }

        if (
          node.type === 'StringLiteral' &&
          node.value.trim() &&
          node.__insideJSXExpression &&
          !insideText
        ) {
          console.log(`POSSIBLE STRING: ${file}:${node.loc.start.line}`);
          console.log(`  Text: ${JSON.stringify(node.value)}`);
          found++;
        }

        if (node.type === 'JSXExpressionContainer') {
          const expression = node.expression;

          if (
            expression.type === 'StringLiteral' &&
            expression.value.trim() &&
            !textContext
          ) {
            console.log(`POSSIBLE EXPRESSION: ${file}:${node.loc.start.line}`);
            console.log(`  Text: ${JSON.stringify(expression.value)}`);
            found++;
          }
        }

        for (const key of Object.keys(node)) {
          if (key === 'loc' || key === 'start' || key === 'end') continue;
          const value = node[key];

          if (value && typeof value === 'object') {
            walk(value, textContext);
          }
        }
      }

      walk(ast);
    } catch (error) {
      console.log(`PARSE ERROR: ${file}`);
      console.log(`  ${error.message}`);
    }
  }
}

scanDirectory(root);

console.log('\nTotal possible text errors:', found);
