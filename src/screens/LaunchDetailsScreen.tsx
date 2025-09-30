import React, { useEffect, useState } from "react";
import {
    View,
    Text,
    ActivityIndicator,
    StyleSheet,
    Button,
    Alert,
    Linking,
    ScrollView,
} from "react-native";
import * as Location from "expo-location";
import { RouteProp } from "@react-navigation/native";
import { RootStackParamList } from "../../App";
import { WebView } from "react-native-webview";

type LaunchDetailsRouteProp = RouteProp<RootStackParamList, "LaunchDetails">;

interface Props {
    route: LaunchDetailsRouteProp;
}

interface Launch {
    name: string;
    date_utc: string;
    launchpad: string;
    upcoming: boolean;
}

interface Launchpad {
    name: string;
    locality: string;
    region: string;
    latitude: number;
    longitude: number;
}

export default function LaunchDetailsScreen({ route }: Props) {
    const { launchId } = route.params;

    const [launch, setLaunch] = useState<Launch | null>(null);
    const [launchpad, setLaunchpad] = useState<Launchpad | null>(null);
    const [userLocation, setUserLocation] = useState<Location.LocationObject | null>(null);
    const [distance, setDistance] = useState<number | null>(null);
    const [loading, setLoading] = useState(true);

    // Fetch launch + launchpad data
    useEffect(() => {
        const fetchLaunchData = async () => {
            try {
                const launchRes = await fetch(`https://api.spacexdata.com/v5/launches/${launchId}`);
                const launchData = await launchRes.json();
                setLaunch(launchData);

                const launchpadRes = await fetch(
                    `https://api.spacexdata.com/v4/launchpads/${launchData.launchpad}`
                );
                const launchpadData = await launchpadRes.json();
                setLaunchpad(launchpadData);

                setLoading(false);
            } catch (error) {
                Alert.alert("Error", "Failed to load launch details");
                setLoading(false);
            }
        };

        fetchLaunchData();
    }, [launchId]);

    // Get user location
    useEffect(() => {
        const requestLocationPermission = async () => {
            const { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== "granted") {
                Alert.alert(
                    "Permission Denied",
                    "Location permission is required to show your position."
                );
                return;
            }

            const location = await Location.getCurrentPositionAsync({});
            setUserLocation(location);
        };

        requestLocationPermission();
    }, []);

    // Haversine formula to calculate distance between two lat/lon
    const calculateDistance = (
        lat1: number,
        lon1: number,
        lat2: number,
        lon2: number
    ): number => {
        const R = 6371; // Radius of Earth in km
        const dLat = ((lat2 - lat1) * Math.PI) / 180;
        const dLon = ((lon2 - lon1) * Math.PI) / 180;

        const a =
            Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos((lat1 * Math.PI) / 180) *
            Math.cos((lat2 * Math.PI) / 180) *
            Math.sin(dLon / 2) *
            Math.sin(dLon / 2);

        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        return R * c; // Distance in kilometers
    };

    // Calculate distance when both locations are available
    useEffect(() => {
        if (userLocation && launchpad) {
            const dist = calculateDistance(
                userLocation.coords.latitude,
                userLocation.coords.longitude,
                launchpad.latitude,
                launchpad.longitude
            );
            setDistance(dist);
        }
    }, [userLocation, launchpad]);

    // Open Google Maps directly for navigation
    const openDirections = () => {
        if (!launchpad) return;

        const lat = launchpad.latitude;
        const lon = launchpad.longitude;
        const url = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lon}`;
        Linking.openURL(url);
    };

    if (loading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" />
            </View>
        );
    }

    return (
        <ScrollView style={styles.container}>
            {launch && launchpad ? (
                <>
                    {/* Launch Info */}
                    <View style={styles.infoContainer}>
                        <Text style={styles.title}>{launch.name}</Text>
                        <Text style={styles.subtitle}>
                            {launchpad.name} — {launchpad.locality}, {launchpad.region}
                        </Text>
                    </View>

                    {/* Google Maps WebView */}
                    <View style={styles.mapContainer}>
                        <WebView
                            style={styles.map}
                            source={{
                                uri: `https://www.google.com/maps?q=${launchpad.latitude},${launchpad.longitude}&z=12&output=embed`,
                            }}
                            javaScriptEnabled={true}
                            domStorageEnabled={true}
                            scrollEnabled={false}
                        />
                    </View>

                    {/* Directions Button */}
                    <View style={styles.buttonContainer}>
                        <Button title="Open in Google Maps" onPress={openDirections} />
                    </View>

                    {/* Distance */}
                    {distance !== null && (
                        <View style={styles.distanceContainer}>
                            <Text style={styles.distanceText}>
                                Distance from your location:{" "}
                                <Text style={{ fontWeight: "bold" }}>
                                    {distance.toFixed(2)} km
                                </Text>
                            </Text>
                        </View>
                    )}
                </>
            ) : (
                <Text style={styles.center}>Launch data unavailable</Text>
            )}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#fff" },
    center: { flex: 1, justifyContent: "center", alignItems: "center" },
    infoContainer: { padding: 16 },
    title: { fontSize: 22, fontWeight: "bold" },
    subtitle: { fontSize: 16, color: "#555", marginTop: 4 },
    mapContainer: {
        height: 300,
        marginHorizontal: 16,
        borderRadius: 10,
        overflow: "hidden",
        borderWidth: 1,
        borderColor: "#ddd",
    },
    map: {
        flex: 1,
    },
    buttonContainer: { padding: 16 },
    distanceContainer: {
        marginTop: 10,
        paddingHorizontal: 16,
        paddingVertical: 8,
        alignItems: "center",
    },
    distanceText: {
        fontSize: 16,
        color: "#333",
    },
});
