import React, { useCallback, useState } from "react";
import AppNavigator from "./src/navigation/AppNavigator";
import { spaces as initialSpaces } from "./src/data/spaces";
import type { Booking, Student, StudySpace } from "./src/types/studySpace";

export default function App() {
  const [user, setUser] = useState<Student | null>(null);
  const [spaces, setSpaces] = useState<StudySpace[]>(initialSpaces);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [reminders, setReminders] = useState(true);

  const handleLogin = useCallback((fullName: string, section: string) => {
    setUser({
      fullName: fullName.trim(),
      section: section.trim(),
    });
  }, []);

  const toggleFavorite = useCallback((spaceId: string) => {
    setFavorites((current) =>
      current.includes(spaceId)
        ? current.filter((id) => id !== spaceId)
        : [...current, spaceId]
    );
  }, []);

  const addBooking = useCallback(
    (booking: Booking): boolean => {
      const selectedSpace = spaces.find(
        (space) => space.id === booking.spaceId
      );

      if (!selectedSpace) return false;

      const alreadyBooked = bookings.some(
        (item) =>
          item.spaceId === booking.spaceId &&
          item.date === booking.date &&
          item.slot === booking.slot
      );

      if (
        alreadyBooked ||
        selectedSpace.bookedSlots.includes(booking.slot)
      ) {
        return false;
      }

      setBookings((current) => [...current, booking]);

      setSpaces((current) =>
        current.map((space) =>
          space.id === booking.spaceId
            ? {
                ...space,
                bookedSlots: [...space.bookedSlots, booking.slot],
              }
            : space
        )
      );

      return true;
    },
    [bookings, spaces]
  );

  const cancelBooking = useCallback(
    (bookingId: string) => {
      const bookingToCancel = bookings.find(
        (item) => item.id === bookingId
      );

      if (!bookingToCancel) return;

      setBookings((current) =>
        current.filter((item) => item.id !== bookingId)
      );

      setSpaces((current) =>
        current.map((space) => {
          if (space.id !== bookingToCancel.spaceId) return space;

          const anotherBookingUsesSlot = bookings.some(
            (item) =>
              item.id !== bookingId &&
              item.spaceId === bookingToCancel.spaceId &&
              item.slot === bookingToCancel.slot
          );

          const initiallyBooked =
            initialSpaces
              .find((item) => item.id === space.id)
              ?.bookedSlots.includes(bookingToCancel.slot) ?? false;

          if (anotherBookingUsesSlot || initiallyBooked) return space;

          return {
            ...space,
            bookedSlots: space.bookedSlots.filter(
              (slot) => slot !== bookingToCancel.slot
            ),
          };
        })
      );
    },
    [bookings]
  );

  const handleLogout = useCallback(() => {
    setUser(null);
    setFavorites([]);
    setBookings([]);
    setSpaces(initialSpaces);
    setReminders(true);
  }, []);

  return (
    <AppNavigator
      user={user}
      onLogin={handleLogin}
      spaces={spaces}
      favorites={favorites}
      bookings={bookings}
      toggleFavorite={toggleFavorite}
      addBooking={addBooking}
      cancelBooking={cancelBooking}
      reminders={reminders}
      setReminders={setReminders}
      logout={handleLogout}
    />
  );
}