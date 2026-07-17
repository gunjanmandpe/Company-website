const fs = require('fs');
const path = require('path');

function walkDir(dir, callback) {
  fs.readdirSync(dir).forEach(f => {
    const dirPath = path.join(dir, f);
    const isDirectory = fs.statSync(dirPath).isDirectory();
    isDirectory ? walkDir(dirPath, callback) : callback(path.join(dir, f));
  });
}

const appDir = path.join(__dirname, 'src', 'app');

walkDir(appDir, (filePath) => {
  if (filePath.endsWith('page.tsx')) {
    const content = fs.readFileSync(filePath, 'utf8');
    
    // Check if it's a client component
    if (content.includes('"use client"') || content.includes("'use client'")) {
      // It's a client component. Let's find the default export name
      const match = content.match(/export\s+default\s+(?:async\s+)?function\s+([A-Za-z0-9_]+)/);
      if (match) {
        let componentName = match[1];
        if (componentName === 'Page') componentName = 'ClientPage';
        
        // We already did branding manually, skip it to avoid messing it up
        if (filePath.includes('branding')) return;
        
        const clientFileName = `${componentName}.tsx`;
        const clientFilePath = path.join(path.dirname(filePath), clientFileName);
        
        // Create the client component file
        fs.writeFileSync(clientFilePath, content);
        
        // Generate a friendly name for the title based on the path
        let folderName = path.basename(path.dirname(filePath));
        if (folderName === 'app') folderName = 'Home';
        // Capitalize first letter
        folderName = folderName.charAt(0).toUpperCase() + folderName.slice(1);
        
        // Create the new server page.tsx
        const serverPageContent = `import type { Metadata } from 'next';
import ${componentName}Client from './${clientFileName.replace('.tsx', '')}';

export const metadata: Metadata = {
  title: '${folderName} | Plutus Digital Asset',
  description: 'Learn more about our ${folderName} services and offerings.',
  keywords: '${folderName.toLowerCase()}, plutus digital, services',
};

export default function Page() {
  return <${componentName}Client />;
}
`;
        fs.writeFileSync(filePath, serverPageContent);
        console.log(`Refactored: ${filePath}`);
      } else {
        console.log(`Could not find export function in ${filePath}`);
      }
    }
  }
});
