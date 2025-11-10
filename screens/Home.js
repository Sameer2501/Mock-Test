import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import BottomTab from '../navigation/BottomTab';

const Home = () => {
  const navigation = useNavigation();

  return (
    <View style={{ flex: 1 }}>
 
      <View style={styles.header}>
        <Text style={styles.title}>🩺 HealthCast</Text>
        <Pressable onPress={() => navigation.navigate('Profile')}>
          <Ionicons name="person-circle-outline" size={35} color="black" />
        </Pressable>
      </View>
      <BottomTab />
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingTop: 40,
    paddingBottom: 10,
    backgroundColor:"#E0E8F7",
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
  },
});
