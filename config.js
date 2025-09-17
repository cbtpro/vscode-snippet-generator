const path = require('path');

module.exports = {
  // 忽略的扩展名
  IGNORE_EXTS: ['.md', '.json'],

  // 默认输入目录（项目根目录）
  IN_DIR: path.resolve(process.cwd(), 'src'),

  // 默认输出目录（相对于项目根目录）
  OUT_DIR: path.resolve(process.cwd(), 'snippets-out'),

  // 扩展名到 VSCode 语言 ID 的映射
  EXT_TO_SCOPE: {
    // Web 基础
    '.html': ['html'],
    '.htm': ['html'],
    '.css': ['css'],
    '.scss': ['scss'],
    '.sass': ['sass'],
    '.less': ['less'],

    // JavaScript / TypeScript / React / Vue
    '.js': ['javascript'],
    '.cjs': ['javascript'],
    '.mjs': ['javascript'],
    '.jsx': ['javascriptreact'],
    '.ts': ['typescript'],
    '.tsx': ['typescriptreact', 'typescript'], // tsx 同时属于 ts 和 react
    '.vue': ['vue', 'javascript', 'typescript'], // vue 文件可能包含多种语言

    // Node / 配置文件
    '.json': ['json'],
    '.jsonc': ['jsonc'],
    '.yml': ['yaml'],
    '.yaml': ['yaml'],

    // Markdown / 文本
    '.md': ['markdown'],
    '.txt': ['plaintext'],

    // Python
    '.py': ['python'],

    // Java
    '.java': ['java'],

    // C / C++
    '.c': ['c'],
    '.cpp': ['cpp'],
    '.cc': ['cpp'],
    '.h': ['c'],
    '.hpp': ['cpp'],

    // Go / Rust
    '.go': ['go'],
    '.rs': ['rust'],

    // PHP
    '.php': ['php'],

    // Ruby
    '.rb': ['ruby'],

    // Shell / 脚本
    '.sh': ['shellscript'],
    '.bash': ['shellscript'],
    '.zsh': ['shellscript'],

    // Powershell
    '.ps1': ['powershell'],

    // Swift / Kotlin
    '.swift': ['swift'],
    '.kt': ['kotlin'],

    // C#
    '.cs': ['csharp'],

    // Dart / Flutter
    '.dart': ['dart'],

    // SQL
    '.sql': ['sql'],

    // Makefile
    'Makefile': ['makefile'],
  },
};
