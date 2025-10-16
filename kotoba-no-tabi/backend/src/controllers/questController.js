const Quest = require('../models/Quest');

exports.list = async (req, res, next) => {
	try {
		const quests = await Quest.findAll?.() || [
			{ id: '1', title: 'Intro to Hiragana', description: 'Learn basic characters' },
		];
		res.json(quests);
	} catch (err) {
		next(err);
	}
};

exports.get = async (req, res, next) => {
	try {
		const quest = await Quest.findById?.(req.params.id) || { id: req.params.id, title: 'Sample Quest' };
		res.json(quest);
	} catch (err) {
		next(err);
	}
};
