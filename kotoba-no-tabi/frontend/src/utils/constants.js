export const API_BASE_URL = process.env.API_BASE_URL || 'https://api.example.com';
export const WS_BASE_URL = process.env.WS_BASE_URL || API_BASE_URL.replace(/^http/, 'ws');

export const STORAGE_KEYS = {
	TOKEN: 'kotoba_token',
	USER: 'kotoba_user',
};

// logical API path segments (backend routes)
export const API_PATHS = {
	AUTH: '/auth',
	QUESTS: '/quests',
	USERS: '/users',
	AI: '/ai',
};

// helper to build full endpoint URLs
export function apiUrl(path) {
	return `${API_BASE_URL}${path}`;
}
