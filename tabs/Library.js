import { StyleSheet, Text, View, FlatList } from "react-native";
import React from "react";
import SearchBar from "../screenComp/SearchBar";
import ListComp from "../screenComp/ListComp";
import LibraryCard from "../screenComp/LibraryCard";

const data = [
  {
    id: '1',
    image: 'https://cdn-icons-png.flaticon.com/512/4151/4151022.png',
    title: 'Body Systems',
    episodes: '12 Episodes',
    date: '3 Jun',
    items: ['❤️ How your heart works', '🌬️ Breathing and the lungs'],
    more: 10,
  },
  {
    id: '2',
    image: 'https://cdn-icons-png.flaticon.com/512/2966/2966486.png',
    title: 'Medical Conditions',
    episodes: '27 Episodes',
    date: '1 Jun',
    items: ['🩸 Managing high blood pressure', '😌 Understanding depression'],
    more: 25,
  },
  {
    id: '3',
    image: 'https://cdn-icons-png.flaticon.com/512/3080/3080426.png',
    title: 'Diagnostics',
    episodes: '12 Episodes',
    date: '29 May',
    items: ['📊 Understanding your ECG', '🧠 What an MRI can tell you'],
    more: 12,
  },
];

const Library = () => {
  return (
    <View style={{ backgroundColor:"#E0E8F7", flex: 1 }}>
      <Text style={{ fontSize: 40, paddingHorizontal: 12, fontWeight: "600" }}>
        Library
      </Text>

      <Text style={{ fontSize: 20, marginVertical: 10, paddingHorizontal: 12 }}>
        Doctor's approved medicines
      </Text>

     
      <SearchBar />
      <ListComp />

    
      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <LibraryCard {...item} />}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 80 }}
      />
    </View>
  );
};

export default Library;

const styles = StyleSheet.create({});
