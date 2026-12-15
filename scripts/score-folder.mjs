#!/usr/bin/env node
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { extname, join, basename } from 'node:path';

const AUDIO_EXTS = new Set(['.mp3', '.wav', '.m4a', '.ogg', '.webm']);
const MIME_BY_EXT = { '.mp3': 'audio/mpeg', '.wav': 'audio/wav', '.m4a': 'audio/mp4', '.ogg': 'audio/ogg', '.webm': 'audio/webm' };

const folder = process.argv[2];
const rubric = process.argv[3] || 'home-services';
const ingestKey = process.env.SCORELINE_INGEST_KEY;

if (!folder || !ingestKey) {
	console.error('Usage: SCORELINE_INGEST_KEY=wk_xxx node scripts/score-folder.mjs <audio_folder> [rubric_slug]');
	process.exit(1);
}

const entries = await readdir(folder);
const files = entries.filter((f) => AUDIO_EXTS.has(extname(f).toLowerCase())).sort();
const csvRows = [['file', 'overall_score', 'verdict', 'flagged_rules', 'coaching_summary', 'latency_ms']];

for (const file of files) {
	const fullPath = join(folder, file);
	const ext = extname(file).toLowerCase();
	const bytes = await readFile(fullPath);
	const form = new FormData();
	form.append('audio', new Blob([bytes], { type: MIME_BY_EXT[ext] || 'audio/mpeg' }), basename(file));
	form.append('external_id', basename(file));
	form.append('rubric_id', rubric);

	const res = await fetch(`https://scorelineqa.com/api/v1/ingest/${encodeURIComponent(ingestKey)}?rubric=${encodeURIComponent(rubric)}`, {
		method: 'POST',
		body: form
	});
	const data = await res.json();
	if (!res.ok) {
		console.error(`[ERROR] ${file}: ${data.error || res.status}`);
		continue;
	}
	const flagged = (data.results || []).filter((r) => r.status === 'flag').map((r) => r.label || r.ruleId).join('; ');
	csvRows.push([
		file,
		String(data.overall_score ?? data.overallScore ?? ''),
		String(data.verdict ?? ''),
		flagged,
		String(data.coaching_summary ?? '').replaceAll('\n', ' '),
		String(data.latency_ms ?? data.latencyMs ?? '')
	]);
}

const csvContent = csvRows.map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(',')).join('\n');
await writeFile(join(folder, 'scorecards.csv'), csvContent, 'utf8');
console.log(`Saved ${csvRows.length - 1} scored calls to ${join(folder, 'scorecards.csv')}`);
