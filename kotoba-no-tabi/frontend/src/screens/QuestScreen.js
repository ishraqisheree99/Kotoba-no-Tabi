import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import QuestItem from '../components/QuestItem';

export default function QuestScreen() {
	const sampleQuests = [
		{ id: '1', title: 'Intro to Hiragana', description: 'Learn basic characters' },
		{ id: '2', title: 'Basic Vocabulary', description: 'Common nouns and verbs' },
	];

	return (
		<View style={styles.container}>
			<Text style={styles.header}>Quests</Text>
			<FlatList
				data={sampleQuests}
				keyExtractor={(i) => i.id}
				renderItem={({ item }) => <QuestItem quest={item} />}
			/>
		</View>
	);
}

const styles = StyleSheet.create({
	container: { flex: 1, padding: 16 },
	header: { fontSize: 20, marginBottom: 12 },
});