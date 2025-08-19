import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator, NativeStackScreenProps } from '@react-navigation/native-stack';
import LinksScreen from './src/screens/LinksScreen';
import SkillsScreen from './src/screens/SkillsScreen';
import { RootStackParamList } from './src/types/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'Skills'>;

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <>
        <StatusBar style="auto" />
        <NavigationContainer>
          <Stack.Navigator initialRouteName="Links">
            <Stack.Screen name="Links" component={LinksScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Skills" component={SkillsScreen} options={{ headerShown: false }} />
          </Stack.Navigator>
        </NavigationContainer>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
