module.exports = (req, res, next) => {
	// ...very small stub: parse Authorization header "Bearer <token>"...
	const auth = req.headers.authorization;
	if (auth) {
		const token = auth.split(' ')[1];
		// In a real app verify token. Here we set a stub user.
		req.user = { id: 'user1', name: 'Stub User', token };
	}
	next();
};
