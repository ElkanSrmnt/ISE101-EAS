
import { Stack } from 'expo-router';

export default function AnnouncementsLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{ title: 'Announcements' }}
      />
      <Stack.Screen
        name="[id]"
        options={{ title: 'Announcement Details' }}
      />
      <Stack.Screen
        name="submit"
        options={{ title: 'Submit Announcement' }}
      />
      <Stack.Screen
        name="remote"
        options={{ title: 'Remote Announcements' }}
      />
    </Stack>
  );
}
