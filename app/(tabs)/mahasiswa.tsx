import { FontAwesome5 } from '@expo/vector-icons';
import React from 'react';
import { SectionList, StatusBar, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

const DATA = [
  {
    title: 'Kelas A',
    data: ['Amel', 'Arin', 'Shafa'],
  },
  {
    title: 'Kelas B',
    data: ['Novita', 'Shafa', 'Rifda'],
  },
  {
    title: 'Asisten',
    data: ['Syaiful', 'Rini', 'Hayu', 'Veronica'],
  },
];

const App = () => (
  <SafeAreaProvider>
    <SafeAreaView style={styles.container} edges={['top']}>
      <SectionList
        sections={DATA}
        keyExtractor={(item, index) => item + index}
        renderItem={({item}) => (
          <View style={styles.item}>
            <Text style={styles.title}> 
                <FontAwesome5 name="user-circle" size={25}/>
                {'  '} {item}
            </Text>
          </View>
        )}
        renderSectionHeader={({section: {title}}) => (
          <Text style={styles.header}>{title}</Text>
        )}
      />
    </SafeAreaView>
  </SafeAreaProvider>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: StatusBar.currentHeight,
    marginHorizontal: 16,
    marginVertical: 16,
  },
  item: {
    backgroundColor: '#f6e6c3ff',
    padding: 8,
    marginVertical: 5,
    borderRadius: 8,
  },
  header: {
    fontSize: 25,
    marginTop: 20,
    fontWeight: 'bold',
  },
  title: {
    fontSize: 24,
  },
});

export default App;