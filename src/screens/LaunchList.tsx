import React, { useEffect, useState, useMemo } from 'react';
import {
    View,
    Text,
    FlatList,
    ActivityIndicator,
    StyleSheet,
    TextInput,

} from 'react-native';
import { fetchAllLaunches } from '../api/spacex';
import type { Launch } from '../api/types';
import LaunchRow from '../components/LaunchRow';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';
import { SafeAreaView } from 'react-native-safe-area-context';

type Props = NativeStackScreenProps<RootStackParamList, 'LaunchList'>;

export default function LaunchList({ navigation }: Props) {
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [launches, setLaunches] = useState<Launch[]>([]);
    const [query, setQuery] = useState('');

    useEffect(() => {
        load();
    }, []);

    async function load() {
        setLoading(true);
        setError(null);
        try {
            const data = await fetchAllLaunches();
            data.sort((a, b) => +new Date(b.date_utc) - +new Date(a.date_utc));
            setLaunches(data);
        } catch (e: any) {
            setError(e.message || 'Error fetching launches');
        } finally {
            setLoading(false);
        }
    }

    async function onRefresh() {
        setRefreshing(true);
        try {
            await load();
        } finally {
            setRefreshing(false);
        }
    }

    const filtered = useMemo(() => {
        if (!query) return launches;
        return launches.filter((l) => l.name.toLowerCase().includes(query.toLowerCase()));
    }, [launches, query]);

    if (loading)
        return (
            <View style={styles.center}>
                <ActivityIndicator />
            </View>
        );

    if (error)
        return (
            <View style={styles.center}>
                <Text>{error}</Text>
            </View>
        );

    return (
        <SafeAreaView style={{ flex: 1 }}>
            <View style={styles.searchWrap}>
                <TextInput
                    placeholder="Search by mission name"
                    value={query}
                    onChangeText={setQuery}
                    style={styles.searchInput}
                    clearButtonMode="while-editing"
                />
            </View>

            <FlatList
                data={filtered}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <LaunchRow
                        launch={item}
                        onPress={() => navigation.navigate('LaunchDetails', { launchId: item.id })}
                    />
                )}
                refreshing={refreshing}
                onRefresh={onRefresh}
                initialNumToRender={12}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    center: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center'
    },
    searchWrap: {
        padding: 12,
        backgroundColor: '#fff'
    },
    searchInput: {
        height: 40,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#ddd',
        paddingHorizontal: 10,
    },
});
