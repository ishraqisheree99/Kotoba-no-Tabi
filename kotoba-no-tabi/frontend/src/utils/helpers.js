export function formatDate(date) {
	const d = date ? new Date(date) : new Date();
	return d.toISOString().split('T')[0];
}

export function calculateLevel(exp = 0) {
	// simple formula: every 100 exp = level
	return Math.floor(exp / 100) + 1;
}
