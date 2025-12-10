export interface Event {
  id: string;
  name: string;
  venue: string;
  start: string;
  end: string
  dayIndex: number;
}

export interface EventForm {
  name: string;
  venue: string;
  start: string;
  end: string;
}
