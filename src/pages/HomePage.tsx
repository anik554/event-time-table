import React, { useState } from "react";
import { Box, SpeedDial } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { useLocalStorage } from "../hooks/useLocalStorage";
import type { Event } from "../types";
import { Header } from "../components/Header";
import { Timetable } from "../components/timetable/Timetable";
import { EventDialog } from "../components/envent/EventDialog";
import { generateTimeSlots, timeToSlot } from "../utils/timeUtils";
import { generateWeekDays } from "../utils/dateUtils";
import { prepareEvent, updateEventList } from "../utils/eventUtils";
import { WeekTabs } from "../components/WeekTabs";
import { venues } from "../constants/venuesData";
import toast from "react-hot-toast";
import DeleteModal from "../components/envent/DeleteModal";
import { slotHeight } from "../constants/slotHeight";


const HomePage: React.FC = () => {
  const [selectedDay, setSelectedDay] = useState(0);
  const [events, setEvents] = useLocalStorage<Event[]>("timetable-events", []);

  const [open, setOpen] = useState(false);
  const [editEvent, setEditEvent] = useState<Event | null>(null);

  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleteEventId, setDeleteEventId] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const [form, setForm] = useState({
    name: "",
    venue: venues[0],
    start: "09:00",
    end: "10:00",
  });
  const weekDays = generateWeekDays();
  const timeSlots = generateTimeSlots();

  const handleOpen = (event?: Event) => {
    if (event) {
      setEditEvent(event);
      setForm({
        name: event.name,
        venue: event.venue,
        start: event.start,
        end: event.end,
      });
    } else {
      setEditEvent(null);
      setForm({ name: "", venue: venues[0], start: "09:00", end: "10:00" });
    }
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditEvent(null);
  };

  const handleSave = () => {
    if (!form.name || !form.start || !form.end) return;
    const newEvent = prepareEvent(form, selectedDay, editEvent);
    const updatedList = updateEventList(events, newEvent, editEvent);
    setEvents(updatedList);
    if (editEvent) {
      toast.success("Event Updated Successfully");
    } else {
      toast.success("New Event Created Successfully");
    }
    handleClose?.();
  };

  const openDeleteModal = (id: string) => {
    setDeleteEventId(id);
    setDeleteOpen(true);
  };

  const closeDeleteModal = () => {
    setDeleteOpen(false);
    setDeleteEventId(null);
  };

  const handleDelete = async () => {
    if (!deleteEventId) return;
    setIsDeleting(true);
    await new Promise((res) => setTimeout(res, 300));

    setEvents(events.filter((e) => e.id !== deleteEventId));
    setIsDeleting(false);
    closeDeleteModal();
    toast.success("Event Deleted Successfully");
  };


  return (
    <Box sx={{ display: "flex", flexDirection: "column" }}>
      <Header />
      <WeekTabs
        selectedDay={selectedDay}
        weekDays={weekDays}
        onChange={setSelectedDay}
      />
      <Box sx={{ p: 1, textAlign: "center" }}>
        <SpeedDial
          ariaLabel="Add Event"
          icon={<AddIcon />}
          direction="up"
          sx={{ position: "fixed", bottom: 16, right: 16, zIndex: 1000 }}
          onClick={() => handleOpen()}
        />
      </Box>

      <Timetable
        events={events}
        venues={venues}
        selectedDay={selectedDay}
        slotHeight={slotHeight}
        timeSlots={timeSlots}
        timeToSlot={timeToSlot}
        onEdit={handleOpen}
        onDelete={openDeleteModal}
      />

      <EventDialog
        open={open}
        form={form}
        venues={venues}
        editEvent={editEvent}
        onClose={handleClose}
        onChange={setForm}
        onSave={handleSave}
      />

      <DeleteModal
        open={deleteOpen}
        handleClose={closeDeleteModal}
        title="Confirm Delete"
        body="Are you sure you want to delete this event?"
        handleDelete={handleDelete}
        isLoading={isDeleting}
      />
    </Box>
  );
};

export default HomePage;
