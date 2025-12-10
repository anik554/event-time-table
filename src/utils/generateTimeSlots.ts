export const generateTimeSlots = (
  startHour: number = 9,
  endHour: number = 18,
  intervalMinutes: number = 15
) => {
  const slots: string[] = [];
  for (let hour = startHour; hour <= endHour; hour++) {
    for (let min = 0; min < 60; min += intervalMinutes) {
      if (hour === endHour && min > 0) break;
      const hh = hour.toString().padStart(2, "0");
      const mm = min.toString().padStart(2, "0");
      slots.push(`${hh}:${mm}`);
    }
  }
  return slots;
};
