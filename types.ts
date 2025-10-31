
export interface Service {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export interface ChatMessage {
  sender: 'user' | 'bot';
  text: string;
}

export interface Appointment {
  id: string;
  service: string;
  date: string;
  time: string;
  status: 'Pending' | 'In Progress' | 'Completed';
}
