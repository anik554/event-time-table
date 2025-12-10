export const generateWeekDays = () => {
  const today = new Date();
  return Array.from({ length: 7 }, (_, i) => {
    const date = new Date(today);
    date.setDate(today.getDate() + i);

    return {
      name: date.toLocaleDateString("en-US", { weekday: "long" }),
      date: date.toISOString().split("T")[0],
    };
  });
};
