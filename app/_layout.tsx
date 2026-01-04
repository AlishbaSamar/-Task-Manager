import { Drawer } from 'expo-router/drawer';
import { DatabaseProvider } from '../providers/DatabaseProvider';

export default function RootLayout() {
  return (
    <DatabaseProvider>
      <Drawer screenOptions={{ headerShown: true, headerTitle: 'Smart Task Manager' }}>
        <Drawer.Screen name="(tabs)" options={{ headerShown: false, title: 'Active' }} />
        <Drawer.Screen name="settings" options={{ title: 'Settings' }} />
      </Drawer>
    </DatabaseProvider>
  );
}