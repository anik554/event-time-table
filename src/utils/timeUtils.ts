import { START_HOUR } from "../constants/startHour";

export const timeToSlot = (time: string) => {
  const [h, m] = time.split(":").map(Number);
  return (h - START_HOUR) * 4 + Math.floor(m / 15);
};

export const generateTimeSlots = (startHour = START_HOUR, endHour = 23) => {
  const totalSlots = (endHour - startHour + 1) * 4;
  return Array.from({ length: totalSlots }, (_, i) => {
    const h = Math.floor(i / 4) + startHour;
    const m = (i % 4) * 15;
    return `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}`;
  });
};

