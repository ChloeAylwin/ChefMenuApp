import React, { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet, ImageBackground } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Animatable from "react-native-animatable";

export default function HomeScreen({ navigation }) {
  const [menu, setMenu] = useState([]);

  useEffect(() => {
    const loadMenu = async () => {
      const storedMenu = await AsyncStorage.getItem("menu");
      if (storedMenu) setMenu(JSON.parse(storedMenu));
    };
    const unsubscribe = navigation.addListener("focus", loadMenu);
    return unsubscribe;
  }, [navigation]);

  return (
    <ImageBackground source={require("../assets/chef.png")} style={styles.background} resizeMode="cover">
      <View style={styles.overlay}>
        <Animatable.Text animation="fadeInDown" style={styles.title}>
          👨‍🍳 Chef's Menu
        </Animatable.Text>

        <Text style={styles.countText}>Total Items: {menu.length}</Text>

        <FlatList
          data={menu}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item, index }) => (
            <Animatable.View animation="fadeInUp" delay={index * 100} style={styles.item}>
              <Text style={styles.dish}>{item.name}</Text>
              <Text>{item.description}</Text>
              <Text>Course: {item.course}</Text>
              <Text>Price: R{item.price}</Text>
            </Animatable.View>
          )}
        />

        <TouchableOpacity
          style={styles.addButton}
          onPress={() => navigation.navigate("Add Item")}
        >
          <Text style={styles.addButtonText}>+ Add Menu Item</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1 },
  overlay: { flex: 1, backgroundColor: "rgba(255,255,255,0.9)", padding: 20 },
  title: { fontSize: 28, fontWeight: "bold", textAlign: "center", marginBottom: 10 },
  countText: { fontSize: 18, textAlign: "center", marginBottom: 10 },
  item: {
    backgroundColor: "#fffae6",
    padding: 15,
    marginVertical: 6,
    borderRadius: 10,
    borderLeftWidth: 5,
    borderLeftColor: "#ffbf00"
  },
  dish: { fontWeight: "bold", fontSize: 16, color: "#333" },
  addButton: {
    backgroundColor: "#007BFF",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 20,
  },
  addButtonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
});
