import React from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  ScrollView,
} from "react-native";

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      <ScrollView>
        <View style={styles.header}>
          <Text style={styles.logo}>DEX</Text>
          <Text style={styles.subtitle}>MOBILE CLIENT</Text>
          <Text style={styles.version}>VERSION 1.0.0</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.heading}>Welcome to DEX</Text>
          <Text style={styles.description}>
            Your new mobile experience starts here.
          </Text>
          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>GET STARTED</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.card}>
          <Text style={styles.heading}>System Status</Text>
          <Text style={styles.status}>● DEX ONLINE</Text>
          <Text style={styles.description}>
            Mobile interface initialized.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.heading}>Quick Access</Text>
          <Text style={styles.description}>Settings</Text>
          <Text style={styles.description}>Appearance</Text>
          <Text style={styles.description}>About DEX</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#090610",
  },
  header: {
    alignItems: "center",
    padding: 35,
  },
  logo: {
    color: "#B45CFF",
    fontSize: 55,
    fontWeight: "900",
    letterSpacing: 8,
  },
  subtitle: {
    color: "#FFFFFF",
    fontSize: 15,
    letterSpacing: 5,
  },
  version: {
    color: "#9D79C7",
    marginTop: 12,
    fontSize: 11,
  },
  card: {
    backgroundColor: "#171020",
    marginHorizontal: 18,
    marginBottom: 18,
    padding: 22,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#552A78",
  },
  heading: {
    color: "#FFFFFF",
    fontSize: 19,
    fontWeight: "bold",
    marginBottom: 12,
  },
  description: {
    color: "#A99AB8",
    fontSize: 14,
    marginVertical: 5,
  },
  status: {
    color: "#9CFFB1",
    marginBottom: 8,
  },
  button: {
    backgroundColor: "#873BD0",
    padding: 15,
    borderRadius: 12,
    marginTop: 20,
    alignItems: "center",
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
});