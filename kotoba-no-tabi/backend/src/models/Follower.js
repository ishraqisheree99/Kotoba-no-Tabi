class FollowerModel {
	static async follow(userId, targetId) {
		return { follower: userId, target: targetId, createdAt: new Date() };
	}
	static async listForUser(userId) {
		return [];
	}
}

module.exports = FollowerModel;
