import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

export default function CharacterCard({ character }) {
	return (
		<View style={styles.card}>
			{character?.image ? <Image source={{ uri: character.image }} style={styles.image} /> : null}
			<Text style={styles.name}>{character?.name ?? 'Unknown'}</Text>
		</View>
	);
}

const styles = StyleSheet.create({
	card: { alignItems: 'center', padding: 12, borderWidth: 1, borderRadius: 8, margin: 8 },
	image: { width: 80, height: 80, borderRadius: 40, marginBottom: 8 },
	name: { fontSize: 16 },
});