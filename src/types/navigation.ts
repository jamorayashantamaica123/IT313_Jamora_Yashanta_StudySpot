import type { NavigatorScreenParams } from "@react-navigation/native";

export type TabParamList = {
  Explore: undefined;
  Bookings: undefined;
  Profile: undefined;
};

export type RootStackParamList = {
  Login: undefined;
  Main: NavigatorScreenParams<TabParamList> | undefined;
  SpaceDetails: { spaceId: string };
  Booking: { spaceId: string };
};