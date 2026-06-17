import { colors, globalStyles } from '@/styles/global';
import type { Control, FieldErrors } from 'react-hook-form';
import { Controller } from 'react-hook-form';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

type FormValues = {
  name: string;
  calories: string;
  protein: string;
  carbs: string;
  fat: string;
};

type Props = {
  control: Control<FormValues>;
  errors: FieldErrors<FormValues>;
  onSubmit: () => void;
};

export function AddMealForm({ control, errors, onSubmit }: Props) {
  return (
    <View style={globalStyles.container}>
      <Text style={globalStyles.title}>Add Meal</Text>

      <Controller
        control={control}
        name='name'
        rules={{ required: 'Meal name is required' }}
        render={({ field: { onChange, value } }) => (
          <TextInput
            style={[styles.input, errors.name && styles.inputError]}
            placeholder='Meal name'
            placeholderTextColor={colors.textSecondary}
            value={value}
            onChangeText={onChange}
          />
        )}
      />
      {errors.name && <Text style={styles.errorText}>{errors.name.message}</Text>}

      <Controller
        control={control}
        name='calories'
        rules={{ required: 'Calories are required' }}
        render={({ field: { onChange, value } }) => (
          <TextInput
            style={[styles.input, errors.calories && styles.inputError]}
            placeholder='Calories'
            placeholderTextColor={colors.textSecondary}
            keyboardType='numeric'
            value={value}
            onChangeText={onChange}
          />
        )}
      />
      {errors.calories && <Text style={styles.errorText}>{errors.calories.message}</Text>}

      <View style={styles.row}>
        <Controller
          control={control}
          name='protein'
          render={({ field: { onChange, value } }) => (
            <TextInput
              style={[styles.input, styles.rowInput]}
              placeholder='Protein (g)'
              placeholderTextColor={colors.textSecondary}
              keyboardType='numeric'
              value={value}
              onChangeText={onChange}
            />
          )}
        />
        <Controller
          control={control}
          name='carbs'
          render={({ field: { onChange, value } }) => (
            <TextInput
              style={[styles.input, styles.rowInput]}
              placeholder='Carbs (g)'
              placeholderTextColor={colors.textSecondary}
              keyboardType='numeric'
              value={value}
              onChangeText={onChange}
            />
          )}
        />
        <Controller
          control={control}
          name='fat'
          render={({ field: { onChange, value } }) => (
            <TextInput
              style={[styles.input, styles.rowInput]}
              placeholder='Fat (g)'
              placeholderTextColor={colors.textSecondary}
              keyboardType='numeric'
              value={value}
              onChangeText={onChange}
            />
          )}
        />
      </View>

      <TouchableOpacity style={styles.button} onPress={onSubmit}>
        <Text style={styles.buttonText}>Add Meal</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    backgroundColor: colors.surface,
    color: colors.text,
    padding: 16,
    borderRadius: 10,
    fontSize: 16,
    marginTop: 16,
  },
  row: {
    flexDirection: 'row',
    gap: 10,
  },
  rowInput: {
    flex: 1,
  },
  inputError: {
    borderWidth: 1,
    borderColor: 'red',
  },
  errorText: {
    color: 'red',
    fontSize: 12,
    marginTop: 4,
    marginLeft: 4,
  },
  button: {
    backgroundColor: colors.primary,
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 24,
  },
  buttonText: {
    color: colors.background,
    fontSize: 16,
    fontWeight: 'bold',
  },
});