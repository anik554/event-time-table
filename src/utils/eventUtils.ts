import type { Event, EventForm } from "../types";

export const prepareEvent = (
  form: EventForm,
  selectedDay: number,
  editEvent?: Event | null
): Event => {
  return {
    id: editEvent?.id || Date.now().toString(),
    name: form.name,
    venue: form.venue,
    start: form.start,
    end: form.end,
    dayIndex: selectedDay,
  };
};

export const updateEventList = (
  events: Event[],
  updatedEvent: Event,
  editEvent?: Event | null
) => {
  if (editEvent) {
    return events.map((e) => (e.id === editEvent.id ? updatedEvent : e));
  }
  return [...events, updatedEvent];
};
