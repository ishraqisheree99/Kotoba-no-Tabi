// Minimal model stub. Replace with real mongoose schema when using MongoDB.
class UserModel {
	static async create(data) {
		return { id: Date.now().toString(), ...data };
	}
	static async findOne(query) {
		// ...stub returning null to simulate not found...
		return null;
	}
	static async findById(id) {
		return { id, name: 'User ' + id, level: 1 };
	}
}

module.exports = UserModel;
