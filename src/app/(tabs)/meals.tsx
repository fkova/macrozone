import MealItem from '@/components/MealItem';
import { useMealsStore } from '@/store/meals';
import { colors, globalStyles } from '@/styles/global';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function MealsScreen() {
  const meals = useMealsStore((s) => s.meals);
  const clearAllMeals = useMealsStore((s) => s.clearAllMeals);

  const handleClearAll = () => {
    Alert.alert('Clear All', 'Delete all meals?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => clearAllMeals(),
      },
    ]);
  };

  return (
    <ScrollView style={globalStyles.container}>
      <Text style={globalStyles.title}>All Meals</Text>
      <View style={styles.list}>
        {meals.length === 0 ? (
          <Text style={globalStyles.empty}>No meals logged yet.</Text>
        ) : (
          meals.map((meal) => (
            <MealItem
              key={meal.id}
              id={meal.id}
              name={meal.name}
              calories={meal.calories}
              protein={meal.protein}
              carbs={meal.carbs}
              fat={meal.fat}
            />
          ))
        )}
      </View>

      {meals.length > 0 && (
        <TouchableOpacity
          style={{ alignItems: 'center', marginBottom: 40 }}
          onPress={handleClearAll}
        >
          <Text style={styles.clearButton}>Clear All Meals</Text>
        </TouchableOpacity>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  list: {
    marginTop: 20,
    paddingBottom: 40,
  },
  clearButton: {
    color: colors.alert,
    fontSize: 16,
    fontWeight: '600',
  },
});
