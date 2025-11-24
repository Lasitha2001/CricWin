import { StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { logoutUser } from '@/store/authSlice';

export default function ProfileScreen() {
  const colorScheme = useColorScheme();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { username, email, role, userId } = useAppSelector((state) => state.auth);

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

  const profileStats = [
    { label: 'Total Bets', value: '45', icon: 'chart.bar.fill' },
    { label: 'Win Rate', value: '67%', icon: 'trophy.fill' },
    { label: 'Total Won', value: '$2,450', icon: 'dollarsign.circle.fill' },
  ];

  const menuItems = [
    { id: 1, title: 'Edit Profile', icon: 'person.crop.circle', onPress: () => Alert.alert('Edit Profile', 'Coming soon!') },
    { id: 2, title: 'Betting History', icon: 'clock.fill', onPress: () => Alert.alert('History', 'Coming soon!') },
    { id: 3, title: 'Payment Methods', icon: 'creditcard.fill', onPress: () => Alert.alert('Payment', 'Coming soon!') },
    { id: 4, title: 'Notifications', icon: 'bell.fill', onPress: () => Alert.alert('Notifications', 'Coming soon!') },
    { id: 5, title: 'Security', icon: 'lock.fill', onPress: () => Alert.alert('Security', 'Coming soon!') },
    { id: 6, title: 'Help & Support', icon: 'questionmark.circle.fill', onPress: () => Alert.alert('Support', 'Coming soon!') },
    { id: 7, title: 'Settings', icon: 'gearshape.fill', onPress: () => Alert.alert('Settings', 'Coming soon!') },
  ];

  return (
    <ScrollView style={styles.container}>
      <ThemedView style={styles.content}>
        {/* Profile Header */}
        <ThemedView style={[styles.profileHeader, { backgroundColor: colorScheme === 'dark' ? '#1e3a5f' : '#007AFF' }]}>
          <ThemedView style={styles.avatarContainer}>
            <ThemedView style={styles.avatar}>
              <IconSymbol size={48} name="person.fill" color="#fff" />
            </ThemedView>
            {role === 'admin' && (
              <ThemedView style={styles.adminBadge}>
                <ThemedText style={styles.adminBadgeText}>ADMIN</ThemedText>
              </ThemedView>
            )}
          </ThemedView>
          
          <ThemedText style={styles.username}>{username || 'User'}</ThemedText>
          <ThemedText style={styles.email}>{email || 'user@example.com'}</ThemedText>
          <ThemedText style={styles.userId}>ID: {userId || 'N/A'}</ThemedText>
        </ThemedView>

        {/* Stats Cards */}
        <ThemedView style={styles.statsContainer}>
          {profileStats.map((stat, index) => (
            <ThemedView key={index} style={styles.statCard}>
              <IconSymbol size={24} name={stat.icon as any} color="#007AFF" />
              <ThemedText style={styles.statValue}>{stat.value}</ThemedText>
              <ThemedText style={styles.statLabel}>{stat.label}</ThemedText>
            </ThemedView>
          ))}
        </ThemedView>

        {/* Account Info */}
        <ThemedView style={styles.section}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>Account Information</ThemedText>
          
          <ThemedView style={styles.infoCard}>
            <ThemedView style={styles.infoRow}>
              <ThemedText style={styles.infoLabel}>Username</ThemedText>
              <ThemedText style={styles.infoValue}>{username || 'N/A'}</ThemedText>
            </ThemedView>
            <ThemedView style={styles.divider} />
            
            <ThemedView style={styles.infoRow}>
              <ThemedText style={styles.infoLabel}>Email</ThemedText>
              <ThemedText style={styles.infoValue}>{email || 'N/A'}</ThemedText>
            </ThemedView>
            <ThemedView style={styles.divider} />
            
            <ThemedView style={styles.infoRow}>
              <ThemedText style={styles.infoLabel}>User ID</ThemedText>
              <ThemedText style={styles.infoValue}>{userId || 'N/A'}</ThemedText>
            </ThemedView>
            <ThemedView style={styles.divider} />
            
            <ThemedView style={styles.infoRow}>
              <ThemedText style={styles.infoLabel}>Account Type</ThemedText>
              <ThemedText style={[styles.infoValue, styles.roleText]}>
                {role?.toUpperCase() || 'USER'}
              </ThemedText>
            </ThemedView>
          </ThemedView>
        </ThemedView>

        {/* Menu Items */}
        <ThemedView style={styles.section}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>Menu</ThemedText>
          
          <ThemedView style={styles.menuContainer}>
            {menuItems.map((item, index) => (
              <TouchableOpacity
                key={item.id}
                style={[
                  styles.menuItem,
                  index === menuItems.length - 1 && styles.menuItemLast
                ]}
                onPress={item.onPress}
              >
                <ThemedView style={styles.menuItemLeft}>
                  <IconSymbol size={24} name={item.icon as any} color="#007AFF" />
                  <ThemedText style={styles.menuItemText}>{item.title}</ThemedText>
                </ThemedView>
                <IconSymbol size={20} name="chevron.right" color="#ccc" />
              </TouchableOpacity>
            ))}
          </ThemedView>
        </ThemedView>

        {/* Logout Button */}
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <IconSymbol size={24} name="arrow.right.square.fill" color="#fff" />
          <ThemedText style={styles.logoutButtonText}>Logout</ThemedText>
        </TouchableOpacity>

        {/* App Version */}
        <ThemedText style={styles.versionText}>Version 1.0.0</ThemedText>
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingBottom: 40,
  },
  profileHeader: {
    padding: 32,
    alignItems: 'center',
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    marginBottom: 20,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 16,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#fff',
  },
  adminBadge: {
    position: 'absolute',
    bottom: 0,
    right: -10,
    backgroundColor: '#ffc107',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
  },
  adminBadgeText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#000',
  },
  username: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  email: {
    fontSize: 14,
    color: '#fff',
    opacity: 0.9,
    marginBottom: 4,
  },
  userId: {
    fontSize: 12,
    color: '#fff',
    opacity: 0.7,
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 12,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#ddd',
    alignItems: 'center',
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 8,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    opacity: 0.6,
    textAlign: 'center',
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionTitle: {
    marginBottom: 12,
    fontSize: 18,
  },
  infoCard: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 16,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  infoLabel: {
    fontSize: 14,
    opacity: 0.7,
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '600',
  },
  roleText: {
    color: '#007AFF',
  },
  divider: {
    height: 1,
    backgroundColor: '#e0e0e0',
  },
  menuContainer: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#ddd',
    overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  menuItemLast: {
    borderBottomWidth: 0,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  menuItemText: {
    fontSize: 16,
  },
  logoutButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    marginHorizontal: 20,
    backgroundColor: '#ff3b30',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  logoutButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  versionText: {
    textAlign: 'center',
    opacity: 0.5,
    fontSize: 12,
  },
});
