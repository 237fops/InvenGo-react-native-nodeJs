import { Slot, Stack } from 'expo-router';
import { RealmProvider } from '@realm/react';
import { useEffect } from 'react';
import { io } from 'socket.io-client';
import { AuthProvider, useAuth } from '../src/context/AuthContext';
import  API_URL  from '../src/services/api';
import { ProductSchema, UserSchema } from '../src/models/User'; // Updated to use Realm Object schemas

// Initialize Socket.IO
const socket = io(API_URL, { autoConnect: false });

// Realm schema
const realmConfig = {
  schema: [ProductSchema, UserSchema],
  schemaVersion: 1,
};

function RootLayoutNav() {
  const { user } = useAuth();

  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{ headerShown: false }}
        redirect={!user} // Redirect to login if not logged in
      />
      <Stack.Screen
        name="login"
        options={{ headerShown: false }}
        redirect={!!user} // Redirect to home if logged in
      />
    </Stack>
  );
}

export default function RootLayout() {
  useEffect(() => {
    socket.connect();
    console.log('Socket.IO connected');
    socket.on('notification', (data: { message: string }) => {
      console.log('Received notification:', data.message);
    });
    return () => {
      socket.disconnect();
    };
  }, []);

  return (
    <RealmProvider {...realmConfig}>
      <AuthProvider>
        <RootLayoutNav />
      </AuthProvider>
    </RealmProvider>
  );
}
