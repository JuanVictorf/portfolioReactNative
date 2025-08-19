import React from 'react';
import { View, Text, Button, Linking, StyleSheet, Image} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

type RootStackParamList = {
  Links: undefined;
  Skills: undefined;
};

type Props = NativeStackScreenProps<RootStackParamList, 'Links'>;

export default function LinksScreen({ navigation }: Props) {
  return (
  
    <View style={styles.container}>
      <Image
        source={require('../../assets/fotoperfil.png')}
        style={styles.profileImage}
      />
      <Text style={styles.title}>Juan Victor</Text>
      
      <Button title="LinkedIn" onPress={() => Linking.openURL('https://www.linkedin.com/in/juan-victor-00528a1ba/')} />
      <Button title="GitHub" onPress={() => Linking.openURL('https://github.com/JuanVictorf')} />
      <Button title="Email" onPress={() => Linking.openURL('mailto:estudantejuan0@gmail.com')} />

      <View style={{ marginTop: 20 }}>
        <Button title="Ver Minhas Habilidades" onPress={() => navigation.navigate('Skills')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f0f0f0'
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
    fontSize: 28, // maior destaque
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#222', // cor mais escura
    textAlign: 'center',
  }
});
