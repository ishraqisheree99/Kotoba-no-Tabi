const Progress = require('../models/Progress');

exports.addExp = async (userId, exp) => {
	// ...simple stub: fetch and increment...
	const current = await Progress.findForUser(userId);
	const updated = { ...current, exp: (current.exp || 0) + (exp || 0) };
	await Progress.updateForUser(userId, updated);
	return updated;
};

exports.getProgress = async (userId) => {
	return Progress.findForUser(userId);
};
