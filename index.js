const path = require('path');
const { processDirectory } = require('./processor');
const { IN_DIR, OUT_DIR } = require('./config');

(function main() {
  const args = process.argv.slice(2);

  // 输入目录（第一个参数，默认当前目录）
  const inDir = args[0] ? path.resolve(args[0]) : IN_DIR;

  // 输出目录（第二个参数，默认 config.OUT_DIR）
  const outDir = args[1] ? path.resolve(args[1]) : OUT_DIR;
  console.log(`🔍 输入目录: ${inDir}`);
  console.log(`🔍 输出目录: ${outDir}`);
  if (inDir === outDir) {
    console.error('❌ 输入目录和输出目录不能相同，否则会产生循环处理！');
    process.exit(1);
  }

  processDirectory(inDir, outDir);
})();
