import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const contacts = [
  { id: '1', name: 'Dave John', role: 'Criador', image: require('../../assets/banana.png') },
  { id: '2', name: 'Kassie E. Holmes', role: 'Recursos Humanos', image: require('../../assets/maca.png') },
  { id: '3', name: 'Roger V. Scott', role: 'Vendas', image: require('../../assets/melancia.png') },
];

export default function Contacts({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Contatos</Text>
      <FlatList
        data={contacts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('profile', { contact: item })}
          >
            <Image source={item.image} style={styles.avatar} />
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.role}>{item.role}</Text>
            </View>
            <View style={styles.actions}>
              <Ionicons name="call" size={22} color="#2563eb" style={{ marginRight: 10 }} />
              <Ionicons name="chatbubble" size={22} color="#6b7280" />
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 20 },
  title: { fontSize: 16, fontWeight: '600', marginBottom: 16 },
  card: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  avatar: { width: 50, height: 50, borderRadius: 25, marginRight: 12 },
  name: { fontSize: 15, fontWeight: '500' },
  role: { color: '#6b7280', fontSize: 13 },
  actions: { flexDirection: 'row', alignItems: 'center' },
});
