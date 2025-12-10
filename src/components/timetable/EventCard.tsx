import { Card, Box, Typography, IconButton, Tooltip } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import type { Event } from "../../types";

interface Props {
  event: Event;
  slotHeight: number;
  onEdit: (event: Event) => void;
  onDelete: (id: string) => void;
  timeToSlot: (time: string) => number;
}

export const EventCard: React.FC<Props> = ({ event, slotHeight, onEdit, onDelete, timeToSlot }) => {
  const top = timeToSlot(event.start) * slotHeight + 56;
  const height = (timeToSlot(event.end) - timeToSlot(event.start)) * slotHeight;

  return (
    <Card
      sx={{
        position: "absolute",
        top,
        left: 4,
        right: 4,
        height,
        bgcolor: "#1976d2",
        color: "white",
        p: 1,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        zIndex: 1,
        minHeight: 50,
      }}
    >
      <Box sx={{flex:1,display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center"}}>
        <Typography variant="subtitle2" fontWeight="bold">
          {event.name}
        </Typography>
        <Typography variant="caption">
          {event.start} - {event.end}
        </Typography>
      </Box>
      <Box>
        <Tooltip title="Edit">
          <IconButton size="small" onClick={() => onEdit(event)} sx={{ color: "white" }}>
            <EditIcon fontSize="small" />
          </IconButton>
        </Tooltip>
        <Tooltip title="Delete">
          <IconButton size="small" onClick={() => onDelete(event.id)} sx={{ color: "white" }}>
            <DeleteIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      </Box>
    </Card>
  );
};
