import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import type { Launch } from '../api/types';

type Props = {
    launch: Launch;
    onPress: () => void;
};

const LaunchRow: React.FC<Props> = ({ launch, onPress }) => {
    const date = new Date(launch.date_utc).toLocaleDateString();
    const imageUri = launch.links?.patch?.small ?? undefined;
    const status = launch.upcoming
        ? 'Upcoming'
        : launch.success === true
            ? 'Success'
            : launch.success === false
                ? 'Failed'
                : 'Unknown';

    return (
        <TouchableOpacity style={styles.container} onPress={onPress}>

            <Image
                source={{
                    uri: launch.links.patch.small
                        ? launch.links.patch.small
                        : "https://via.placeholder.com/80", // fallback image
                }}
                style={{ width: 50, height: 50, borderRadius: 8 }}
            />
            <View style={styles.meta}>
                <Text style={styles.title}>{launch.name}</Text>
                <Text style={styles.subtitle}>
                    {date} • {status}
                </Text>
            </View>
        </TouchableOpacity>
    );
};

export default React.memo(LaunchRow);

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        padding: 12,
        alignItems: 'center',
        borderBottomWidth: 1,
        borderColor: '#eee',
    },
    image: { width: 64, height: 64, borderRadius: 8, marginRight: 12, backgroundColor: '#ddd' },
    meta: { flex: 1 },
    title: { fontSize: 16, fontWeight: '600' },
    subtitle: { fontSize: 13, color: '#555', marginTop: 4 },
});
