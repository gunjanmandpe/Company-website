const { execSync } = require('child_process');
const fs = require('fs');

const diff = execSync('git diff -U0').toString();
const files = diff.split('diff --git');

for (const fileDiff of files) {
  if (!fileDiff.trim()) continue;
  
  const match = fileDiff.match(/ b\/(.*)\n/);
  if (!match) continue;
  
  const filePath = match[1].trim();
  if (!filePath.endsWith('.tsx') && !filePath.endsWith('.ts')) continue;
  
  if (!fs.existsSync(filePath)) continue;
  
  let content = fs.readFileSync(filePath, 'utf8');
  let changed = false;
  
  const chunks = fileDiff.split('@@ -');
  for (let i = 1; i < chunks.length; i++) {
    const chunk = chunks[i];
    
    const lines = chunk.split('\n');
    let deletedLines = [];
    let addedLines = [];
    
    // Ignore the first line which is the chunk header (e.g. `57,5 +58 @@ function...`)
    for (let j = 1; j < lines.length; j++) {
      const line = lines[j];
      if (line.startsWith('-')) {
        deletedLines.push(line.slice(1));
      } else if (line.startsWith('+')) {
        addedLines.push(line.slice(1));
      }
    }
    
    const deletedText = deletedLines.join('\n');
    const addedText = addedLines.join('\n');
    
    // If added text contains <img/> and deleted contains <img
    if (addedText.includes('<img/>') && deletedText.includes('<img')) {
      if (content.includes(addedText)) {
        content = content.replace(addedText, deletedText);
        changed = true;
      } else if (content.includes('<img/>')) {
        content = content.replace('<img/>', deletedText.trim());
        changed = true;
      }
    }
  }
  
  if (changed) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Restored images in ${filePath}`);
  }
}
