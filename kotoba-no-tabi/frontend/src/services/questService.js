import { apiGet } from './api';

export async function getQuests() {
	// return apiGet('/quests');
	// stub:
	return [
		{ id: '1', title: 'Intro to Hiragana', description: 'Learn basic characters' },
		{ id: '2', title: 'Basic Vocabulary', description: 'Common nouns and verbs' },
	];
}

export async function getQuestById(id) {
	// return apiGet(`/quests/${id}`);
	// stub:
	return { id, title: 'Sample Quest', description: 'Details for quest ' + id };
}
