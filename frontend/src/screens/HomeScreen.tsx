import { FlatList, Text, View, TouchableOpacity } from 'react-native';
import { useEffect, useState } from "react";
import axios from "axios";
import {API_URL} from "../app.config";
import {styles} from "../styles/styles";


export function HomeScreen({ navigation }: any) {
    const [recipes, setRecipes] = useState<any[]>([]);

    const loadRecipes = async () => {
        const res = await axios.get(API_URL);
        setRecipes(res.data);
    };

    useEffect(() => {
        loadRecipes();
    }, []);

    return (
        <View style={styles.container}>
            <FlatList
                data={recipes}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('Detail', { item })}>
                        <Text style={styles.text}>
                            {item.id}: {item.title}
                        </Text>
                    </TouchableOpacity>
                )}
            />
            <TouchableOpacity style={styles.addButton} onPress={() => navigation.navigate('Add')}>
                <Text>
                    Neues Rezept hinzufügen
                </Text>
            </TouchableOpacity>
        </View>
    );
}