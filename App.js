import { StyleSheet, Text, View, Image } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.mainTitle}>
        Mi Álbum Favorito
      </Text>

      <Image
        style={styles.albumCover}
        source={require('./assets/images/Gareth.jpg')}
      />

      <Text style={styles.albumNameTitle}>
        Gareth Emery - Drive
      </Text>

      <View style={styles.descriptionContainer}>
        <Text style={styles.descriptionText}>
          Es mi album favorito porque me transmite tranquilidad y relajacion.
        </Text>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
    alignItems: 'center',     
    justifyContent: 'center', 
    padding: 20,              
  },
  mainTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 30,
  },
  albumCover: {
    width: 300,  
    height: 300, 
    resizeMode: 'contain',
    marginBottom: 20,
  },
  albumNameTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fceabb', 
    marginBottom: 15,
    textAlign: 'center',
  },
  descriptionContainer: {
    padding: 15,
    borderRadius: 10,
  },
  descriptionText: {
    color: 'white',
    fontSize: 16,
    textAlign: 'center', 
    lineHeight: 22,
  },
});