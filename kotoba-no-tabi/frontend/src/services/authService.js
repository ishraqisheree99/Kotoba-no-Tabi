import { apiPost } from './api';

export async function login(credentials) {
	// Replace with real API call
	// return apiPost('/auth/login', credentials);
	// stub:
	return { id: 'user1', name: credentials.username ?? 'Player', level: 1 };
}

export async function logout() {
	// stub
	return true;
}

export async function getCurrentUser() {
	// stub
	return { id: 'user1', name: 'Player', level: 1 };
}
