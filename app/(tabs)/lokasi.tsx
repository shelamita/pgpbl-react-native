import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import { useRouter } from 'expo-router';
import { initializeApp } from 'firebase/app';
import { getDatabase, onValue, ref, remove } from 'firebase/database';
import React, { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, Alert, Linking, RefreshControl, SectionList, StyleSheet, TouchableOpacity, View } from 'react-native';

export default function LokasiScreen() {
    // Your web app's Firebase configuration
    const firebaseConfig = {
        apiKey: "AIzaSyC52mQBLBdQClAlZQCtSoa3RBoln6gk1fg",
        authDomain: "pgpbl-cinga.firebaseapp.com",
        databaseURL: "https://pgpbl-cinga-default-rtdb.firebaseio.com",
        projectId: "pgpbl-cinga",
        storageBucket: "pgpbl-cinga.firebasestorage.app",
        messagingSenderId: "431905541962",
        appId: "1:431905541962:web:8eaeaf8572dc7f64c4bbb3"
    };

    // Initialize Firebase
    const app = initializeApp(firebaseConfig);
    const db = getDatabase(app);
    const [sections, setSections] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const handlePress = (coordinates) => {
        const [latitude, longitude] = coordinates.split(',').map(coord => coord.trim());
        const url = `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`;
        Linking.openURL(url);
    };

    // if running on web platform
    // if running on ios or android platform
    const handleDelete = (id) => {
        Alert.alert(
            "Hapus Lokasi",
            "Apakah Anda yakin ingin menghapus lokasi ini?",
            [
                {
                    text: "Batal",
                    style: "cancel"
                },
                {
                    text: "Hapus",
                    onPress: () => {
                        const pointRef = ref(db, `points/${id}`);
                        remove(pointRef);
                    },
                    style: "destructive"
                }
            ]
        );
    }



    useEffect(() => {
        const pointsRef = ref(db, 'points/');

        // Listen for data changes
        const unsubscribe = onValue(pointsRef, (snapshot) => {
            const data = snapshot.val();
            if (data) {
                // Transform the Firebase object into an array
                const pointsArray = Object.keys(data).map(key => ({
                    id: key,
                    ...data[key]
                }));


                // Format for SectionList
                const formattedData = [{
                    title: 'Lokasi Tersimpan',
                    data: pointsArray
                }];
                setSections(formattedData);
            } else {
                setSections([]);
            }
            setLoading(false);
        }, (error) => {
            console.error(error);
            setLoading(false);
        });

        // Cleanup listener on component unmount
        return () => unsubscribe();
    }, []);


    const onRefresh = useCallback(() => {
        setRefreshing(true);
        // Since Firebase provides real-time data, we can simulate a refresh
        // for UX purposes. A real data refetch isn't strictly necessary unless
        // you want to force a re-read from the server.
        setTimeout(() => {
            setRefreshing(false);
        }, 1000);
    }, []);


    if (loading) {
        return (
            <ThemedView style={styles.container}>
                <ActivityIndicator size="large" />
            </ThemedView>
        );
    }

    // get route from useRouter
    const router = useRouter();

    // Navigate to form edit screen
    const handleEdit = (item) => {
        router.push({
            pathname: "/formeditlocation",
            params: {
                id: item.id,
                name: item.name,
                coordinates: item.coordinates,
                accuration: item.accuration || ''
            }
        });
    };
    
    return (
        <View style={styles.container}>
            {sections.length > 0 ? (
                <SectionList
                    sections={sections}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => (
                        <TouchableOpacity onPress={() => handlePress(item.coordinates)}>

                            <View style={styles.item}>
                                <ThemedText style={styles.itemName}>{item.name}</ThemedText>
                                <ThemedText>{item.coordinates}</ThemedText>
                                <View>
                                    <TouchableOpacity onPress={() => handleEdit(item)} style={styles.deleteButton}>
                                        <FontAwesome5 name="pencil-alt" size={24} color="orange" />
                                    </TouchableOpacity>

                                    <TouchableOpacity onPress={() => handleDelete(item.id)} style={styles.deleteButton}>
                                        <FontAwesome5 name="trash" size={24} color="red" />
                                    </TouchableOpacity>
                                </View>
                            </View>
                        </TouchableOpacity>
                    )}
                    renderSectionHeader={({ section: { title } }) => (
                        <ThemedText style={styles.header}>{title}</ThemedText>
                    )}
                    refreshControl={
                        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
                    }
                />
            ) : (
                <ThemedView style={styles.container}>
                    <ThemedText>Tidak ada data lokasi tersimpan.</ThemedText>
                </ThemedView>
            )}
        </View>
    );
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: 22,
        justifyContent: 'center',
        alignItems: 'center',
    },
    item: {
        backgroundColor: '#a7dcffff',
        padding: 20,
        marginVertical: 8,
        marginHorizontal: 16,
        borderRadius: 8,
    },
    itemName: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    header: {
        fontSize: 24,
        fontWeight: 'bold',
        backgroundColor: '#000000ff',
        color: '#ffffffff',
        padding: 16,
    },
    deleteButton: {
        padding: 5,
        marginRight: 16,
    }
});
