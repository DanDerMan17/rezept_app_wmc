import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f5f5f5',
    },
    text: {
        fontSize: 24,
        color: 'blue',
        fontWeight: 'bold',
    },

    heading: {
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 12,
    },
    card: {
        backgroundColor: '#fff',
        padding: 12,
        marginVertical: 6,
        borderRadius: 8,
        width: '100%',
        alignItems: 'center',
    },
    cardTitle: {
        fontSize: 16,
        fontWeight: '500',
    },
    description: {
        color: '#888',
        fontSize: 12,
    },
    errorBox: {
        backgroundColor: '#fdecea',
        borderColor: '#f44336',
        borderWidth: 1,
        borderRadius: 6,
        padding: 10,
        marginBottom: 8,
        width: '100%',
    },
    errorBoxSystem: {
        backgroundColor: '#fff3e0',
        borderColor: '#ff9800',
    },
    errorText: {
        color: '#b71c1c',
        fontSize: 13,
    },
    empty: {
        textAlign: 'center',
        color: '#aaa',
        marginTop: 24,
    },
    form: {
        width: '100%',
        padding: 16,
        gap: 8,
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 6,
        padding: 10,
        backgroundColor: '#fff',
        width: '100%',
    },
    button: {
        backgroundColor: '#ff0000',
        padding: 12,
        borderRadius: 6,
        alignItems: 'center',
    },
    addButton: {
        backgroundColor: '#21af00',
        padding: 12,
        borderRadius: 6,
        alignItems: 'center',
    },
    buttonDisabled: {
        backgroundColor: '#aaa',
    },
    buttonText: {
        color: '#fff',
        fontWeight: 'bold',
    },
});