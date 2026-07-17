const fs = require('fs');
const path = require('path');

function walkDir(dir, callback) {
  fs.readdirSync(dir).forEach(f => {
    let dirPath = path.join(dir, f);
    let isDirectory = fs.statSync(dirPath).isDirectory();
    if (isDirectory) {
      walkDir(dirPath, callback);
    } else {
      callback(path.join(dir, f));
    }
  });
}

function revertNextImages(filePath) {
  if (!filePath.endsWith('.tsx') && !filePath.endsWith('.ts')) return;

  let content = fs.readFileSync(filePath, 'utf8');
  let originalContent = content;

  // 1. Remove import Image from "next/image"
  // Could be single or double quotes
  content = content.replace(/import\s+Image\s+from\s+['"]next\/image['"];?\n?/g, '');

  // 2. Replace <Image ... /> with <img ... />
  // Note: we need to handle multi-line tags.
  // Next.js Image tags might have width={500} height={350} added.
  // We'll replace <Image with <img, and remove width={500} height={350} if we added them blindly.
  
  // Just changing <Image to <img
  content = content.replace(/<Image\b/g, '<img');

  // Let's remove width={500} height={350} which might have been blindly added before.
  content = content.replace(/\swidth=\{500\}\sheight=\{350\}/g, '');
  
  // Just in case there are other fixed width/heights that were added and break CSS
  // content = content.replace(/\swidth=\{[^}]+\}\sheight=\{[^}]+\}/g, '');
  // Actually, wait, some width/height might be legitimate from the original <img> tags. Let's just remove the 500/350 ones or all dynamic ones if they cause issues. Let's start with removing width={500} height={350} as that was the default blindly added in many places based on Next.js required props.
  
  if (content !== originalContent) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Reverted images in ${filePath}`);
  }
}

walkDir(path.join(__dirname, 'src'), revertNextImages);
