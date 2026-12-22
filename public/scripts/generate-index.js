const fs = require('fs');
const path = require('path');

const root = process.cwd();
const sourcePath = path.join(root, 'unified_linkedin_platform.html');
const targetPath = path.join(root, 'index.html');

if (!fs.existsSync(sourcePath)) {
  console.error('Source file not found:', sourcePath);
  process.exit(1);
}

const source = fs.readFileSync(sourcePath, 'utf8');
const banner = '<!-- Auto-generated from unified_linkedin_platform.html. Do not edit index.html directly. -->\n';

fs.writeFileSync(targetPath, banner + source, 'utf8');
console.log('Generated index.html from unified_linkedin_platform.html');
