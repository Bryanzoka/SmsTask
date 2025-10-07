import { View, Text, Image, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as SMS from 'expo-sms'; 

export default function Profile({ route }) {
  const { contact } = route.params;


  const sendSMS = async () => {
    const isAvailable = await SMS.isAvailableAsync();
    if (isAvailable) {
      await SMS.sendSMSAsync(
        ['+559999999999'], 
        `Olá ${contact.name}, tudo bem?`
      );
    } else {
      Alert.alert('Aviso', 'Seu dispositivo não suporta envio de SMS.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Contatos</Text>
      <View style={styles.center}>
        <Image source={contact.image} style={styles.avatar} />
        <Text style={styles.name}>{contact.name}</Text>
        <Text style={styles.role}>{contact.role}</Text>
        <Text style={styles.email}>
          {contact.name.toLowerCase().replace(/\s+/g, '')}@email.com
        </Text>

        <View style={styles.actions}>
          <TouchableOpacity onPress={() => Alert.alert('Chamada', 'Aqui você faria uma ligação...')}>
            <Ionicons name="call" size={30} color="#2563eb" style={{ marginRight: 30 }} />
          </TouchableOpacity>

          <TouchableOpacity onPress={sendSMS}>
            <Ionicons name="chatbubble" size={30} color="#6b7280" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 20 },
  title: { fontSize: 16, fontWeight: '600', marginBottom: 16 },
  center: { alignItems: 'center', justifyContent: 'center', flex: 1 },
  avatar: { width: 120, height: 120, borderRadius: 60, marginBottom: 20 },
  name: { fontSize: 18, fontWeight: '600' },
  role: { color: '#6b7280', marginBottom: 4 },
  email: { color: '#9ca3af', marginBottom: 20 },
  actions: { flexDirection: 'row', marginTop: 10 },
});
