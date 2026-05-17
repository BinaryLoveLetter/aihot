import fs from 'fs';
import { join } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import { supabaseHotspotRepository } from '../server/models/supabase-db.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const dataFile = join(__dirname, '../data/hotspots.json');

if (process.env.USE_SUPABASE !== 'true') {
  console.error('Set USE_SUPABASE=true before running this migration.');
  process.exit(1);
}

if (!fs.existsSync(dataFile)) {
  console.error(`No local data file found at ${dataFile}`);
  process.exit(1);
}

const raw = JSON.parse(fs.readFileSync(dataFile, 'utf8'));
const hotspots = Array.isArray(raw.hotspots) ? raw.hotspots : [];

if (!hotspots.length) {
  console.log('No hotspots to migrate.');
  process.exit(0);
}

await supabaseHotspotRepository.insertMany(hotspots);
console.log(`Migrated ${hotspots.length} hotspots to Supabase.`);
