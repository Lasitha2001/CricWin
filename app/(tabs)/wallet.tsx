import { StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function WalletScreen() {
  const colorScheme = useColorScheme();
  const router = useRouter();

  const walletBalance = 1250.50;
  const recentTransactions = [
    { id: 1, type: 'deposit', amount: 500, date: '2025-11-24', description: 'Account Top Up' },
    { id: 2, type: 'bet', amount: -50, date: '2025-11-23', description: 'Match Bet - IND vs AUS' },
    { id: 3, type: 'win', amount: 120, date: '2025-11-22', description: 'Bet Winnings' },
    { id: 4, type: 'withdraw', amount: -200, date: '2025-11-21', description: 'Withdrawal to Bank' },
  ];

  const handleDeposit = () => {
    Alert.alert('Deposit', 'Deposit functionality coming soon!');
  };

  const handleWithdraw = () => {
    Alert.alert('Withdraw', 'Withdraw functionality coming soon!');
  };

  return (
    <ScrollView style={styles.container}>
      <ThemedView style={styles.content}>
        {/* Header */}
        <ThemedView style={styles.header}>
          <ThemedText type="title" style={styles.title}>My Wallet</ThemedText>
          <ThemedText style={styles.subtitle}>Manage your funds</ThemedText>
        </ThemedView>

        {/* Balance Card */}
        <ThemedView style={[styles.balanceCard, { backgroundColor: colorScheme === 'dark' ? '#1e3a5f' : '#007AFF' }]}>
          <ThemedText style={styles.balanceLabel}>Available Balance</ThemedText>
          <ThemedText style={styles.balanceAmount}>${walletBalance.toFixed(2)}</ThemedText>
          
          <ThemedView style={styles.actionButtons}>
            <TouchableOpacity 
              style={[styles.actionButton, styles.depositButton]}
              onPress={handleDeposit}
            >
              <IconSymbol size={20} name="plus.circle.fill" color="#fff" />
              <ThemedText style={styles.actionButtonText}>Deposit</ThemedText>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.actionButton, styles.withdrawButton]}
              onPress={handleWithdraw}
            >
              <IconSymbol size={20} name="minus.circle.fill" color="#fff" />
              <ThemedText style={styles.actionButtonText}>Withdraw</ThemedText>
            </TouchableOpacity>
          </ThemedView>
        </ThemedView>

        {/* Quick Stats */}
        <ThemedView style={styles.statsContainer}>
          <ThemedView style={styles.statCard}>
            <IconSymbol size={24} name="arrow.up.circle.fill" color="#28a745" />
            <ThemedText style={styles.statLabel}>Total Deposits</ThemedText>
            <ThemedText style={styles.statValue}>$2,500</ThemedText>
          </ThemedView>
          
          <ThemedView style={styles.statCard}>
            <IconSymbol size={24} name="arrow.down.circle.fill" color="#dc3545" />
            <ThemedText style={styles.statLabel}>Total Withdrawals</ThemedText>
            <ThemedText style={styles.statValue}>$1,200</ThemedText>
          </ThemedView>
        </ThemedView>

        {/* Recent Transactions */}
        <ThemedView style={styles.transactionsSection}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>Recent Transactions</ThemedText>
          
          {recentTransactions.map((transaction) => (
            <ThemedView key={transaction.id} style={styles.transactionCard}>
              <ThemedView style={styles.transactionLeft}>
                <IconSymbol 
                  size={24} 
                  name={
                    transaction.type === 'deposit' ? 'arrow.down.circle.fill' :
                    transaction.type === 'withdraw' ? 'arrow.up.circle.fill' :
                    transaction.type === 'win' ? 'trophy.fill' :
                    'creditcard.fill'
                  }
                  color={
                    transaction.type === 'deposit' ? '#28a745' :
                    transaction.type === 'withdraw' ? '#dc3545' :
                    transaction.type === 'win' ? '#ffc107' :
                    '#007AFF'
                  }
                />
                <ThemedView style={styles.transactionDetails}>
                  <ThemedText style={styles.transactionDescription}>
                    {transaction.description}
                  </ThemedText>
                  <ThemedText style={styles.transactionDate}>{transaction.date}</ThemedText>
                </ThemedView>
              </ThemedView>
              
              <ThemedText 
                style={[
                  styles.transactionAmount,
                  { color: transaction.amount > 0 ? '#28a745' : '#dc3545' }
                ]}
              >
                {transaction.amount > 0 ? '+' : ''}${Math.abs(transaction.amount).toFixed(2)}
              </ThemedText>
            </ThemedView>
          ))}
        </ThemedView>

        {/* Info Section */}
        <ThemedView style={styles.infoSection}>
          <ThemedText style={styles.infoText}>
            💡 Tip: Keep your wallet funded for instant bet placement
          </ThemedText>
        </ThemedView>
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
    padding: 20,
  },
  header: {
    marginBottom: 20,
    marginTop: 10,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    opacity: 0.7,
  },
  balanceCard: {
    padding: 24,
    borderRadius: 16,
    marginBottom: 20,
  },
  balanceLabel: {
    fontSize: 14,
    color: '#fff',
    opacity: 0.9,
    marginBottom: 8,
  },
  balanceAmount: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 20,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    borderRadius: 8,
    gap: 8,
  },
  depositButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  withdrawButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  actionButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
  statsContainer: {
    flexDirection: 'row',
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
  statLabel: {
    fontSize: 12,
    opacity: 0.7,
    marginTop: 8,
    textAlign: 'center',
  },
  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 4,
  },
  transactionsSection: {
    marginBottom: 20,
  },
  sectionTitle: {
    marginBottom: 16,
  },
  transactionCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#ddd',
    marginBottom: 12,
  },
  transactionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  transactionDetails: {
    flex: 1,
  },
  transactionDescription: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
  },
  transactionDate: {
    fontSize: 12,
    opacity: 0.6,
  },
  transactionAmount: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  infoSection: {
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#fff3cd',
    marginBottom: 20,
  },
  infoText: {
    fontSize: 14,
    color: '#856404',
  },
});
