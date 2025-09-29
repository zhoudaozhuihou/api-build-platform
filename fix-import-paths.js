const fs = require('fs');
const path = require('path');

// Function to recursively find all .js and .jsx files
function findFiles(dir, ext, files = []) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    
    if (entry.isDirectory()) {
      if (entry.name !== 'node_modules' && entry.name !== 'dist' && entry.name !== '.git') {
        findFiles(fullPath, ext, files);
      }
    } else if (ext.includes(path.extname(entry.name))) {
      files.push(fullPath);
    }
  }
  
  return files;
}

// Function to fix import paths in a file
function fixImportPaths(filePath) {
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    
    // Count how many replacements are made
    let count = 0;
    let newContent = content;
    
    // 1. Fix absolute paths starting with /src/
    const absolutePathRegex = /from\s+['"](\/src\/[^'"]+)['"]/g;
    newContent = newContent.replace(absolutePathRegex, (match, p1) => {
      count++;
      return `from '@${p1.replace('/src', '')}'`;
    });
    
    // 2. Fix relative paths importing from components directory
    const relativePathRegex = /from\s+['"](\.\.\/)+components\/([^'"]+)['"]/g;
    newContent = newContent.replace(relativePathRegex, (match, p1, p2) => {
      count++;
      return `from '@/components/${p2}'`;
    });
    
    // 3. Fix relative paths importing from other common directories
    const commonDirs = ['pages', 'hooks', 'services', 'utils', 'config', 'constants', 'contexts', 'redux', 'i18n'];
    commonDirs.forEach(dir => {
      const dirRegex = new RegExp(`from\s+['"](\.\.\/)+${dir}\/([^'"]+)['"]`, 'g');
      newContent = newContent.replace(dirRegex, (match, p1, p2) => {
        count++;
        return `from '@/${dir}/${p2}'`;
      });
    });
    
    // If replacements were made, write the file back
    if (count > 0) {
      fs.writeFileSync(filePath, newContent, 'utf8');
      console.log(`Fixed ${count} imports in ${filePath}`);
    }
  } catch (error) {
    console.error(`Error processing ${filePath}:`, error.message);
  }
}

// Main function
function main() {
  const projectRoot = path.resolve(__dirname);
  const files = findFiles(projectRoot, ['.js', '.jsx']);
  
  console.log(`Found ${files.length} files to process...`);
  
  files.forEach(fixImportPaths);
  
  console.log('Import path fixing complete!');
}

// Run the script
main();