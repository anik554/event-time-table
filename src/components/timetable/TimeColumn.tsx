import { Box } from "@mui/material";

interface Props {
  slotHeight: number;
  timeSlots: string[];
}

export const TimeColumn: React.FC<Props> = ({ slotHeight, timeSlots }) => (
  <Box
    sx={{
      width: 80,
      position: "sticky",
      left: 0,
      bgcolor: "white",
      zIndex: 10,
      borderRight: "1px solid #ddd",
    }}
  >
    <Box
      sx={{
        height: 50,
        textAlign: "center",
        fontWeight: "bold",
        bgcolor: "#ff8a65",
        color: "white",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "sticky",
        top: 0,
        zIndex: 11,
      }}
    >
      Time
    </Box>
    {timeSlots.map((time, i) => (
      <Box
        key={i}
        sx={{
          height: slotHeight,
          borderBottom: "1px dashed #ddd",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          pr: 1,
          fontSize: 12,
          color: i % 4 === 0 ? "text.primary" : "text.secondary",
          fontWeight: i % 4 === 0 ? "bold" : "normal",
        }}
      >
        {time}
      </Box>
    ))}
  </Box>
);
