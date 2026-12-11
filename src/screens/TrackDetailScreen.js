import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import {
  useDeleteTrackMutation,
  useGetTrackByIdQuery,
  useUpdateTrackMutation,
} from "../store/api/tracksApi";
import { getApiErrorMessage } from "../utils/getApiErrorMessage";
import { getTrackStats } from "../utils/formatTrackStats";

const TrackDetailScreen = ({ navigation, route }) => {
  const initialTrack = route.params?.track;
  const trackId =
    route.params?.trackId || initialTrack?._id || initialTrack?.id;

  const {
    data: fetchedTrack,
    isLoading,
    isError,
    error,
    refetch,
  } = useGetTrackByIdQuery(trackId, { skip: !trackId });

  const [updateTrack, { isLoading: isUpdating, error: updateError }] =
    useUpdateTrackMutation();
  const [deleteTrack, { isLoading: isDeleting, error: deleteError }] =
    useDeleteTrackMutation();

  const track = fetchedTrack || initialTrack;
  const [isEditing, setIsEditing] = useState(false);
  const [draftName, setDraftName] = useState("");
  const [validationError, setValidationError] = useState("");

  if (!trackId && !track) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Track Details</Text>
        <Text style={styles.subtitle}>No track selected.</Text>
      </View>
    );
  }

  if (isLoading && !track) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#2563eb" />
        <Text style={styles.statusText}>Loading track details...</Text>
      </View>
    );
  }

  if (isError && !track) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>
          {getApiErrorMessage(error, "Could not load track details.")}
        </Text>
        <TouchableOpacity style={styles.retryButton} onPress={refetch}>
          <Text style={styles.retryButtonText}>Try Again</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const handleStartEdit = () => {
    setDraftName(track?.name || "");
    setValidationError("");
    setIsEditing(true);
  };

  const handleSaveRename = async () => {
    const trimmed = draftName.trim();
    if (!trimmed) {
      setValidationError("Track name cannot be empty.");
      return;
    }

    setValidationError("");
    try {
      const updated = await updateTrack({ id: trackId, name: trimmed }).unwrap();
      setIsEditing(false);
      navigation.setParams({ track: updated });
    } catch {
      // Error is exposed via updateError from useUpdateTrackMutation.
    }
  };

  const confirmDelete = () => {
    Alert.alert(
      "Delete Track",
      `Are you sure you want to delete "${track?.name}"?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            try {
              await deleteTrack(trackId).unwrap();
              navigation.goBack();
            } catch {
              // Error is exposed via deleteError from useDeleteTrackMutation.
            }
          },
        },
      ]
    );
  };

  const stats = getTrackStats(track);
  const locations = Array.isArray(track?.locations) ? track.locations : [];
  const mutationError =
    validationError ||
    getApiErrorMessage(updateError) ||
    getApiErrorMessage(deleteError);
  const isBusy = isUpdating || isDeleting;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.card}>
        {isEditing ? (
          <View style={styles.editSection}>
            <Text style={styles.editLabel}>Rename Track</Text>
            <TextInput
              style={styles.input}
              value={draftName}
              onChangeText={(text) => {
                setDraftName(text);
                if (validationError) setValidationError("");
              }}
              placeholder="Track name"
              editable={!isBusy}
            />
            <View style={styles.actionRow}>
              <TouchableOpacity
                style={[styles.actionBtn, styles.saveBtn]}
                onPress={handleSaveRename}
                disabled={isBusy}
              >
                {isUpdating ? (
                  <ActivityIndicator color="#ffffff" size="small" />
                ) : (
                  <Text style={styles.actionBtnText}>Save</Text>
                )}
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.actionBtn, styles.cancelBtn]}
                onPress={() => setIsEditing(false)}
                disabled={isBusy}
              >
                <Text style={styles.cancelBtnText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : (
          <Text style={styles.title}>{track.name}</Text>
        )}

        <View style={styles.row}>
          <Text style={styles.label}>Recorded Points</Text>
          <Text style={styles.value}>{stats.pointsLabel}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Distance</Text>
          <Text style={styles.value}>{stats.distance}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Duration</Text>
          <Text style={styles.value}>{stats.duration}</Text>
        </View>

        {mutationError ? (
          <Text style={styles.mutationError}>{mutationError}</Text>
        ) : null}

        {!isEditing ? (
          <View style={styles.actionRow}>
            <TouchableOpacity
              style={[styles.actionBtn, styles.editBtn]}
              onPress={handleStartEdit}
              disabled={isBusy}
            >
              <Text style={styles.editBtnText}>Rename</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.actionBtn, styles.deleteBtn]}
              onPress={confirmDelete}
              disabled={isBusy}
            >
              {isDeleting ? (
                <ActivityIndicator color="#ffffff" size="small" />
              ) : (
                <Text style={styles.actionBtnText}>Delete</Text>
              )}
            </TouchableOpacity>
          </View>
        ) : null}
      </View>

      {locations.length > 0 ? (
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Location Points</Text>
          {locations.map((loc, index) => (
            <View
              key={`${loc.timestamp || index}-${index}`}
              style={styles.pointRow}
            >
              <Text style={styles.pointIndex}>#{index + 1}</Text>
              <View style={styles.pointCoords}>
                <Text style={styles.coordText}>
                  Lat: {loc.coords?.latitude?.toFixed(5) ?? "—"}, Lng:{" "}
                  {loc.coords?.longitude?.toFixed(5) ?? "—"}
                </Text>
                {loc.timestamp ? (
                  <Text style={styles.timestampText}>
                    {new Date(loc.timestamp).toLocaleString()}
                  </Text>
                ) : null}
              </View>
            </View>
          ))}
        </View>
      ) : null}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc",
  },
  content: {
    padding: 16,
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
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 20,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    marginBottom: 16,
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
  editSection: {
    marginBottom: 16,
  },
  editLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#475569",
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: "#cbd5e1",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    backgroundColor: "#f8fafc",
  },
  mutationError: {
    color: "#dc2626",
    fontSize: 14,
    marginTop: 10,
  },
  actionRow: {
    flexDirection: "row",
    gap: 10,
    marginTop: 14,
  },
  actionBtn: {
    flex: 1,
    borderRadius: 8,
    paddingVertical: 11,
    alignItems: "center",
  },
  saveBtn: {
    backgroundColor: "#2563eb",
  },
  cancelBtn: {
    backgroundColor: "#e2e8f0",
  },
  editBtn: {
    backgroundColor: "#eff6ff",
    borderWidth: 1,
    borderColor: "#bfdbfe",
  },
  deleteBtn: {
    backgroundColor: "#dc2626",
  },
  actionBtnText: {
    color: "#ffffff",
    fontSize: 15,
    fontWeight: "600",
  },
  cancelBtnText: {
    color: "#334155",
    fontSize: 15,
    fontWeight: "600",
  },
  editBtnText: {
    color: "#2563eb",
    fontSize: 15,
    fontWeight: "600",
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "600",
    color: "#0f172a",
    marginBottom: 8,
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
  pointRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: "#f1f5f9",
  },
  pointIndex: {
    width: 36,
    fontSize: 14,
    fontWeight: "600",
    color: "#2563eb",
  },
  pointCoords: {
    flex: 1,
  },
  coordText: {
    fontSize: 14,
    color: "#0f172a",
    fontWeight: "500",
  },
  timestampText: {
    fontSize: 12,
    color: "#64748b",
    marginTop: 2,
  },
});

export default TrackDetailScreen;
