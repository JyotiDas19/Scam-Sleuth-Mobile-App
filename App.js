import React, { useContext, useEffect } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import {
  createDrawerNavigator,
  DrawerContentScrollView,
  DrawerItem,
} from "@react-navigation/drawer";
import { Alert } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import HomePage from "./components/home";
import PersonalUsage from "./components/personalUsage";
import BusinessUsage from "./components/businessUsage";
import ContactUs from "./components/ContactUs";
import AboutUs from "./components/AboutUs";
import FAQ from "./components/FAQ";
import phishingPage from "./pages/phishing";
import smishingPage from "./pages/smishing";
import urlPage from "./pages/url-encoding";
import GIF from "./pages/GIF";
import CAAPage from "./pages/CAA";
import SOAPage from "./pages/SOA";
import PTRPage from "./pages/PTR";
import EmailHealthCheckApp from "./pages/emailBody";
import Header from "./components/headerDash";
import Notification from "./components/notification";
import login from "./components/login";
import signup from "./components/signup";
import welcome from "./components/welcome";
import features from "./components/features";
import { LinearGradient } from "expo-linear-gradient";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useIsFocused } from "@react-navigation/native"; // Track focus change
import { UserProvider } from "./context/userContext";
import { UserContext } from "./context/userContext";

const Stack = createNativeStackNavigator();
const Drawer = createDrawerNavigator();

// Custom Stack Navigator for Business Usage
const BusinessUsageStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="BusinessUsage" component={BusinessUsage} />
      <Stack.Screen name="CAAPage" component={CAAPage} />
      <Stack.Screen name="SOAPage" component={SOAPage} />
      <Stack.Screen name="PTRPage" component={PTRPage} />
      <Stack.Screen
        name="EmailHealthCheckApp"
        component={EmailHealthCheckApp}
      />
    </Stack.Navigator>
  );
};

// Custom Stack Navigator for Personal Usage
const PersonalUsageStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="PersonalUsageHome" component={PersonalUsage} />
      <Stack.Screen name="phishingPage" component={phishingPage} />
      <Stack.Screen name="smishingPage" component={smishingPage} />
      <Stack.Screen name="urlPage" component={urlPage} />
      <Stack.Screen name="GIF" component={GIF} />
    </Stack.Navigator>
  );
};

// Custom Drawer Content
const CustomDrawerContent = ({ navigation }) => {
  const { user, setUser } = useContext(UserContext);
  const isFocused = useIsFocused(); // Detect when the drawer is focused

  useEffect(() => {
    const fetchUser = async () => {
      const storedUser = await AsyncStorage.getItem("user");
      if (storedUser) {
        setUser(JSON.parse(storedUser)); // Update state with stored user data
      } else {
        setUser({ name: "Guest", email: "random@gmail.com" }); // Reset on logout
      }
    };
    fetchUser();
  }, [isFocused]); // Run when drawer opens

  const handleSignOut = async () => {
    Alert.alert("Signing Out", "You are being signed out.", [
      {
        text: "OK",
        onPress: async () => {
          await AsyncStorage.removeItem("user"); // Clear user from AsyncStorage
          setUser({ name: "Guest", email: "random@gmail.com" }); // Update Global State
          navigation.navigate("Home");
        },
      },
    ]);
  };

  return (
    <LinearGradient
      colors={["#2f4f4f", "#232b2b", "#1a1110"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={{ flex: 1 }}
    >
      <DrawerContentScrollView contentContainerStyle={{ flex: 1 }}>
        <View style={styles.userInfoSection}>
          <Text style={styles.userName}>{user.name}</Text>
          <Text style={styles.userEmail}>{user.email}</Text>
        </View>
        <View style={{ flex: 1 }}>
          <DrawerItem
            label={() => (
              <Text style={styles.drawerItemText}>Personal Usage</Text>
            )}
            onPress={() => navigation.navigate("PersonalUsage")}
          />
          <DrawerItem
            label={() => (
              <Text style={styles.drawerItemText}>Business Usage</Text>
            )}
            onPress={() => navigation.navigate("BusinessUsage")}
          />
          <DrawerItem
            label={() => <Text style={styles.drawerItemText}>About Us</Text>}
            onPress={() => navigation.navigate("AboutUs")}
          />
          <DrawerItem
            label={() => <Text style={styles.drawerItemText}>Contact Us</Text>}
            onPress={() => navigation.navigate("ContactUs")}
          />
          <DrawerItem
            label={() => <Text style={styles.drawerItemText}>FAQ</Text>}
            onPress={() => navigation.navigate("FAQ")}
          />
        </View>
        <View style={styles.signOutButtonContainer}>
          <TouchableOpacity onPress={handleSignOut}>
            <Text style={styles.signOutButtonText}>Sign Out</Text>
          </TouchableOpacity>
        </View>
      </DrawerContentScrollView>
    </LinearGradient>
  );
};

// Main App Component
const App = () => {
  return (
    <UserProvider>
      <NavigationContainer>
        <Drawer.Navigator
          initialRouteName="Home"
          drawerContent={(props) => <CustomDrawerContent {...props} />}
          screenOptions={({ navigation, route }) => {
            const disableDrawer = [
              "Home",
              "welcome",
              "login",
              "signup",
            ].includes(route.name);

            return {
              headerShown: true, // Always show the header except for specific cases
              header: () => {
                if (disableDrawer) return null; // Do not render the header for disabled screens
                return <Header onMenuPress={() => navigation.toggleDrawer()} />;
              },
              swipeEnabled: !disableDrawer, // Disable swipe gesture for specific screens
              gestureEnabled: !disableDrawer, // Disable drawer gestures entirely for specific screens
            };
          }}
        >
          <Drawer.Screen
            name="Home"
            component={HomePage}
            options={{
              title: "Home Page",
            }}
          />
          <Drawer.Screen
            name="PersonalUsage"
            component={PersonalUsageStack}
            options={{
              title: "Personal Usage",
            }}
          />
          <Drawer.Screen
            name="BusinessUsage"
            component={BusinessUsageStack}
            options={{
              title: "Business Usage",
            }}
          />
          <Drawer.Screen
            name="AboutUs"
            component={AboutUs}
            options={{
              title: "About Us",
            }}
          />
          <Drawer.Screen
            name="ContactUs"
            component={ContactUs}
            options={{
              title: "Contact Us",
            }}
          />
          <Drawer.Screen
            name="FAQ"
            component={FAQ}
            options={{
              title: "FAQ",
            }}
          />
          <Drawer.Screen
            name="Notification"
            component={Notification}
            options={{
              title: "Notification",
            }}
          />
          <Stack.Screen
            name="welcome"
            component={welcome}
            options={{
              headerShown: false,
            }}
          />
          <Stack.Screen
            name="features"
            component={features}
            options={{
              headerShown: false,
            }}
          />
          <Stack.Screen
            name="login"
            component={login}
            options={{
              headerShown: false,
            }}
          />
          <Stack.Screen
            name="signup"
            component={signup}
            options={{
              headerShown: false,
            }}
          />
        </Drawer.Navigator>
      </NavigationContainer>
    </UserProvider>
  );
};

const styles = StyleSheet.create({
  userInfoSection: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
  },
  drawerItemText: {
    fontSize: 16,
    color: "#000",
  },
  signOutButtonContainer: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: "#ccc",
  },
  signOutButtonText: {
    fontSize: 16,
    color: "red",
    textAlign: "center",
  },
  userInfoSection: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    marginTop: 10,
    borderRadius: 10,
    backgroundColor: "#232b2b",
  },
  userName: {
    fontWeight: "bold",
    fontSize: 18,
    color: "#f4a261",
  },
  userEmail: {
    color: "#8c92ac",
    fontSize: 14,
  },
  guestText: {
    color: "#e0e1dd",
  },
  drawerItemText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#ffd700",
  },
  signOutButtonContainer: {
    padding: 10,
    alignItems: "center",
    // backgroundColor: "#2f4f4f",
    backgroundColor: "red",
    borderRadius: 5,
  },
  signOutButtonText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "bold",
  },
});

export default App;
