export interface Driver {
  name?: string;
  avatar?: string;
  phone?: string;
  email?: string;
}

export interface Destination {
  address: string;
  date: string;
  time: string;
  statusText: string;
  phone?: string;
  email?: string;
}

export interface Order {
  id: string;
  reference: string;
  type: "FCL" | "FTL";
  status: number;
  statusText: string;
  startDate: string;
  driver: Driver;
  pickup: Destination;
  dropoff: Destination;
  timeline: {
    created: boolean;
    accepted: boolean;
    pickupSetup: boolean;
    pickupCompleted: boolean;
  };
}

export interface ApiDestination {
  address?: string;
  start_date?: number;
  startDate?: number;
  contact_info?: {
    telephone?: string;
    email?: string;
  };
}

export interface ApiOrder {
  _id: string;
  order_number: string;
  type?: "FCL" | "FTL";
  status?: number;
  status_string?: string;
  start_date?: string | number;
  driver_thumbnail?: string;
  destinations?: ApiDestination[];
}

export interface ApiOrderDetail {
  _id: string;
  order_number: string;
  reference_number?: string;
  status?: number;
  start_date?: string | number;
  cargo?: {
    type?: string;
  };
  driver?: {
    nickname?: string;
    thumbnail?: string;
    telephone?: string;
    email?: string;
  };
  destinations?: ApiDestination[];
}
