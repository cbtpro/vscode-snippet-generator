const fs = require('fs');
const path = require('path');
const { EXT_TO_SCOPE } = require('./config');

// 将单个文件转为 VSCode snippet
function fileToSnippet(filePath) {
  const fileName = path.basename(filePath, path.extname(filePath));
  const content = fs.readFileSync(filePath, 'utf8');
  const ext = path.extname(filePath);
  const base = path.basename(filePath);

  // 优先用扩展名匹配，其次用文件名（比如 Makefile）
  const scopes = EXT_TO_SCOPE[ext.toLowerCase()] || EXT_TO_SCOPE[base] || [];

  return {
    prefix: fileName,
    body: content.split(/\r?\n/),
    description: `Snippet from ${fileName}`,
    ...(scopes.length > 0 ? { scope: scopes.join(',') } : {}),
  };
}

module.exports = { fileToSnippet };
