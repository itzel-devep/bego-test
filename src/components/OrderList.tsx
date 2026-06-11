import React, { useState } from 'react';
import { Header } from './Header';
import { OrderCard } from './OrderCard';
import type { Order } from '../interfaces/Interface';
import './OrderList.css';



interface OrderListProps {
  orders: Order[];
  onSelectOrder: (orderId: string) => void;
  loading: boolean;
  error: string | null;
  loadingOrderId?: string | null;
}

export const OrderList: React.FC<OrderListProps> = ({ orders, onSelectOrder, loading, error, loadingOrderId }) => {
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredOrders = orders.filter((order) => {
    if (order.statusText === 'Completed') return false;

    if (searchQuery.trim() !== '') {
      return order.id.toLowerCase().includes(searchQuery.toLowerCase());
    }

    return true;
  });

  return (
    <>
      <Header title="Cargo Orders" />

      <div className="tabs-container">
        <button className="tab-btn active">
          <span className="tab-text active">Upcoming</span>
        </button>
        <button className="tab-btn" style={{ cursor: 'default' }}>
          <span className="tab-text">Completed</span>
        </button>
        <button className="tab-btn" style={{ cursor: 'default' }}>
          <span className="tab-text">Past</span>
        </button>
      </div>

      <div className="search-container">
        <div className="search-wrapper">
          <div className="search-icon-container">
            <svg className="search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </div>
          <input
            type="text"
            className="search-input"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="orders-list">
        {loading ? (
          <div className="empty-list">Cargando...</div>
        ) : error ? (
          <div className="empty-list" style={{ color: '#ef4444' }}>{error}</div>
        ) : filteredOrders.length > 0 ? (
          filteredOrders.map((order) => (
            <OrderCard
              key={order.id}
              order={order}
              onSelect={onSelectOrder}
              isLoading={loadingOrderId === order.id}
            />
          ))
        ) : (
          <div className="empty-list">No se encontraron órdenes.</div>
        )}
      </div>
    </>
  );
};

