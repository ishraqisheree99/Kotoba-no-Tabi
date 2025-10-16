import React, { useContext } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { AuthContext } from '../context/AuthContext';

export default function ProfileScreen() {
	const { user } = useContext(AuthContext);
	return (
		<View style={styles.container}>
			<Text style={styles.title}>Profile</Text>
			<Text>Name: {user?.name ?? 'Guest'}</Text>
			<Text>Level: {user?.level ?? 1}</Text>
		</View>
	);
}

const styles = StyleSheet.create({
	container: { flex: 1, padding: 16 },
	title: { fontSize: 20, marginBottom: 8 },
});