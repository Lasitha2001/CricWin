import { Image } from 'expo-image';
import { Platform, StyleSheet, TouchableOpacity, Alert } from 'react-native';

import { HelloWave } from '@/components/hello-wave';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Link, useRouter } from 'expo-router';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { logoutUser, getCurrentUser } from '@/store/authSlice';
import { useEffect } from 'react';

export default function HomeScreen() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { username, email, role, userId, token } = useAppSelector((state) => state.auth);

  useEffect(() => {
    // Fetch current user data on mount
    if (token) {
      dispatch(getCurrentUser());
    }
  }, []);

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            await dispatch(logoutUser());
            router.replace('/(auth)/login');
          },
        },
      ]
    );
  };

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        <Image
          source={require('@/assets/images/partial-react-logo.png')}
          style={styles.reactLogo}
        />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Welcome to CricWin!</ThemedText>
        <HelloWave />
      </ThemedView>

      {/* User Info Card */}
      <ThemedView style={styles.userCard}>
        <ThemedText type="subtitle" style={styles.cardTitle}>User Profile</ThemedText>
        <ThemedView style={styles.userInfo}>
          <ThemedView style={styles.infoRow}>
            <ThemedText style={styles.infoLabel}>Username:</ThemedText>
            <ThemedText style={styles.infoValue}>{username || 'N/A'}</ThemedText>
          </ThemedView>
          <ThemedView style={styles.infoRow}>
            <ThemedText style={styles.infoLabel}>Email:</ThemedText>
            <ThemedText style={styles.infoValue}>{email || 'N/A'}</ThemedText>
          </ThemedView>
          <ThemedView style={styles.infoRow}>
            <ThemedText style={styles.infoLabel}>User ID:</ThemedText>
            <ThemedText style={styles.infoValue}>{userId || 'N/A'}</ThemedText>
          </ThemedView>
          <ThemedView style={styles.infoRow}>
            <ThemedText style={styles.infoLabel}>Role:</ThemedText>
            <ThemedText style={styles.infoValue}>{role?.toUpperCase() || 'USER'}</ThemedText>
          </ThemedView>
        </ThemedView>
        
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <ThemedText style={styles.logoutButtonText}>Logout</ThemedText>
        </TouchableOpacity>
      </ThemedView>

      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">Features</ThemedText>
        <ThemedText>
          ✅ Redux Toolkit for state management{'\n'}
          ✅ Secure token storage with SecureStore{'\n'}
          ✅ User data persistence with AsyncStorage{'\n'}
          ✅ Protected routes with authentication{'\n'}
          ✅ Login/Register screens{'\n'}
          ✅ Token refresh functionality
        </ThemedText>
      </ThemedView>

      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">Tech Stack</ThemedText>
        <ThemedText>
          • React Native with Expo{'\n'}
          • Redux Toolkit{'\n'}
          • React Navigation{'\n'}
          • AsyncStorage{'\n'}
          • Expo SecureStore{'\n'}
          • Axios for API calls{'\n'}
          • DummyJSON API for authentication
        </ThemedText>
      </ThemedView>
      
      <ThemedView style={styles.stepContainer}>
        <Link href="/modal">
          <Link.Trigger>
            <ThemedText type="subtitle">Explore Modal</ThemedText>
          </Link.Trigger>
          <Link.Preview />
          <Link.Menu>
            <Link.MenuAction title="Action" icon="cube" onPress={() => alert('Action pressed')} />
            <Link.MenuAction
              title="Share"
              icon="square.and.arrow.up"
              onPress={() => alert('Share pressed')}
            />
            <Link.Menu title="More" icon="ellipsis">
              <Link.MenuAction
                title="Delete"
                icon="trash"
                destructive
                onPress={() => alert('Delete pressed')}
              />
            </Link.Menu>
          </Link.Menu>
        </Link>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
  userCard: {
    padding: 20,
    borderRadius: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  cardTitle: {
    marginBottom: 16,
  },
  userInfo: {
    gap: 12,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  infoLabel: {
    fontWeight: '600',
    fontSize: 14,
  },
  infoValue: {
    fontSize: 14,
    opacity: 0.8,
  },
  logoutButton: {
    marginTop: 20,
    backgroundColor: '#ff3b30',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  logoutButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
});
