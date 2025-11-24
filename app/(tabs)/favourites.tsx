import { StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useState } from 'react';

export default function FavouritesScreen() {
  const colorScheme = useColorScheme();
  const router = useRouter();

  const [favouriteMatches] = useState([
    {
      id: 1,
      team1: 'India',
      team2: 'Australia',
      date: '2025-11-26',
      time: '14:00',
      venue: 'Melbourne Cricket Ground',
      odds: { team1: 1.85, team2: 2.10 },
    },
    {
      id: 2,
      team1: 'England',
      team2: 'Pakistan',
      date: '2025-11-27',
      time: '18:30',
      venue: 'Lords Cricket Ground',
      odds: { team1: 1.95, team2: 1.90 },
    },
    {
      id: 3,
      team1: 'South Africa',
      team2: 'New Zealand',
      date: '2025-11-28',
      time: '10:00',
      venue: 'Cape Town Stadium',
      odds: { team1: 2.20, team2: 1.75 },
    },
  ]);

  const [favouriteTeams] = useState([
    { id: 1, name: 'India', ranking: 1, wins: 45, losses: 12 },
    { id: 2, name: 'Australia', ranking: 2, wins: 42, losses: 15 },
    { id: 3, name: 'England', ranking: 3, wins: 38, losses: 18 },
  ]);

  const handleMatchPress = (matchId: number) => {
    Alert.alert('Match Details', `View match ${matchId} details`);
  };

  const handleRemoveFavourite = (id: number, type: string) => {
    Alert.alert(
      'Remove Favourite',
      `Remove this ${type} from favourites?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Remove', style: 'destructive', onPress: () => {} },
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      <ThemedView style={styles.content}>
        {/* Header */}
        <ThemedView style={styles.header}>
          <ThemedText type="title" style={styles.title}>Favourites</ThemedText>
          <ThemedText style={styles.subtitle}>Your saved matches and teams</ThemedText>
        </ThemedView>

        {/* Favourite Matches */}
        <ThemedView style={styles.section}>
          <ThemedView style={styles.sectionHeader}>
            <IconSymbol size={24} name="star.fill" color="#ffc107" />
            <ThemedText type="subtitle" style={styles.sectionTitle}>Favourite Matches</ThemedText>
          </ThemedView>

          {favouriteMatches.length > 0 ? (
            favouriteMatches.map((match) => (
              <TouchableOpacity 
                key={match.id} 
                style={styles.matchCard}
                onPress={() => handleMatchPress(match.id)}
              >
                <ThemedView style={styles.matchHeader}>
                  <ThemedView style={styles.matchTeams}>
                    <ThemedText style={styles.teamName}>{match.team1}</ThemedText>
                    <ThemedText style={styles.vs}>vs</ThemedText>
                    <ThemedText style={styles.teamName}>{match.team2}</ThemedText>
                  </ThemedView>
                  <TouchableOpacity 
                    onPress={() => handleRemoveFavourite(match.id, 'match')}
                    style={styles.favouriteButton}
                  >
                    <IconSymbol size={24} name="heart.fill" color="#ff3b30" />
                  </TouchableOpacity>
                </ThemedView>

                <ThemedView style={styles.matchDetails}>
                  <ThemedView style={styles.detailRow}>
                    <IconSymbol size={16} name="calendar" color="#666" />
                    <ThemedText style={styles.detailText}>
                      {match.date} at {match.time}
                    </ThemedText>
                  </ThemedView>
                  <ThemedView style={styles.detailRow}>
                    <IconSymbol size={16} name="location.fill" color="#666" />
                    <ThemedText style={styles.detailText}>{match.venue}</ThemedText>
                  </ThemedView>
                </ThemedView>

                <ThemedView style={styles.oddsContainer}>
                  <ThemedView style={styles.oddsBox}>
                    <ThemedText style={styles.oddsLabel}>{match.team1}</ThemedText>
                    <ThemedText style={styles.oddsValue}>{match.odds.team1}</ThemedText>
                  </ThemedView>
                  <ThemedView style={styles.oddsBox}>
                    <ThemedText style={styles.oddsLabel}>{match.team2}</ThemedText>
                    <ThemedText style={styles.oddsValue}>{match.odds.team2}</ThemedText>
                  </ThemedView>
                </ThemedView>
              </TouchableOpacity>
            ))
          ) : (
            <ThemedView style={styles.emptyState}>
              <IconSymbol size={48} name="star" color="#ccc" />
              <ThemedText style={styles.emptyText}>No favourite matches yet</ThemedText>
            </ThemedView>
          )}
        </ThemedView>

        {/* Favourite Teams */}
        <ThemedView style={styles.section}>
          <ThemedView style={styles.sectionHeader}>
            <IconSymbol size={24} name="trophy.fill" color="#ffc107" />
            <ThemedText type="subtitle" style={styles.sectionTitle}>Favourite Teams</ThemedText>
          </ThemedView>

          {favouriteTeams.length > 0 ? (
            favouriteTeams.map((team) => (
              <ThemedView key={team.id} style={styles.teamCard}>
                <ThemedView style={styles.teamLeft}>
                  <ThemedView style={styles.rankBadge}>
                    <ThemedText style={styles.rankText}>#{team.ranking}</ThemedText>
                  </ThemedView>
                  <ThemedView style={styles.teamInfo}>
                    <ThemedText style={styles.teamCardName}>{team.name}</ThemedText>
                    <ThemedText style={styles.teamStats}>
                      W: {team.wins} | L: {team.losses}
                    </ThemedText>
                  </ThemedView>
                </ThemedView>
                <TouchableOpacity 
                  onPress={() => handleRemoveFavourite(team.id, 'team')}
                  style={styles.favouriteButton}
                >
                  <IconSymbol size={24} name="heart.fill" color="#ff3b30" />
                </TouchableOpacity>
              </ThemedView>
            ))
          ) : (
            <ThemedView style={styles.emptyState}>
              <IconSymbol size={48} name="trophy" color="#ccc" />
              <ThemedText style={styles.emptyText}>No favourite teams yet</ThemedText>
            </ThemedView>
          )}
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
  section: {
    marginBottom: 32,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
  },
  matchCard: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#ddd',
    marginBottom: 12,
  },
  matchHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  matchTeams: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  teamName: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  vs: {
    fontSize: 12,
    opacity: 0.6,
  },
  favouriteButton: {
    padding: 4,
  },
  matchDetails: {
    gap: 8,
    marginBottom: 12,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  detailText: {
    fontSize: 14,
    opacity: 0.7,
  },
  oddsContainer: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
  oddsBox: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#f0f0f0',
    alignItems: 'center',
  },
  oddsLabel: {
    fontSize: 12,
    opacity: 0.7,
    marginBottom: 4,
  },
  oddsValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  teamCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#ddd',
    marginBottom: 12,
  },
  teamLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  rankBadge: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  rankText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  teamInfo: {
    flex: 1,
  },
  teamCardName: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  teamStats: {
    fontSize: 12,
    opacity: 0.6,
  },
  emptyState: {
    padding: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    marginTop: 12,
    opacity: 0.6,
    fontSize: 16,
  },
});
