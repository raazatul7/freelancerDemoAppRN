import React from 'react';
import {
    View,
    Text,
    FlatList,
    TouchableOpacity,
    StyleSheet,
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { Freelancer } from '../types';
import { SafeAreaView } from 'react-native-safe-area-context';
import mockData from '../data/frontend_mock_data.json';
import { RootStackParamList } from '../navigation/AppNavigator';

type FreelancerListScreenNavigationProp = StackNavigationProp<
    RootStackParamList,
    'FreelancerList'
>;

interface Props {
    navigation: FreelancerListScreenNavigationProp;
}

const FreelancerListScreen: React.FC<Props> = ({ navigation }) => {
    const renderFreelancerItem = ({ item }: { item: Freelancer }) => (
        <TouchableOpacity
            style={styles.freelancerItem}
            onPress={() => navigation.navigate('BookingForm', { freelancer: item })}
        >
            <View style={styles.freelancerInfo}>
                <Text style={styles.freelancerName}>{item.name}</Text>
                <Text style={styles.freelancerSkill}>{item.skill}</Text>
            </View>
            <View style={styles.rateContainer}>
                <Text style={styles.rateText}>${item.hourlyRate}/hr</Text>
            </View>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Freelancers</Text>
                <TouchableOpacity
                    style={styles.historyButton}
                    onPress={() => navigation.navigate('BookingHistory')}
                >
                    <Text style={styles.historyButtonText}>History</Text>
                </TouchableOpacity>
            </View>
            <SafeAreaView style={styles.content} edges={['bottom']}>
                <FlatList
                    data={mockData.freelancers}
                    renderItem={renderFreelancerItem}
                    keyExtractor={(item) => item.id}
                    contentContainerStyle={styles.listContainer}
                />
            </SafeAreaView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 20,
        paddingTop: 60, // Add extra padding for status bar
        backgroundColor: '#fff',
        borderBottomWidth: 1,
        borderBottomColor: '#e0e0e0',
    },
    content: {
        flex: 1,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333',
    },
    historyButton: {
        backgroundColor: '#007AFF',
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 8,
    },
    historyButtonText: {
        color: '#fff',
        fontWeight: '600',
    },
    listContainer: {
        padding: 16,
    },
    freelancerItem: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 3.84,
        elevation: 5,
    },
    freelancerInfo: {
        flex: 1,
    },
    freelancerName: {
        fontSize: 18,
        fontWeight: '600',
        color: '#333',
        marginBottom: 4,
    },
    freelancerSkill: {
        fontSize: 14,
        color: '#666',
    },
    rateContainer: {
        backgroundColor: '#007AFF',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 6,
    },
    rateText: {
        color: '#fff',
        fontWeight: '600',
        fontSize: 14,
    },
});

export default FreelancerListScreen; 