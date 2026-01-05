import * as Notifications from 'expo-notifications';
import { Drawer } from 'expo-router/drawer';
import { useEffect } from 'react';
import { Platform } from 'react-native';
import { DatabaseProvider } from '../providers/DatabaseProvider';

export default function RootLayout() {
  useEffect(() => {
    // REQUEST NOTIFICATION PERMISSION (critical for Android)
    async function setupNotifications() {
      const { status } = await Notifications.requestPermissionsAsync();
      if (status !== 'granted') {
        alert('Notification permission not granted!');
      }

      // CREATE ANDROID CHANNEL (required for notifications to show)
      if (Platform.OS === 'android') {
        await Notifications.setNotificationChannelAsync('default', {
          name: 'default',
          importance: Notifications.AndroidImportance.MAX,
          vibrationPattern: [0, 250, 250, 250],
          lightColor: '#FF231F7C',
        });
      }
    }

    setupNotifications();
  }, []);

  return (
    <DatabaseProvider>
      <Drawer screenOptions={{ headerTitle: 'Smart Task Manager', headerStyle: { backgroundColor: '#007AFF' }, headerTintColor: '#fff' }}>
        <Drawer.Screen name="(tabs)" options={{ headerShown: false, title: 'Home' }} />
        <Drawer.Screen name="settings" options={{ title: 'Settings' }} />
      </Drawer>
    </DatabaseProvider>
  );
}