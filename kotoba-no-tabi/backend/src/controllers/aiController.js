const openai = require('../services/openaiService');

exports.generate = async (req, res, next) => {
	try {
		const prompt = req.body.prompt || 'Generate a simple quest';
		const result = await openai.generateText(prompt);
		res.json({ result });
	} catch (err) {
		next(err);
	}
};
