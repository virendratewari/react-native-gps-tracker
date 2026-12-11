import React from "react";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useGetTracksQuery } from "../store/api/tracksApi";
import { getApiErrorMessage } from "../utils/getApiErrorMessage";
import { getTrackStats } from "../utils/formatTrackStats";

const TrackListScreen = ({ navigation }) => {
  const {
    data: tracks = [],
    isLoading,
    isFetching,
    isError,
    error,
    refetch,
  } = useGetTracksQuery();

  if (isLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#2563eb" />
        <Text style={styles.statusText}>Loading tracks...</Text>
      </View>
    );
  }

  if (isError && tracks.length === 0) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>
          {getApiErrorMessage(error, "Could not load tracks.")}
        </Text>
        <TouchableOpacity style={styles.retryButton} onPress={refetch}>
          <Text style={styles.retryButtonText}>Try Again</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={tracks}
        keyExtractor={(item) => String(item._id || item.id)}
        contentContainerStyle={
          tracks.length === 0 ? styles.emptyContainer : styles.listContent
        }
        refreshing={isFetching && !isLoading}
        onRefresh={refetch}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Ionicons name="map-outline" size={40} color="#94a3b8" />
            <Text style={styles.emptyTitle}>No tracks yet</Text>
            <Text style={styles.emptySubtitle}>
              Create your first track in the Add Track tab.
            </Text>
          </View>
        }
        renderItem={({ item }) => {
          const stats = getTrackStats(item);
          const trackId = item._id || item.id;

          return (
            <TouchableOpacity
              style={styles.card}
              onPress={() =>
                navigation.navigate("TrackDetail", {
                  trackId,
                  track: item,
                })
              }
            >
              <View style={styles.cardBody}>
                <Text style={styles.trackName}>{item.name}</Text>
                <Text style={styles.trackMeta}>
                  {stats.pointsLabel} · {stats.distance} · {stats.duration}
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#64748b" />
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc",
  },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
    backgroundColor: "#f8fafc",
  },
  statusText: {
    marginTop: 12,
    fontSize: 15,
    color: "#64748b",
  },
  errorText: {
    color: "#dc2626",
    fontSize: 15,
    textAlign: "center",
    marginBottom: 14,
  },
  retryButton: {
    backgroundColor: "#2563eb",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  retryButtonText: {
    color: "#ffffff",
    fontSize: 15,
    fontWeight: "600",
  },
  listContent: {
    padding: 16,
  },
  emptyContainer: {
    flexGrow: 1,
    justifyContent: "center",
    padding: 24,
  },
  emptyBox: {
    alignItems: "center",
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#0f172a",
    marginTop: 12,
    marginBottom: 4,
  },
  emptySubtitle: {
    fontSize: 14,
    color: "#64748b",
    textAlign: "center",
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
  cardBody: {
    flex: 1,
    marginRight: 12,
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
