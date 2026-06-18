import ReminderToggle from '@/components/ReminderToggle';
import { useGoals, useProfileActions } from '@/store/profile';
import { colors } from '@/styles/global';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

export default function ProfileScreen() {
  const goals = useGoals();
  const { setGoal } = useProfileActions();

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps='handled'
      >
        <Text style={styles.title}>Profile</Text>
        <Text style={styles.subtitle}>Daily Goals</Text>

        <View style={styles.row}>
          <Text style={styles.label}>Calories</Text>
          <View style={styles.inputRow}>
            <TextInput
              style={styles.input}
              keyboardType='numeric'
              value={goals.calories}
              onChangeText={(v) => setGoal('calories', v.replace(/[^0-9]/g, ''))}
              placeholderTextColor={colors.textSecondary}
            />
            <Text style={styles.unit}>kcal</Text>
          </View>
        </View>
        {Platform.OS !== 'android' && <ReminderToggle />}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.textSecondary,
    marginBottom: 24,
  },
  row: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 8,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 10,
    paddingHorizontal: 14,
  },
  input: {
    flex: 1,
    height: 48,
    color: colors.text,
    fontSize: 16,
  },
  unit: {
    color: colors.textSecondary,
    fontSize: 14,
    marginLeft: 6,
  },
});

