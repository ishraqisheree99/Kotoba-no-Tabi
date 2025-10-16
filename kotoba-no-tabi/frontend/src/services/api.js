const API_BASE = 'https://api.example.com'; // replace with real endpoint

export async function apiGet(path) {
	const res = await fetch(`${API_BASE}${path}`);
	if (!res.ok) throw new Error(`API GET error: ${res.status}`);
	return res.json();
}

export async function apiPost(path, body) {
	const res = await fetch(`${API_BASE}${path}`, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(body),
	});
	if (!res.ok) throw new Error(`API POST error: ${res.status}`);
	return res.json();
}
