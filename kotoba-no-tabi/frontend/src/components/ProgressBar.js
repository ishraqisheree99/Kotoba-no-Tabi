import React from 'react';
import { View, StyleSheet } from 'react-native';

export default function ProgressBar({ progress = 0 }) {
	// progress: 0..1
	return (
		<View style={styles.track}>
			<View style={[styles.fill, { width: `${Math.max(0, Math.min(1, progress)) * 100}%` }]} />
		</View>
	);
}

const styles = StyleSheet.create({
	track: { height: 10, backgroundColor: '#eee', borderRadius: 5, overflow: 'hidden' },
	fill: { height: 10, backgroundColor: '#4caf50' },
});