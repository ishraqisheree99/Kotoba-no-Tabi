import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function QuestItem({ quest, onPress }) {
	return (
		<TouchableOpacity style={styles.container} onPress={() => onPress?.(quest)}>
			<Text style={styles.title}>{quest.title}</Text>
			<Text style={styles.desc}>{quest.description}</Text>
		</TouchableOpacity>
	);
}

const styles = StyleSheet.create({
	container: { padding: 12, borderBottomWidth: 1, borderColor: '#eee' },
	title: { fontSize: 16, fontWeight: '600' },
	desc: { color: '#666', marginTop: 4 },
});