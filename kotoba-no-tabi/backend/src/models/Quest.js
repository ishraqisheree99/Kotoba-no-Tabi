class QuestModel {
	static async findAll() {
		return [
			{ id: '1', title: 'Intro to Hiragana', description: 'Learn basic characters' },
			{ id: '2', title: 'Basic Vocabulary', description: 'Common nouns and verbs' },
		];
	}
	static async findById(id) {
		return { id, title: 'Sample Quest ' + id, description: 'Details for quest ' + id };
	}
}

module.exports = QuestModel;
