import { create } from 'zustand';

export interface TicketType {
  id: string;
  name: string;
  price: number;
  description: string;
  validity: string; // e.g., "1 Day", "30 Days"
}

export interface Ticket {
  id: string;
  userId: string;
  typeId: string;
  purchaseDate: string;
  session: 'Morning' | 'Afternoon' | 'Evening';
  status: 'active' | 'used' | 'expired';
  qrCode: string;
}

interface TicketState {
  ticketTypes: TicketType[];
  userTickets: Ticket[];
  addTicket: (ticket: Ticket) => void;
  useTicket: (ticketId: string) => void;
  setTicketTypes: (types: TicketType[]) => void;
}

// Mock Data
const initialTicketTypes: TicketType[] = [
  { id: '1', name: '单次入场券', price: 30, description: '单次进入泳池，包含更衣柜使用。', validity: '1天' },
  { id: '2', name: '季度畅游卡', price: 600, description: '季度内无限次畅游。', validity: '3个月' },
  { id: '3', name: '年度会员卡', price: 2000, description: '全年无限次畅游，包含专属储物柜。', validity: '1年' },
];

export const useTicketStore = create<TicketState>((set) => ({
  ticketTypes: initialTicketTypes,
  userTickets: [],
  addTicket: (ticket) => set((state) => ({ userTickets: [...state.userTickets, ticket] })),
  useTicket: (ticketId) => set((state) => ({
    userTickets: state.userTickets.map((t) => 
      t.id === ticketId ? { ...t, status: 'used' } : t
    )
  })),
  setTicketTypes: (types) => set({ ticketTypes: types }),
}));
