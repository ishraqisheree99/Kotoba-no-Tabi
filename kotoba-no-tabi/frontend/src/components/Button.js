import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function Button({ title, onPress, style }) {
	return (
		<TouchableOpacity style={[styles.button, style]} onPress={onPress}>
			<Text style={styles.text}>{title}</Text>
		</TouchableOpacity>
	);
}

const styles = StyleSheet.create({
	button: { backgroundColor: '#0066cc', padding: 10, borderRadius: 6, alignItems: 'center' },
	text: { color: '#fff', fontWeight: '600' },
});