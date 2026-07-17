const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const diff = execSync('git diff -U0').toString();
const files = diff.split('diff --git');

for (const fileDiff of files) {
  if (!fileDiff.trim()) continue;
  
  const match = fileDiff.match(/ b\/(.*)\n/);
  if (!match) continue;
  
  const filePath = match[1].trim();
  if (!filePath.endsWith('page.tsx')) continue;
  
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) continue;
  
  const items = fs.readdirSync(dir);
  let untrackedFilePath = null;
  for (const item of items) {
    if (item.endsWith('Page.tsx') && item !== 'page.tsx') {
      untrackedFilePath = path.join(dir, item);
      break;
    }
  }
  
  if (!untrackedFilePath) continue;
  
  let content = fs.readFileSync(untrackedFilePath, 'utf8');
  if (!content.includes('<img/>')) continue;
  
  const chunks = fileDiff.split('@@ -');
  let allDeletedLines = [];
  for (let i = 1; i < chunks.length; i++) {
    const lines = chunks[i].split('\n');
    for (let j = 1; j < lines.length; j++) {
      if (lines[j].startsWith('-')) {
        allDeletedLines.push(lines[j].slice(1));
      }
    }
  }
  
  const fullDeletedText = allDeletedLines.join('\n');
  const imgRegex = /<img[^>]+>/g;
  const imgMatches = fullDeletedText.match(imgRegex);
  
  if (!imgMatches) {
    console.log(`No deleted <img> found for ${filePath}`);
    continue;
  }
  
  let index = 0;
  content = content.replace(/<img\/>/g, () => {
    if (index < imgMatches.length) {
      return imgMatches[index++];
    }
    return '<img/>';
  });
  
  fs.writeFileSync(untrackedFilePath, content, 'utf8');
  console.log(`Restored images in ${untrackedFilePath}`);
}
