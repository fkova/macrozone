import CopyButton from '@/components/CopyButton';
import HomeHeader from '@/components/HomeHeader';
import MacroGrid from '@/components/MacroGrid';
import RecentMeals from '@/components/RecentMeals';
import ReminderToggle from '@/components/ReminderToggle';
import ShareButton from '@/components/ShareButton';
import { useMeals } from '@/store/meals';
import { globalStyles } from '@/styles/global';
import { Platform, ScrollView, Text, View } from 'react-native';

export default function HomeScreen() {
  const meals = useMeals();

  return (
    <ScrollView style={globalStyles.container}>
      <View style={globalStyles.header}>
        <Text style={globalStyles.title}>MacroZone</Text>
        <ShareButton meals={meals} />
      </View>
      <HomeHeader />
      <MacroGrid meals={meals} />
      <CopyButton meals={meals} />
      {Platform.OS !== 'android' && <ReminderToggle />}
      <RecentMeals meals={meals} />
    </ScrollView>
  );
}
