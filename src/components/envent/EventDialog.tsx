import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  DialogActions,
  Button,
} from "@mui/material";
import type { Event, EventForm } from "../../types";

interface Props {
  open: boolean;
  form: { name: string; venue: string; start: string; end: string };
  venues: string[];
  editEvent: Event | null;
  onClose: () => void;
  onChange: (form: EventForm) => void;
  onSave: () => void;
}

export const EventDialog: React.FC<Props> = ({
  open,
  form,
  venues,
  editEvent,
  onClose,
  onChange,
  onSave,
}) => (
  <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
    <DialogTitle>{editEvent ? "Edit Event" : "Add New Event"}</DialogTitle>
    <DialogContent>
      <TextField
        label="Event Name"
        fullWidth
        margin="normal"
        value={form.name}
        onChange={(e) => onChange({ ...form, name: e.target.value })}
      />
      <TextField
        label="Venue"
        select
        slotProps={{
            select:{native:true}
        }}
        fullWidth
        margin="normal"
        value={form.venue}
        onChange={(e) => onChange({ ...form, venue: e.target.value })}
      >
        {venues.map((v) => (
          <option key={v} value={v}>
            {v}
          </option>
        ))}
      </TextField>
      <TextField
        label="Start Time"
        type="time"
        fullWidth
        margin="normal"
        value={form.start}
        onChange={(e) => onChange({ ...form, start: e.target.value })}
        slotProps={{
            inputLabel:{shrink:true}
        }}
      />
      <TextField
        label="End Time"
        type="time"
        fullWidth
        margin="normal"
        value={form.end}
        onChange={(e) => onChange({ ...form, end: e.target.value })}
        slotProps={{
            inputLabel:{shrink:true}
        }}
      />
    </DialogContent>
    <DialogActions>
      <Button onClick={onClose} color="error">Cancel</Button>
      <Button onClick={onSave} variant="contained" color="success" disabled={!form.name}>
        {editEvent ? "Update" : "Add"} Event
      </Button>
    </DialogActions>
  </Dialog>
);
