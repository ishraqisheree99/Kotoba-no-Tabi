class ProgressModel {
	static async updateForUser(userId, data) {
		return { userId, ...data, updatedAt: new Date() };
	}
	static async findForUser(userId) {
		return { userId, exp: 0, level: 1 };
	}
}

module.exports = ProgressModel;
