import React from "react";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { clearSession, selectCurrentUser } from "../store/authSlice";
import { baseApi } from "../store/api/baseApi";
import { useGetProfileQuery } from "../store/api/authApi";
import { getApiErrorMessage } from "../utils/getApiErrorMessage";

const AccountScreen = () => {
  const dispatch = useDispatch();
  const cachedUser = useSelector(selectCurrentUser);
  const {
    data: profile,
    isLoading,
    isError,
    error,
    refetch,
  } = useGetProfileQuery();

  const user = profile || cachedUser;

  const handleSignOut = async () => {
    await dispatch(clearSession());
    dispatch(baseApi.util.resetApiState());
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Account</Text>

        {isLoading && !user ? (
          <ActivityIndicator size="small" color="#2563eb" />
        ) : (
          <>
            {user?.name ? (
              <View style={styles.fieldGroup}>
                <Text style={styles.label}>Name</Text>
                <Text style={styles.value}>{user.name}</Text>
              </View>
            ) : null}

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Signed in as</Text>
              <Text style={styles.value}>{user?.email || "—"}</Text>
            </View>
          </>
        )}

        {isError ? (
          <View style={styles.errorBox}>
            <Text style={styles.errorText}>
              {getApiErrorMessage(error, "Could not load profile.")}
            </Text>
            <TouchableOpacity onPress={refetch}>
              <Text style={styles.retryText}>Tap to retry</Text>
            </TouchableOpacity>
          </View>
        ) : null}
      </View>

      <TouchableOpacity style={styles.button} onPress={handleSignOut}>
        <Text style={styles.buttonText}>Sign Out</Text>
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
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 20,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#0f172a",
    marginBottom: 14,
  },
  fieldGroup: {
    marginBottom: 12,
  },
  label: {
    fontSize: 14,
    color: "#64748b",
    marginBottom: 4,
  },
  value: {
    fontSize: 17,
    fontWeight: "600",
    color: "#0f172a",
  },
  errorBox: {
    marginTop: 8,
  },
  errorText: {
    color: "#dc2626",
    fontSize: 14,
    marginBottom: 4,
  },
  retryText: {
    color: "#2563eb",
    fontSize: 14,
    fontWeight: "600",
  },
  button: {
    backgroundColor: "#dc2626",
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: "center",
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "600",
  },
});

export default AccountScreen;
