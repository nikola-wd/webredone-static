#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const glob = require('glob');

// Function to fix code block indentation
function fixCodeBlockIndentation(content) {
  // Pattern to match CodeBlock components with multiline code
  const codeBlockPattern = /<CodeBlock\s+([^>]*?)code=\{`([^`]+)`\}([^>]*?)>/gs;

  return content.replace(
    codeBlockPattern,
    (match, beforeCode, codeContent, afterCode) => {
      // Split the code content into lines
      const lines = codeContent.split('\n');

      // Find the minimum indentation (excluding empty lines)
      let minIndent = Infinity;
      const nonEmptyLines = lines.filter(line => line.trim() !== '');

      nonEmptyLines.forEach(line => {
        const indent = line.length - line.trimStart().length;
        if (indent < minIndent) {
          minIndent = indent;
        }
      });

      // If no indentation found, return as is
      if (minIndent === Infinity) {
        return match;
      }

      // Normalize indentation to 2 spaces
      const normalizedLines = lines.map(line => {
        if (line.trim() === '') {
          return '';
        }
        const currentIndent = line.length - line.trimStart().length;
        const normalizedIndent = Math.max(0, currentIndent - minIndent);
        return '  '.repeat(normalizedIndent) + line.trimStart();
      });

      const normalizedCode = normalizedLines.join('\n');

      return `<CodeBlock${beforeCode}code={\`${normalizedCode}\`}${afterCode}>`;
    }
  );
}

// Function to process a single file
function processFile(filePath) {
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    const fixedContent = fixCodeBlockIndentation(content);

    if (content !== fixedContent) {
      fs.writeFileSync(filePath, fixedContent, 'utf8');
      console.log(`Fixed: ${filePath}`);
      return true;
    }
    return false;
  } catch (error) {
    console.error(`Error processing ${filePath}:`, error.message);
    return false;
  }
}

// Main function
function main() {
  const mdxFiles = glob.sync('app/data/**/*.mdx');
  let fixedCount = 0;

  console.log(`Found ${mdxFiles.length} MDX files to process...`);

  mdxFiles.forEach(file => {
    if (processFile(file)) {
      fixedCount++;
    }
  });

  console.log(
    `\nFixed ${fixedCount} files out of ${mdxFiles.length} total files.`
  );
}

main();
