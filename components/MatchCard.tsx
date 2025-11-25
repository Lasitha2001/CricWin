import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface MatchCardProps {
  match: {
    id: string;
    team1: string;
    team2: string;
    team1Logo?: string;
    team2Logo?: string;
    date: string;
    time: string;
    venue: string;
    status: string;
    matchType?: string;
    league?: string;
    statusNote?: string;
  };
  onPress?: () => void;
}

const MatchCard: React.FC<MatchCardProps> = ({ match, onPress }) => {
  const getStatusColor = (status: string) => {
    const statusLower = status.toLowerCase();
    if (statusLower.includes('live') || statusLower.includes('in progress')) {
      return '#ef4444'; // Red for live
    }
    if (statusLower.includes('upcoming') || statusLower.includes('scheduled')) {
      return '#3b82f6'; // Blue for upcoming
    }
    if (statusLower.includes('completed') || statusLower.includes('finished')) {
      return '#10b981'; // Green for completed
    }
    return '#6b7280'; // Gray for others
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  const statusColor = getStatusColor(match.status);
  const isLive = match.status.toLowerCase().includes('live');

  return (
    <TouchableOpacity 
      style={styles.card} 
      onPress={onPress}
      activeOpacity={0.7}
    >
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.leagueContainer}>
          {match.league && (
            <Text style={styles.league} numberOfLines={1}>
              {match.league}
            </Text>
          )}
          {match.matchType && (
            <View style={styles.matchTypeBadge}>
              <Text style={styles.matchTypeText}>{match.matchType}</Text>
            </View>
          )}
        </View>
        <View style={[styles.statusBadge, { backgroundColor: statusColor }]}>
          {isLive && <View style={styles.liveDot} />}
          <Text style={styles.statusText}>{match.status}</Text>
        </View>
      </View>

      {/* Teams */}
      <View style={styles.teamsContainer}>
        {/* Team 1 */}
        <View style={styles.team}>
          {match.team1Logo ? (
            <Image 
              source={{ uri: match.team1Logo }} 
              style={styles.teamLogo}
              resizeMode="contain"
            />
          ) : (
            <View style={styles.teamLogoPlaceholder}>
              <Ionicons name="shield" size={32} color="#3b82f6" />
            </View>
          )}
          <Text style={styles.teamName} numberOfLines={2}>
            {match.team1}
          </Text>
        </View>

        {/* VS */}
        <View style={styles.vsContainer}>
          <Text style={styles.vsText}>VS</Text>
        </View>

        {/* Team 2 */}
        <View style={styles.team}>
          {match.team2Logo ? (
            <Image 
              source={{ uri: match.team2Logo }} 
              style={styles.teamLogo}
              resizeMode="contain"
            />
          ) : (
            <View style={styles.teamLogoPlaceholder}>
              <Ionicons name="shield" size={32} color="#ef4444" />
            </View>
          )}
          <Text style={styles.teamName} numberOfLines={2}>
            {match.team2}
          </Text>
        </View>
      </View>

      {/* Status Note (if any) */}
      {match.statusNote && (
        <View style={styles.statusNoteContainer}>
          <Text style={styles.statusNote}>{match.statusNote}</Text>
        </View>
      )}

      {/* Footer */}
      <View style={styles.footer}>
        <View style={styles.infoRow}>
          <Ionicons name="calendar-outline" size={16} color="#6b7280" />
          <Text style={styles.infoText}>{formatDate(match.date)}</Text>
          <Ionicons name="time-outline" size={16} color="#6b7280" style={styles.iconSpacing} />
          <Text style={styles.infoText}>{match.time}</Text>
        </View>
        <View style={styles.infoRow}>
          <Ionicons name="location-outline" size={16} color="#6b7280" />
          <Text style={styles.venueText} numberOfLines={1}>
            {match.venue}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  leagueContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 8,
  },
  league: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    flex: 1,
  },
  matchTypeBadge: {
    backgroundColor: '#f3f4f6',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  matchTypeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6b7280',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    gap: 6,
  },
  liveDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#ffffff',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#ffffff',
    textTransform: 'uppercase',
  },
  teamsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  team: {
    flex: 1,
    alignItems: 'center',
    gap: 8,
  },
  teamLogo: {
    width: 56,
    height: 56,
    borderRadius: 28,
  },
  teamLogoPlaceholder: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#f3f4f6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  teamName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
    textAlign: 'center',
  },
  vsContainer: {
    paddingHorizontal: 12,
  },
  vsText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#9ca3af',
  },
  statusNoteContainer: {
    backgroundColor: '#fef3c7',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    marginBottom: 12,
  },
  statusNote: {
    fontSize: 13,
    color: '#92400e',
    textAlign: 'center',
    fontWeight: '500',
  },
  footer: {
    gap: 8,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  infoText: {
    fontSize: 13,
    color: '#6b7280',
  },
  venueText: {
    fontSize: 13,
    color: '#6b7280',
    flex: 1,
  },
  iconSpacing: {
    marginLeft: 8,
  },
});

export default MatchCard;
