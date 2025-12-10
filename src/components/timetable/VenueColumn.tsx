import { Paper, Box } from "@mui/material";
import { EventCard } from "./EventCard";
import type { Event } from "../../types";

interface Props {
  venue: string;
  events: Event[];
  selectedDay: number;
  slotHeight: number;
  onEdit: (event: Event) => void;
  onDelete: (id: string) => void;
  timeToSlot: (time: string) => number;
}

export const VenueColumn: React.FC<Props> = ({ venue, events, selectedDay, slotHeight, onEdit, onDelete, timeToSlot }) => (
  <Paper
    key={venue}
    elevation={2}
    sx={{ flex: 1, minWidth: 200, position: "relative", bgcolor: "#fafafa" }}
  >
    <Box
      sx={{
        textAlign: "center",
        fontWeight: "bold",
        py: 2,
        background: "linear-gradient(135deg, #42a5f5)",
        color: "white",
        position: "sticky",
        top: 0,
        zIndex: 5,
      }}
    >
      {venue}
    </Box>

    {events
      .filter((e) => e.venue === venue && e.dayIndex === selectedDay)
      .map((event) => (
        <EventCard key={event.id} event={event} slotHeight={slotHeight} onEdit={onEdit} onDelete={onDelete} timeToSlot={timeToSlot} />
      ))}
  </Paper>
);
