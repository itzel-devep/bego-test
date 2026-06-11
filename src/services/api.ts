import axios from 'axios';
import type { Order, ApiOrder, ApiOrderDetail } from '../interfaces/Interface';

const API_BASE_URL = 'https://129bc152-6319-4e38-b755-534a4ee46195.mock.pstmn.io';

export const formatOrderFromApi = (apiOrder: ApiOrder): Order => {
  if (!apiOrder.order_number) throw new Error('Falta el número de orden.');
  if (!apiOrder._id) throw new Error('Falta el ID del pedido.');

  const pickupDest = apiOrder.destinations?.[0];
  const dropoffDest = apiOrder.destinations?.[1];

  if (!pickupDest || !pickupDest.address || !pickupDest.start_date) {
    throw new Error('Falta información del punto de recolección (pickup) en la API.');
  }
  if (!dropoffDest || !dropoffDest.address || !dropoffDest.start_date) {
    throw new Error('Falta información del punto de entrega (dropoff) en la API.');
  }

  const formatDate = (ts?: number) => {
    if (!ts) return '';
    return new Date(ts).toLocaleDateString('es-MX', { day: '2-digit', month: '2-digit', year: '2-digit' });
  };

  const formatTime = (ts?: number) => {
    if (!ts) return '';
    return new Date(ts).toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' });
  };

  return {
    id: apiOrder.order_number,
    reference: `Referencia ${apiOrder._id.substring(0, 5).toUpperCase()}`,
    type: apiOrder.type || 'FTL',
    status: apiOrder.status || 1,
    statusText: apiOrder.status_string || 'Assigned',
    startDate: apiOrder.start_date ? new Date(apiOrder.start_date).toISOString() : new Date().toISOString(),
    driver: {
      name: undefined,
      avatar: apiOrder.driver_thumbnail || undefined,
      phone: undefined,
      email: undefined
    },
    pickup: {
      address: pickupDest.address,
      date: formatDate(pickupDest.start_date),
      time: formatTime(pickupDest.start_date),
      statusText: (apiOrder.status ?? 0) >= 2 ? 'Accepted' : 'Assigned',
      phone: undefined,
      email: undefined
    },
    dropoff: {
      address: dropoffDest.address,
      date: formatDate(dropoffDest.start_date),
      time: formatTime(dropoffDest.start_date),
      statusText: (apiOrder.status ?? 0) >= 4 ? 'Completed' : 'On hold',
      phone: undefined,
      email: undefined
    },
    timeline: {
      created: (apiOrder.status ?? 0) >= 1,
      accepted: (apiOrder.status ?? 0) >= 2,
      pickupSetup: (apiOrder.status ?? 0) >= 3,
      pickupCompleted: (apiOrder.status ?? 0) >= 4
    }
  };
};

export const formatOrderDetailFromApi = (apiDetail: ApiOrderDetail): Order => {
  if (!apiDetail.order_number) throw new Error('Falta el número de orden en los detalles.');
  if (!apiDetail._id) throw new Error('Falta el ID del pedido en los detalles.');

  const pickupDest = apiDetail.destinations?.[0];
  const dropoffDest = apiDetail.destinations?.[1];

  if (!pickupDest || !pickupDest.address || !pickupDest.startDate) {
    throw new Error('Falta información del punto de recolección (pickup) en los detalles de la API.');
  }
  if (!dropoffDest || !dropoffDest.address || !dropoffDest.startDate) {
    throw new Error('Falta información del punto de entrega (dropoff) en los detalles de la API.');
  }

  const formatDate = (ts?: number) => {
    if (!ts) return '';
    return new Date(ts).toLocaleDateString('es-MX', { day: '2-digit', month: '2-digit', year: '2-digit' });
  };

  const formatTime = (ts?: number) => {
    if (!ts) return '';
    return new Date(ts).toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' });
  };

  return {
    id: apiDetail.order_number,
    reference: apiDetail.reference_number ? `Referencia ${apiDetail.reference_number}` : `Referencia ${apiDetail._id.substring(0, 5).toUpperCase()}`,
    type: apiDetail.cargo?.type === 'hazardous' ? 'FCL' : 'FTL',
    status: apiDetail.status || 1,
    statusText: apiDetail.status === 1 ? 'Assigned' : apiDetail.status === 3 ? 'In transit' : 'Completed',
    startDate: apiDetail.start_date ? new Date(apiDetail.start_date).toISOString() : new Date().toISOString(),
    driver: {
      name: apiDetail.driver?.nickname,
      avatar: apiDetail.driver?.thumbnail || undefined,
      phone: apiDetail.driver?.telephone,
      email: apiDetail.driver?.email
    },
    pickup: {
      address: pickupDest.address,
      date: formatDate(pickupDest.startDate),
      time: formatTime(pickupDest.startDate),
      statusText: (apiDetail.status ?? 0) >= 2 ? 'Accepted' : 'Assigned',
      phone: pickupDest.contact_info?.telephone,
      email: pickupDest.contact_info?.email
    },
    dropoff: {
      address: dropoffDest.address,
      date: formatDate(dropoffDest.startDate),
      time: formatTime(dropoffDest.startDate),
      statusText: (apiDetail.status ?? 0) >= 4 ? 'Completed' : 'On hold',
      phone: dropoffDest.contact_info?.telephone,
      email: dropoffDest.contact_info?.email
    },
    timeline: {
      created: (apiDetail.status ?? 0) >= 1,
      accepted: (apiDetail.status ?? 0) >= 2,
      pickupSetup: (apiDetail.status ?? 0) >= 3,
      pickupCompleted: (apiDetail.status ?? 0) >= 4
    }
  };
};

export const getUpcomingOrders = async (): Promise<Order[]> => {
  const response = await axios.get(`${API_BASE_URL}/orders/upcoming`);
  if (response.data && Array.isArray(response.data.result)) {
    return response.data.result.map(formatOrderFromApi);
  }
  throw new Error('Error en el servidor.');
};

export const getOrderDetail = async (orderId: string): Promise<Order> => {
  const response = await axios.get(`${API_BASE_URL}/orders`);
  if (response.data && response.data.result) {
    const detailResult = response.data.result;
    detailResult.order_number = orderId;
    return formatOrderDetailFromApi(detailResult);
  }
  throw new Error('No se encontró información para este pedido.');
};
