import {View, TextInput, TouchableOpacity, Text} from 'react-native';
import {useState} from "react";
import axios from "axios";
import {API_URL} from "../app.config";
import {styles} from "../styles/styles";

export function AddScreen({navigation}: any) {
    const [id, setId] = useState("");
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");

    const handleAdd = async () => {
        if (!id || !title || !description) {
            console.log("Error - Befülle alle Felder!");
            return;
        }
        try {
            await axios.post(API_URL, {id, title, description});
        } catch {
            console.log("Error - Failed to add");
        }
    };

    return (
        <View style={styles.container}>
            <TextInput style={styles.input}
                placeholder="Id" value={id}
                onChangeText={setId}/>
            <TextInput style={styles.input}
                placeholder="Title" value={title}
                onChangeText={setTitle}/>
            <TextInput style={styles.input}
                placeholder="Description" value={description}
                onChangeText={setDescription}/>
            <TouchableOpacity style={styles.addButton} onPress={handleAdd}>
                <Text>Add</Text>
            </TouchableOpacity>
        </View>
    );
}