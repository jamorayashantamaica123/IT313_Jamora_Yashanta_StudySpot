import type { BottomTabScreenProps } from "@react-navigation/bottom-tabs";
import type { CompositeScreenProps } from "@react-navigation/native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";

import type {
  Booking,
  Student,
  StudySpace,
} from "./studySpace";

import type {
  RootStackParamList,
  TabParamList,
} from "./navigation";

export type SharedAppProps = {
  user: Student;
  spaces: StudySpace[];
  favorites: string[];
  bookings: Booking[];

  toggleFavorite: (spaceId: string) => void;
  addBooking: (booking: Booking) => boolean;
  cancelBooking: (bookingId: string) => void;

  reminders: boolean;
  setReminders: (value: boolean) => void;

  logout: () => void;
};

export type LoginScreenProps =
  NativeStackScreenProps<RootStackParamList, "Login"> & {
    onLogin: (fullName: string, section: string) => void;
  };

export type ExploreScreenProps = SharedAppProps &
  CompositeScreenProps<
    BottomTabScreenProps<TabParamList, "Explore">,
    NativeStackScreenProps<RootStackParamList>
  >;

export type BookingsScreenProps = SharedAppProps &
  BottomTabScreenProps<TabParamList, "Bookings">;

export type ProfileScreenProps = SharedAppProps &
  BottomTabScreenProps<TabParamList, "Profile">;

export type DetailsScreenProps = SharedAppProps &
  NativeStackScreenProps<RootStackParamList, "SpaceDetails">;

export type BookingScreenProps = SharedAppProps &
  NativeStackScreenProps<RootStackParamList, "Booking">;