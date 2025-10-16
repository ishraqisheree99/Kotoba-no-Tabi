import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function BattleScreen() {
	return (
		<View style={styles.container}>
			<Text style={styles.title}>Battle</Text>
			<Text>Battle system coming soon.</Text>
		</View>
	);
}

const styles = StyleSheet.create({
	container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
	title: { fontSize: 24, marginBottom: 8 },
});