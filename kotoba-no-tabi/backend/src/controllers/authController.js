const User = require('../models/User');

exports.register = async (req, res, next) => {
	try {
		// ...simple stub (replace with hashing + validation)...
		const { username } = req.body;
		const user = await User.create({ username });
		res.status(201).json({ user });
	} catch (err) {
		next(err);
	}
};

exports.login = async (req, res, next) => {
	try {
		// ...stub login: no password checks...
		const { username } = req.body;
		const user = await User.findOne({ username }) || { id: 'guest', username };
		// return minimal token-like object
		res.json({ user, token: 'stub-token' });
	} catch (err) {
		next(err);
	}
};

exports.logout = async (req, res) => {
	// ...stub...
	res.json({ ok: true });
};

exports.me = async (req, res) => {
	// relies on auth middleware setting req.user
	res.json({ user: req.user || null });
};
