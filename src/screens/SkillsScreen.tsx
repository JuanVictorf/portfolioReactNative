import React from 'react';
import { View, Button, Text, Linking, StyleSheet, Image } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'Skills'>;

export default function SkillsScreen({navigation}: Props) {
  const skills: string[] = [
    "Java",
    "Spring Boot",
    "Python",
    "React Native",
    "SQL",
    "Git/GitHub"
  ];

  return (
    <View style={styles.container}>
      <Image
              source={require('../../assets/fotoperfil.png')}
              style={styles.profileImage}
            />
      <Text style={styles.title}>Minhas Habilidades</Text>
      {skills.map((skill, index) => (
        <Text key={index} style={styles.skill}>• {skill}</Text>
      ))}
      <View style={{ marginTop: 30 }}>
        <Button title="Voltar para o início" onPress={() => navigation.navigate('Links')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center', 
    backgroundColor: '#fff'
  },
   profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 24,
    borderWidth: 2,
    borderColor: '#fff',
    backgroundColor: '#ccc',
  },
  title: {
    fontSize: 24, 
    fontWeight: 'bold', 
    marginBottom: 20
  },
  skill: {
    fontSize: 18, 
    marginVertical: 5
  }
});
