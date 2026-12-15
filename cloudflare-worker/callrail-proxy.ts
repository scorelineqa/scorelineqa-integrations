interface Env {
	DEFAULT_INGEST_KEY: string;
}

const CLIENT_ROUTES: Record<string, { ingestKey?: string; rubric: string }> = {
	COM_HVAC_CLIENT_1: { rubric: 'home-services' },
	COM_PLUMBING_CLIENT_2: { rubric: 'home-services' }
};

export default {
	async fetch(request: Request, env: Env): Promise<Response> {
		if (request.method !== 'POST') return new Response('Method Not Allowed', { status: 405 });
		const payload = (await request.json()) as Record<string, unknown>;
		const companyId = String(payload.company_id ?? '');
		const route = CLIENT_ROUTES[companyId] ?? { rubric: 'home-services' };
		const ingestKey = route.ingestKey ?? env.DEFAULT_INGEST_KEY;
		const targetUrl = `https://scorelineqa.com/api/v1/ingest/${encodeURIComponent(ingestKey)}?rubric=${encodeURIComponent(route.rubric)}`;
		const upstream = await fetch(targetUrl, {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify(payload)
		});
		return new Response(await upstream.text(), {
			status: upstream.status,
			headers: { 'Content-Type': 'application/json' }
		});
	}
};
