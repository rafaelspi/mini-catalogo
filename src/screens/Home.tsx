import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../routes/stack.routes';

type NavigationProp = StackNavigationProp<RootStackParamList, 'Home'>;

const DATA = [
  { id: '1', name: 'Notebook Gamer', price: 'R$ 4.500', image: require('../../assets/notebook.jpg')},
  { id: '2', name: 'Mouse Sem Fio', price: 'R$ 150', image: require('../../assets/mouse.jpg')},
  { id: '3', name: 'Teclado Mecânico', price: 'R$ 350', image: require('../../assets/teclado.jpg')},
  { id: '4', name: 'Monitor 24"', price: 'R$ 800', image: require('../../assets/monitor.png') },
];

export default function Home() {
  const navigation = useNavigation<NavigationProp>();

  return (
    <View style={{ flex: 1 }}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Catálogo de produtos</Text>
      </View>
      <View style={styles.container}>
        <FlatList
          data={DATA}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity 
              style={styles.card} 
              onPress={() => navigation.navigate('Details', { produto: item })}
            >
              <Text style={styles.title}>{item.name}</Text>
              <Text>{item.price}</Text>
            </TouchableOpacity>
          )}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    padding: 20, 
    backgroundColor: '#F4F4F9' },

  card: { 
    padding: 20, 
    backgroundColor: '#f0f0f0', 
    marginBottom: 10, 
    borderRadius: 8 },

  title: { 
    fontWeight: 'bold', 
    fontSize: 16 },
  
  header: {
    padding: 20,
    backgroundColor: '#F4F4F9',
    alignItems: 'center'},

  headerText: {
    fontFamily: 'Arial',
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333'}
});