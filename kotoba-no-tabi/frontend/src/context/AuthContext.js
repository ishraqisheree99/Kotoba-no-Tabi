import React, { createContext, useState, useEffect } from 'react';
import * as authService from '../services/authService';

export const AuthContext = createContext({ user: null, login: async () => {}, logout: async () => {} });

export function AuthProvider({ children }) {
	const [user, setUser] = useState(null);

	useEffect(() => {
		(async () => {
			const u = await authService.getCurrentUser();
			setUser(u);
		})();
	}, []);

	const login = async (credentials) => {
		const u = await authService.login(credentials);
		setUser(u);
		return u;
	};

	const logout = async () => {
		await authService.logout();
		setUser(null);
	};

	return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
}