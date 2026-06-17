import { AddMealForm } from '@/components/form/AddMealForm';
import { useMealsActions } from '@/store/meals';
import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import { SubmitHandler, useForm } from 'react-hook-form';
import { Alert } from 'react-native';

type FormValues = {
  name: string;
  calories: string;
  protein: string;
  carbs: string;
  fat: string;
};

export default function AddMealScreen() {
  const { addMeal } = useMealsActions();
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: { name: '', calories: '', protein: '', carbs: '', fat: '' },
  });

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    addMeal({
      name: data.name,
      calories: Number(data.calories),
      protein: Number(data.protein) || 0,
      carbs: Number(data.carbs) || 0,
      fat: Number(data.fat) || 0,
    });

    reset();
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    Alert.alert('Success', 'Meal added successfully!');
    router.push('/');
  };

  return (
    <AddMealForm
      control={control}
      errors={errors}
      onSubmit={handleSubmit(onSubmit)}
    />
  );
}
