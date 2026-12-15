exports.handler = async function (context, event, callback) {
	const ingestKey = context.SCORELINE_INGEST_KEY;
	const rubric = event.rubric || context.SCORELINE_RUBRIC || 'support';
	if (!ingestKey || !event.RecordingUrl) {
		return callback(null, { skipped: true, reason: 'Missing SCORELINE_INGEST_KEY or RecordingUrl' });
	}
	const recordingMp3Url = event.RecordingUrl.endsWith('.mp3') ? event.RecordingUrl : `${event.RecordingUrl}.mp3`;
	const response = await fetch(
		`https://scorelineqa.com/api/v1/ingest/${encodeURIComponent(ingestKey)}?rubric=${encodeURIComponent(rubric)}`,
		{
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({
				recording_url: recordingMp3Url,
				external_id: event.CallSid || event.RecordingSid,
				agent: event.AgentName || event.From || 'Twilio Agent',
				customer: event.To || 'Caller'
			})
		}
	);
	const result = await response.json();
	return callback(null, { status: response.status, result });
};
