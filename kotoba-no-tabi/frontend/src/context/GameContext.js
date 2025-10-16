import React, { createContext, useState, useEffect } from 'react';
import { getQuests } from '../services/questService';

export const GameContext = createContext({ quests: [], refreshQuests: async () => {} });

export function GameProvider({ children }) {
	const [quests, setQuests] = useState([]);

	const refreshQuests = async () => {
		const q = await getQuests();
		setQuests(q);
	};

	useEffect(() => {
		refreshQuests();
	}, []);

	return <GameContext.Provider value={{ quests, refreshQuests }}>{children}</GameContext.Provider>;
}