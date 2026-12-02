import { Pressable, StyleSheet, Text, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { CAMPUS_ANNOUNCEMENTS } from '../../constants/announcements';

export default function AnnouncementDetailsScreen() {
  const { id } = useLocalSearchParams<{ id?: string | string[] }>();
  const announcementId = typeof id === 'string' ? id : undefined;
  const announcement = CAMPUS_ANNOUNCEMENTS.find((item) => item.id === announcementId);

  if (!announcement) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorTitle}>Announcement Not Found</Text>
        <Text style={styles.errorText}>
          This announcement may have been removed, or its link is incomplete.
        </Text>
        <Pressable
          accessibilityRole="button"
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Text style={styles.backButtonText}>Back to Previous Screen</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.categoryText}>Category: {announcement.category}</Text>
      <Text style={styles.senderText}>{announcement.sender}</Text>
      <Text style={styles.titleText}>{announcement.title}</Text>
      <Text style={styles.messageText}>{announcement.message}</Text>
      <Pressable
        accessibilityRole="button"
        style={styles.backButton}
        onPress={() => router.back()}
      >
        <Text style={styles.backButtonText}>Back to Previous Screen</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#F8FAFC',
  },
  senderText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1E40AF',
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  categoryText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#174A7E',
    marginBottom: 8,
  },
  titleText: {
    fontSize: 22,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 12,
  },
  messageText: {
    fontSize: 15,
    color: '#475569',
    lineHeight: 22,
  },
  errorTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#DC2626',
    marginBottom: 8,
  },
  errorText: {
    fontSize: 15,
    color: '#64748B',
    marginBottom: 16,
  },
  backButton: {
    backgroundColor: '#174A7E',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 20,
  },
  backButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
});