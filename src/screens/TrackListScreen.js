import React from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useAppContext } from "../context/AppContext";

const TrackListScreen = ({ navigation }) => {
  const { tracks } = useAppContext();

  return (
    <View style={styles.container}>
      <FlatList
        data={tracks}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate("TrackDetail", { track: item })}
          >
            <View>
              <Text style={styles.trackName}>{item.name}</Text>
              <Text style={styles.trackMeta}>
                {item.distance} · {item.duration}
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#64748b" />
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc",
  },
  listContent: {
    padding: 16,
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 10,
    padding: 16,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  trackName: {
    fontSize: 17,
    fontWeight: "600",
    color: "#0f172a",
    marginBottom: 4,
  },
  trackMeta: {
    fontSize: 14,
    color: "#64748b",
  },
});

export default TrackListScreen;
