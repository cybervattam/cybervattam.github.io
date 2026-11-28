const fs = require('fs');
const path = require('path');

function removeDirSync(targetDir) {
  if (!fs.existsSync(targetDir)) return;
  const entries = fs.readdirSync(targetDir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(targetDir, entry.name);
    if (entry.isDirectory()) {
      removeDirSync(fullPath);
    } else {
      fs.unlinkSync(fullPath);
    }
  }
  try {
    fs.rmdirSync(targetDir);
  } catch (err) {
    if (err.code !== 'ENOENT') throw err;
  }
}

for (const directory of ['dist', 'site/generated']) {
  const target = path.join(__dirname, '..', directory);
  try {
    removeDirSync(target);
  } catch {
    fs.rmSync(target, { recursive: true, force: true, maxRetries: 3 });
  }
}

