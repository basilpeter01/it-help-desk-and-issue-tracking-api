const fs = require('fs').promises;
const path = require('path');

const DATA_DIR = path.join(__dirname, '..', '..', 'data');
const writeQueues = new Map();

async function ensureFile(filePath) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(filePath);
  } catch {
    await fs.writeFile(filePath, '[]', 'utf8');
  }
}

async function readData(filename) {
  const filePath = path.join(DATA_DIR, filename);
  await ensureFile(filePath);
  const raw = await fs.readFile(filePath, 'utf8');
  return raw.trim() ? JSON.parse(raw) : [];
}

function writeData(filename, data) {
  const filePath = path.join(DATA_DIR, filename);
  const previous = writeQueues.get(filename) || Promise.resolve();
  const next = previous
    .catch(() => {})
    .then(async () => {
      await ensureFile(filePath);
      await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf8');
    });
  writeQueues.set(filename, next);
  return next;
}

module.exports = {
  readData,
  writeData
};

