import { StyleSheet, Text, View, Button } from "react-native";
import React from "react";

const Profile = (props) => {
  return (
    <View>
      <Text>Profile</Text>
      <Button
        title="Go To Home"
        onPress={() => props.navigation.navigate("Home")}
      ></Button>
    </View>
  );
};

export default Profile;

const styles = StyleSheet.create({});
