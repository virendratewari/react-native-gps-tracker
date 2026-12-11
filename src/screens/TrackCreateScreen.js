import React, { useState } from "react";
import {
  ActivityIndicator,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useCreateTrackMutation } from "../store/api/tracksApi";
import { getApiErrorMessage } from "../utils/getApiErrorMessage";

const buildSampleLocations = () => {
  const now = Date.now();
  return [
    {
      timestamp: now - 5 * 60 * 1000,
      coords: {
        latitude: 37.7749,
        longitude: -122.4194,
        altitude: 15,
        accuracy: 5,
        heading: 90,
        speed: 2.4,
      },
    },
    {
      timestamp: now,
      coords: {
        latitude: 37.7795,
        longitude: -122.414,
        altitude: 18,
        accuracy: 5,
        heading: 45,
        speed: 2.6,
      },
    },
  ];
};

const TrackCreateScreen = ({ navigation }) => {
  const [createTrack, { isLoading, error, reset }] = useCreateTrackMutation();
  const [name, setName] = useState("");
  const [includeSampleRoute, setIncludeSampleRoute] = useState(true);
  const [validationError, setValidationError] = useState("");

  const handleSave = async () => {
    const trimmed = name.trim();
    if (!trimmed) {
      setValidationError("Please enter a track name.");
      return;
    }

    setValidationError("");

    try {
      const locations = includeSampleRoute ? buildSampleLocations() : [];
      await createTrack({ name: trimmed, locations }).unwrap();
      setName("");
      navigation.navigate("trackListFlow", { screen: "TrackList" });
    } catch {
      // Server error is exposed via the `error` object from useCreateTrackMutation.
    }
  };

  const displayedError = validationError || getApiErrorMessage(error);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create a Track</Text>

      <Text style={styles.label}>Track Name</Text>
      <TextInput
        style={styles.input}
        value={name}
        onChangeText={(text) => {
          setName(text);
          if (validationError) setValidationError("");
          if (error) reset();
        }}
        placeholder="Evening Walk"
        editable={!isLoading}
      />

      <View style={styles.switchRow}>
        <View style={styles.switchTextWrap}>
          <Text style={styles.switchLabel}>Include sample GPS points</Text>
          <Text style={styles.switchHint}>
            Adds 2 sample coordinates until live GPS tracking is added.
          </Text>
        </View>
        <Switch
          value={includeSampleRoute}
          onValueChange={setIncludeSampleRoute}
          disabled={isLoading}
          trackColor={{ false: "#cbd5e1", true: "#93c5fd" }}
          thumbColor={includeSampleRoute ? "#2563eb" : "#f8fafc"}
        />
      </View>

      {displayedError ? (
        <Text style={styles.error}>{displayedError}</Text>
      ) : null}

      <TouchableOpacity
        style={[styles.button, isLoading && styles.buttonDisabled]}
        onPress={handleSave}
        disabled={isLoading}
      >
        {isLoading ? (
          <ActivityIndicator color="#ffffff" />
        ) : (
          <Text style={styles.buttonText}>Save Track</Text>
        )}
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc",
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#0f172a",
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#475569",
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: "#cbd5e1",
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    backgroundColor: "#ffffff",
    marginBottom: 16,
  },
  switchRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#e2e8f0",
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
  },
  switchTextWrap: {
    flex: 1,
    marginRight: 12,
  },
  switchLabel: {
    fontSize: 15,
    fontWeight: "600",
    color: "#0f172a",
  },
  switchHint: {
    fontSize: 12,
    color: "#64748b",
    marginTop: 2,
  },
  error: {
    color: "#dc2626",
    marginBottom: 12,
    fontSize: 14,
  },
  button: {
    backgroundColor: "#2563eb",
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 4,
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "600",
  },
});

export default TrackCreateScreen;
