import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';

export default function HomeScreen({ navigation }) {
	return (
		<View style={styles.container}>
			<Text style={styles.title}>Kotoba no Tabi</Text>
			<Button title="Quests" onPress={() => navigation.navigate('Quest')} />
			<Button title="Battle" onPress={() => navigation.navigate('Battle')} />
			<Button title="Learn" onPress={() => navigation.navigate('Learn')} />
			<Button title="Profile" onPress={() => navigation.navigate('Profile')} />
		</View>
	);
}

const styles = StyleSheet.create({
	container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 16 },
	title: { fontSize: 24, marginBottom: 16 },
});