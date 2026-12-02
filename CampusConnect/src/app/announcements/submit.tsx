import { useEffect, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { ActionButton } from '../../components/ActionButton';
import { useAnnouncementContext } from '../../context/AnnouncementContext';

type FormErrors = {
  title?: string;
  description?: string;
};

export default function SubmitAnnouncementScreen() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [message, setMessage] = useState('');
  const { submittedCount, recordSubmission } = useAnnouncementContext();

  useEffect(() => {
    console.log('Announcement form mounted');

    return () => {
      console.log('Announcement form unmounted');
    };
  }, []);

  function validate() {
    const nextErrors: FormErrors = {};

    if (!title.trim()) {
      nextErrors.title = 'Enter an announcement title.';
    }

    if (!description.trim()) {
      nextErrors.description = 'Enter a description.';
    } else if (description.trim().length < 10) {
      nextErrors.description = 'Use at least 10 characters.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function handleSubmit() {
    if (!validate()) {
      setMessage('Please correct the highlighted fields.');
      return;
    }

    recordSubmission();
    setMessage('Announcement draft submitted successfully.');
  }

  function handleReset() {
    setTitle('');
    setDescription('');
    setErrors({});
    setMessage('');
  }

  function handleTitleChange(value: string) {
    setTitle(value);
    if (errors.title) {
      setErrors((current) => ({ ...current, title: undefined }));
    }
  }

  function handleDescriptionChange(value: string) {
    setDescription(value);
    if (errors.description) {
      setErrors((current) => ({ ...current, description: undefined }));
    }
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.title}>Submit Announcement</Text>
      <Text style={styles.subtitle}>
        Create a draft for your campus announcement.
      </Text>

      <Text accessibilityRole="text" style={styles.count}>
        Successful submissions: {submittedCount}
      </Text>

      <View style={styles.field}>
        <Text style={styles.label}>Announcement title</Text>
        <TextInput
          value={title}
          onChangeText={handleTitleChange}
          placeholder="e.g., Campus clean-up drive"
          accessibilityLabel="Announcement title"
          accessibilityHint="Enter the announcement title"
          style={[styles.input, errors.title && styles.inputError]}
        />
        {errors.title ? (
          <Text accessibilityRole="alert" style={styles.error}>
            {errors.title}
          </Text>
        ) : null}
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>Details</Text>
        <TextInput
          value={description}
          onChangeText={handleDescriptionChange}
          placeholder="Describe the event and who should attend"
          multiline
          textAlignVertical="top"
          accessibilityLabel="Announcement details"
          accessibilityHint="Enter at least 10 characters"
          style={[
            styles.input,
            styles.textArea,
            errors.description && styles.inputError,
          ]}
        />
        {errors.description ? (
          <Text accessibilityRole="alert" style={styles.error}>
            {errors.description}
          </Text>
        ) : null}
      </View>

      <ActionButton label="Submit announcement" onPress={handleSubmit} />

      <View style={styles.resetButton}>
        <Pressable
          accessibilityRole="button"
          onPress={handleReset}
          style={styles.resetPressable}
        >
          <Text style={styles.resetText}>Reset</Text>
        </Pressable>
      </View>

      {message ? (
        <Text accessibilityRole="status" style={styles.message}>
          {message}
        </Text>
      ) : null}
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
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0F172A',
  },
  subtitle: {
    marginTop: 6,
    marginBottom: 12,
    color: '#64748B',
  },
  count: {
    alignSelf: 'flex-start',
    backgroundColor: '#DBEAFE',
    color: '#1D4ED8',
    fontWeight: '700',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
    marginBottom: 16,
  },
  field: {
    marginBottom: 16,
  },
  label: {
    marginBottom: 8,
    fontSize: 15,
    fontWeight: '700',
    color: '#1E293B',
  },
  input: {
    minHeight: 48,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: '#0F172A',
  },
  textArea: {
    height: 120,
  },
  inputError: {
    borderWidth: 2,
    borderColor: '#DC2626',
  },
  error: {
    marginTop: 6,
    color: '#B91C1C',
    fontWeight: '600',
  },
  resetButton: {
    marginTop: 12,
  },
  resetPressable: {
    borderWidth: 1,
    borderColor: '#94A3B8',
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
  },
  resetText: {
    color: '#334155',
    fontSize: 16,
    fontWeight: '700',
  },
  message: {
    marginTop: 16,
    borderRadius: 8,
    backgroundColor: '#E2E8F0',
    padding: 12,
    color: '#1E293B',
    textAlign: 'center',
    fontWeight: '600',
  },
});
