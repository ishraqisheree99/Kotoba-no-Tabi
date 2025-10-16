const openai = require('./openaiService');

exports.generateQuest = async (seed) => {
	// call openai.generateText(seed) in real usage
	const text = await openai.generateText(seed || 'Create a simple language learning quest');
	return { id: Date.now().toString(), title: 'Generated Quest', description: text };
};
