import { View, Text, TouchableOpacity, Alert } from 'react-native';
import axios from "axios";
import {API_URL} from "../app.config";
import {styles} from "../styles/styles";


export function DetailScreen({ route, navigation }: any) {
    const { item } = route.params;

    const handleDelete = async () => {
        try {
            await axios.delete(`${API_URL}/${item.id}`);
            navigation.goBack();
        } catch {
            console.log("Error - Failed to delete");
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.text}>Title: {item.title}</Text>
            <Text style={styles.card}>{item.description}</Text>
            <TouchableOpacity onPress={handleDelete}>
                <Text style={styles.button}>Delete</Text>
            </TouchableOpacity>
        </View>
    );
}