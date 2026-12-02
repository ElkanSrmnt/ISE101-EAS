
import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { AnnouncementPanel } from '../../components/AnnouncementPanel';
import { useAnnouncementContext } from '../../context/AnnouncementContext';

export default function AnnouncementsScreen() {
  const { submittedCount } = useAnnouncementContext();

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <View style={styles.heading}>
        <Text style={styles.title}>Announcements</Text>
        <Text style={styles.subtitle}>
          Stay updated with the latest campus announcements.
        </Text>
        <Text
          accessibilityRole="text"
          style={styles.submittedCount}
        >
          Submitted drafts: {submittedCount}
        </Text>
        <Pressable
          accessibilityRole="button"
          style={styles.submitButton}
          onPress={() => router.push('/announcements/submit')}
        >
          <Text style={styles.submitButtonText}>Submit Announcement</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          style={styles.remoteButton}
          onPress={() => router.push('/announcements/remote')}
        >
          <Text style={styles.remoteButtonText}>View Remote Announcements</Text>
        </Pressable>
      </View>

      <AnnouncementPanel />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  heading: {
    marginBottom: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0F172A',
  },
  subtitle: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 6,
  },
  submittedCount: {
    alignSelf: 'flex-start',
    marginTop: 10,
    backgroundColor: '#DBEAFE',
    color: '#1D4ED8',
    fontWeight: '700',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  submitButton: {
    marginTop: 12,
    backgroundColor: '#174A7E',
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
  },
  submitButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  remoteButton: {
    marginTop: 10,
    borderWidth: 1,
    borderColor: '#174A7E',
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
  },
  remoteButtonText: {
    color: '#174A7E',
    fontSize: 16,
    fontWeight: '700',
  },
});
