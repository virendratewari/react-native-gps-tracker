import React from "react";
import { StyleSheet, Text, View } from "react-native";

const TrackDetailScreen = ({ route }) => {
  const track = route.params?.track;

  if (!track) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Track Details</Text>
        <Text style={styles.subtitle}>No track selected.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>{track.name}</Text>
        <View style={styles.row}>
          <Text style={styles.label}>Distance</Text>
          <Text style={styles.value}>{track.distance}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Duration</Text>
          <Text style={styles.value}>{track.duration}</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc",
    padding: 16,
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 20,
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#0f172a",
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 16,
    color: "#64748b",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: "#f1f5f9",
  },
  label: {
    fontSize: 16,
    color: "#64748b",
  },
  value: {
    fontSize: 16,
    fontWeight: "600",
    color: "#0f172a",
  },
});

export default TrackDetailScreen;
