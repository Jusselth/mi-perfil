import React from 'react';
import { StyleSheet, Text, View, Image, StatusBar } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      
      <StatusBar barStyle="dark-content" />

      
      <View 
        style={styles.card}
        accessible={true}
        accessibilityLabel="Tarjeta de perfil del estudiante"
      >
        
        <Image
          source={require('./assets/avatar.jpeg')} 
          style={styles.avatar}
          accessibilityLabel="Foto de perfil"
        />

      
        <Text style={styles.nameText}>
          Jusselth Chica
        </Text>

        
        <Text style={styles.roleText}>
          Estudiante de Ingeniería Informática
        </Text>

        
        <View 
          style={styles.skillsContainer}
          
        >
          
          <Text style={styles.skillText}>JavaScript & React</Text>
          
          
          <Text style={styles.skillText}>HTML5 & CSS3</Text>
          
          
          <Text style={styles.skillText}>Control de versiones con Git</Text>
        </View>

      </View>
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0F2F5', 
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    
    width: '88%',
    maxWidth: 360,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
   
  },
  avatar: {
    width: 110,
    height: 110,
    borderRadius: 55, 
    marginBottom: 16,
    borderWidth: 3,
    borderColor: '#001429', 
  },
  nameText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1C1E21',
    marginBottom: 4,
    textAlign: 'center',
  },
  roleText: {
    fontSize: 16,
    color: '#65676B',
    marginBottom: 20,
    fontWeight: '500',
  },
  skillsContainer: {
    width: '100%',
    backgroundColor: '#F7F8FA',
    borderRadius: 12,
    padding: 16,
    gap: 10, 
  },
  skillText: {
    fontSize: 15,
    color: '#050505',
    fontWeight: '500',
  },
});