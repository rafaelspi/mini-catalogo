import React from 'react';
import { View, Text, StyleSheet,Image } from 'react-native';
import { useRoute, RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../routes/stack.routes';

type DetailsRouteProp = RouteProp<RootStackParamList, 'Details'>;

export default function Details() {
  const route = useRoute<DetailsRouteProp>();
  const { produto } = route.params;

  return (
    <View style={styles.container}>
      <Image source={produto.image} style={styles.image}/>
      <Text style={styles.title}>{produto.name}</Text>
      <Text style={styles.price}>Preço: {produto.price}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center'},
  image: { width: 200, height: 200, resizeMode: 'contain' },
  title: { fontSize: 24, fontWeight: 'bold'},
  price: { fontSize: 18, color: 'green', marginTop: 10 }
});