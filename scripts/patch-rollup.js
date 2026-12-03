import fs from 'fs';
import path from 'path';

const nativeFilePath = path.resolve('node_modules', 'rollup', 'dist', 'native.js');

if (fs.existsSync(nativeFilePath)) {
  let content = fs.readFileSync(nativeFilePath, 'utf8');
  if (!content.includes('@rollup/wasm-node/dist/native.js')) {
    const target = `const nativeModule = requireWithFriendlyError(
\texistsSync(path.join(__dirname, localName)) ? localName : \`@rollup/rollup-\${packageBase}\`
);`;
    const replacement = `let nativeModule;
try {
\tnativeModule = requireWithFriendlyError(
\t\texistsSync(path.join(__dirname, localName)) ? localName : \`@rollup/rollup-\${packageBase}\`
\t);
} catch (err) {
\ttry {
\t\tnativeModule = require('@rollup/wasm-node/dist/native.js');
\t} catch {
\t\tthrow err;
\t}
}`;
    if (content.includes(target)) {
      content = content.replace(target, replacement);
      fs.writeFileSync(nativeFilePath, content, 'utf8');
      console.log('Successfully patched Rollup for WASM fallback!');
    }
  }
}
