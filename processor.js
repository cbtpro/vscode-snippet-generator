const fs = require('fs');
const path = require('path');
const { fileToSnippet } = require('./snippet');
const { IGNORE_EXTS } = require('./config');

// 处理目录
function processDirectory(baseDir, outDir) {
  const entries = fs.readdirSync(baseDir, { withFileTypes: true });

  if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
  }

  for (const entry of entries) {
    if (entry.isDirectory()) {
      const dirPath = path.join(baseDir, entry.name);
      const files = fs.readdirSync(dirPath);

      const snippets = {};

      for (const file of files) {
        const filePath = path.join(dirPath, file);
        const ext = path.extname(file).toLowerCase();

        if (fs.statSync(filePath).isFile() && !IGNORE_EXTS.includes(ext)) {
          const snippet = fileToSnippet(filePath);
          snippets[path.basename(file, path.extname(file))] = snippet;
        }
      }

      if (Object.keys(snippets).length > 0) {
        const outFile = path.join(outDir, `${entry.name}.code-snippets`);
        fs.writeFileSync(outFile, JSON.stringify(snippets, null, 2), 'utf8');
        console.log(`✅ 生成代码片段文件: ${outFile}`);
      }
    }
  }
}

module.exports = { processDirectory };
