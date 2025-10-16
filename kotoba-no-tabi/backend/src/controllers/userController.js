const User = require('../models/User');

exports.getProfile = async (req, res, next) => {
	try {
		const userId = req.params.id || req.user?.id;
		const user = await User.findById?.(userId) || { id: userId, name: 'Guest', level: 1 };
		res.json(user);
	} catch (err) {
		next(err);
	}
};
