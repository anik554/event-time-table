import { Box } from "@mui/material";
import { TimeColumn } from "./TimeColumn";
import { VenueColumn } from "./VenueColumn";
import type { Event } from "../../types";

interface Props {
  events: Event[];
  venues: string[];
  selectedDay: number;
  slotHeight: number;
  timeSlots: string[];
  onEdit: (event: Event) => void;
  onDelete: (id: string) => void;
  timeToSlot: (time: string) => number;
}

export const Timetable: React.FC<Props> = ({
  events,
  venues,
  selectedDay,
  slotHeight,
  timeSlots,
  onEdit,
  onDelete,
  timeToSlot,
}) => (
    
  <Box sx={{ display: "flex", height: "100%", overflow: "hidden" }}>
    
    <Box sx={{ position: "sticky", left: 0, zIndex: 1, background: "#fff" }}>
      <TimeColumn slotHeight={slotHeight} timeSlots={timeSlots} />
    </Box>

    <Box sx={{ flex: 1, overflowX: "auto", overflowY: "auto", display: "flex" }}>
      {venues.map((venue) => (
        <VenueColumn
          key={venue}
          venue={venue}
          events={events}
          selectedDay={selectedDay}
          slotHeight={slotHeight}
          onEdit={onEdit}
          onDelete={onDelete}
          timeToSlot={timeToSlot}
        />
      ))}
    </Box>
  </Box>
);
