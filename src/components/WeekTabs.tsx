import React from "react";
import { Tabs, Tab, Box, Typography, useMediaQuery, useTheme } from "@mui/material";

interface WeekDay {
  name: string;
  date: string;
}

interface Props {
  selectedDay: number;
  weekDays: WeekDay[];
  onChange: (dayIndex: number) => void;
}

export const WeekTabs: React.FC<Props> = ({ selectedDay, weekDays, onChange }) => {
  const theme = useTheme();
  const isLgUp = useMediaQuery(theme.breakpoints.up("lg"));

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: isLgUp ? "center" : "flex-start",
        borderBottom: 1,
        borderColor: "divider",
        width: "100%",
      }}
    >
      <Tabs
        value={selectedDay}
        onChange={(_, v) => onChange(v)}
        variant="scrollable"
        scrollButtons="auto"
        allowScrollButtonsMobile
      >
        {weekDays.map((day, i) => (
          <Tab
            key={i}
            value={i}
            label={
              <Box sx={{ textAlign: "center", lineHeight: 1 }}>
                <Typography variant="subtitle2">{day.name}</Typography>
                <Typography variant="caption">{day.date}</Typography>
              </Box>
            }
          />
        ))}
      </Tabs>
    </Box>
  );
};
