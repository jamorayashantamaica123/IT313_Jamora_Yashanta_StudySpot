import type { StudySpace } from "../types/studySpace";

export const getOccupancyPercentage = (space: StudySpace): number => {
  if (space.seats <= 0) return 0;

  return Math.round((space.occupied / space.seats) * 100);
};

export const getOccupancyColor = (space: StudySpace): string => {
  const percentage = getOccupancyPercentage(space);

  if (percentage < 50) return "#2E9D63";
  if (percentage <= 80) return "#E6A23C";

  return "#D64545";
};

export const getOccupancyLabel = (space: StudySpace): string => {
  const percentage = getOccupancyPercentage(space);

  if (percentage < 50) return "Quiet";
  if (percentage <= 80) return "Busy";

  return "Almost full";
};

export const getAvailableSlots = (space: StudySpace): string[] => {
  return space.slots.filter(
    (slot) => !space.bookedSlots.includes(slot)
  );
};

export const hasOpenSlot = (space: StudySpace): boolean => {
  return getAvailableSlots(space).length > 0;
};

export const getBestMatch = (
  items: StudySpace[]
): StudySpace | undefined => {
  const availableSpaces = items.filter(hasOpenSlot);

  if (availableSpaces.length === 0) return undefined;

  const quietSpaces = availableSpaces.filter(
    (space) => space.type === "Quiet"
  );

  const candidates =
    quietSpaces.length > 0 ? quietSpaces : availableSpaces;

  return [...candidates].sort(
    (a, b) =>
      getOccupancyPercentage(a) - getOccupancyPercentage(b)
  )[0];
};