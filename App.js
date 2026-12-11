import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { Ionicons } from "@expo/vector-icons";
import { Provider } from "react-redux";

import { store } from "./src/store/store";
import { AppProvider, useAppContext } from "./src/context/AppContext";
import AccountScreen from "./src/screens/AccountScreen";
import SigninScreen from "./src/screens/SigninScreen";
import SignupScreen from "./src/screens/SignupScreen";
import TrackCreateScreen from "./src/screens/TrackCreateScreen";
import TrackDetailScreen from "./src/screens/TrackDetailScreen";
import TrackListScreen from "./src/screens/TrackListScreen";

const LoginStack = createNativeStackNavigator();
const TrackListStack = createNativeStackNavigator();
const MainTab = createBottomTabNavigator();

const LoginFlow = () => (
  <LoginStack.Navigator screenOptions={{ headerShown: false }}>
    <LoginStack.Screen name="Signup" component={SignupScreen} />
    <LoginStack.Screen name="Signin" component={SigninScreen} />
  </LoginStack.Navigator>
);

const TrackListFlow = () => (
  <TrackListStack.Navigator>
    <TrackListStack.Screen
      name="TrackList"
      component={TrackListScreen}
      options={{ title: "Tracks" }}
    />
    <TrackListStack.Screen
      name="TrackDetail"
      component={TrackDetailScreen}
      options={({ route }) => ({
        title: route.params?.track?.name || "Track Detail",
      })}
    />
  </TrackListStack.Navigator>
);

const MainFlow = () => (
  <MainTab.Navigator
    screenOptions={({ route }) => ({
      tabBarActiveTintColor: "#2563eb",
      tabBarInactiveTintColor: "#64748b",
      tabBarIcon: ({ color, size }) => {
        const iconMap = {
          trackListFlow: "list",
          TrackCreate: "add-circle-outline",
          Account: "person-circle-outline",
        };
        return (
          <Ionicons
            name={iconMap[route.name] || "ellipse-outline"}
            size={size}
            color={color}
          />
        );
      },
    })}
  >
    <MainTab.Screen
      name="trackListFlow"
      component={TrackListFlow}
      options={{ title: "Tracks", headerShown: false }}
    />
    <MainTab.Screen
      name="TrackCreate"
      component={TrackCreateScreen}
      options={{ title: "Add Track" }}
    />
    <MainTab.Screen
      name="Account"
      component={AccountScreen}
      options={{ title: "Account" }}
    />
  </MainTab.Navigator>
);

const RootNavigator = () => {
  const { isSignedIn } = useAppContext();

  return (
    <NavigationContainer>
      {isSignedIn ? <MainFlow /> : <LoginFlow />}
    </NavigationContainer>
  );
};

export default function App() {
  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <AppProvider>
          <StatusBar style="dark" />
          <RootNavigator />
        </AppProvider>
      </SafeAreaProvider>
    </Provider>
  );
}
