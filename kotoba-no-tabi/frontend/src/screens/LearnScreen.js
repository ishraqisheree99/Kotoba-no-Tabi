import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function LearnScreen() {
	return (
		<View style={styles.container}>
			<Text style={styles.title}>Learn</Text>
			<Text>Lessons and exercises will appear here.</Text>
		</View>
	);
}

const styles = StyleSheet.create({
	container: { flex: 1, padding: 16 },
	title: { fontSize: 20, marginBottom: 8 },
});