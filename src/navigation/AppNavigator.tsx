import React from "react";
import { Ionicons } from "@expo/vector-icons";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import type { Student } from "../types/studySpace";
import type {
  RootStackParamList,
  TabParamList,
} from "../types/navigation";
import type {
  ExploreScreenProps,
  SharedAppProps,
} from "../types/screenProps";

import LoginScreen from "../screens/LoginScreen";
import ExploreScreen from "../screens/ExploreScreen";
import SpaceDetailsScreen from "../screens/SpaceDetailsScreen";
import BookingScreen from "../screens/BookingScreen";
import BookingsScreen from "../screens/BookingsScreen";
import ProfileScreen from "../screens/ProfileScreen";

const NAVY = "#1A1751";

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();

type AppNavigatorProps = Omit<SharedAppProps, "user"> & {
  user: Student | null;
  onLogin: (fullName: string, section: string) => void;
};

function MainTabs({
  sharedProps,
}: {
  sharedProps: SharedAppProps;
}) {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: NAVY,
        tabBarInactiveTintColor: "#999999",
        tabBarStyle: {
          height: 64,
          paddingTop: 7,
          paddingBottom: 7,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "600",
        },
        tabBarIcon: ({ color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap =
            "search-outline";

          if (route.name === "Bookings") {
            iconName = "calendar-outline";
          }

          if (route.name === "Profile") {
            iconName = "person-outline";
          }

          return (
            <Ionicons
              name={iconName}
              size={size}
              color={color}
            />
          );
        },
      })}
    >
      <Tab.Screen name="Explore">
        {(screenProps) => (
          <ExploreScreen
            {...screenProps}
            {...sharedProps}
            navigation={
              screenProps.navigation as ExploreScreenProps["navigation"]
            }
          />
        )}
      </Tab.Screen>

      <Tab.Screen
        name="Bookings"
        options={{
          tabBarBadge:
            sharedProps.bookings.length > 0
              ? sharedProps.bookings.length
              : undefined,
        }}
      >
        {(screenProps) => (
          <BookingsScreen
            {...screenProps}
            {...sharedProps}
          />
        )}
      </Tab.Screen>

      <Tab.Screen name="Profile">
        {(screenProps) => (
          <ProfileScreen
            {...screenProps}
            {...sharedProps}
          />
        )}
      </Tab.Screen>
    </Tab.Navigator>
  );
}

export default function AppNavigator({
  user,
  onLogin,
  ...rest
}: AppNavigatorProps) {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerTintColor: NAVY,
          headerTitleStyle: {
            color: NAVY,
            fontWeight: "800",
          },
          headerShadowVisible: false,
          contentStyle: {
            backgroundColor: "#F7F7FB",
          },
        }}
      >
        {!user ? (
          <Stack.Screen
            name="Login"
            options={{ headerShown: false }}
          >
            {(screenProps) => (
              <LoginScreen
                {...screenProps}
                onLogin={onLogin}
              />
            )}
          </Stack.Screen>
        ) : (
          <>
            <Stack.Screen
              name="Main"
              options={{ headerShown: false }}
            >
              {() => (
                <MainTabs
                  sharedProps={{
                    ...rest,
                    user,
                  }}
                />
              )}
            </Stack.Screen>

            <Stack.Screen
              name="SpaceDetails"
              options={{ title: "Space Details" }}
            >
              {(screenProps) => (
                <SpaceDetailsScreen
                  {...screenProps}
                  {...rest}
                  user={user}
                />
              )}
            </Stack.Screen>

            <Stack.Screen
              name="Booking"
              options={{
                presentation: "modal",
                title: "Booking",
              }}
            >
              {(screenProps) => (
                <BookingScreen
                  {...screenProps}
                  {...rest}
                  user={user}
                />
              )}
            </Stack.Screen>
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}