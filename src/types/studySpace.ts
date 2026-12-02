export type SpaceType = "Quiet" | "Group";

export type StudySpace = {
  id: string;
  name: string;
  building: string;
  floor: string;
  type: SpaceType;
  seats: number;
  occupied: number;
  amenities: string[];
  description: string;
  slots: string[];
  bookedSlots: string[];
};

export type Student = {
  fullName: string;
  section: string;
};

export type Booking = {
  id: string;
  spaceId: string;
  studentName: string;
  date: string;
  slot: string;
  groupSize: number;
  purpose: string;
};

export type SpaceFilter =
  | "All"
  | "Quiet"
  | "Group"
  | "Open now"
  | "Favorites";