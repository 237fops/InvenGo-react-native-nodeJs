import { View, Text, FlatList } from 'react-native';
import { useEffect, useState } from 'react';
import { useRouter } from 'expo-router';
import { useAuth } from '../src/context/AuthContext';
import { fetchProducts } from '../src/services/api';
import { Product } from '../src/models/User';

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    // Only fetch products if user exists
    if (user) {
      fetchProducts()
        .then(data => setProducts(data as Product[]))
        .catch(error => console.error('Error fetching products:', error));
    }
  }, [user]);

  // Show loading or redirect to login if no user
  if (!user) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 24, marginBottom: 10 }}>
        Welcome, {user.username} ({user.role})
      </Text>
      <FlatList
        data={products}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <Text>{item.name} - Qty: {item.quantity} (Warehouse {item.warehouse_id})</Text>
        )}
      />
    </View>
  );
}
