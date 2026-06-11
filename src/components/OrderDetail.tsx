import React, { useState } from 'react';
import { Header } from './Header';
import type { Order } from '../interfaces/Interface';
import './OrderDetail.css';

import truckIcon from '../assets/Truck.png';
import locationIcon from '../assets/Location.png';

interface OrderDetailProps {
  order: Order;
  onBack: () => void;
}

export const OrderDetail: React.FC<OrderDetailProps> = ({ order, onBack }) => {
  const [activeTab, setActiveTab] = useState<'pickup' | 'dropoff'>('pickup');
  const [isDetailsPanelOpen, setIsDetailsPanelOpen] = useState<boolean>(true);

  const activeDestinationDetails = activeTab === 'pickup' ? order.pickup : order.dropoff;

  const trackOrder = () => {
    if (order.status >= 3) {
      console.log('Track Order');
    }
  };

  return (
    <>
      <Header title="Cargo Details" onBack={onBack} />

      <div className="details-container">
        <div className="details-destinations-card">
          <div>
            <div className="details-ref">{order.reference}</div>
            <div className="details-order-num">
              <span className="details-order-label-text">Order</span> #{order.id}
            </div>
          </div>

          <div className="details-timeline-wrapper">
            <div
              className={`details-timeline-item clickable ${activeTab === 'pickup' ? 'active' : ''}`}
              onClick={() => setActiveTab('pickup')}
            >
              <div className={`details-icon-container ${activeTab === 'pickup' ? 'active' : ''}`}>
                <img
                  src={truckIcon}
                  alt="Truck"
                  className={`details-icon-img ${activeTab === 'pickup' ? 'active' : ''}`}
                />
              </div>

              <div className="details-info">
                <span className="label">Pickup</span>
                <span className="city">{order.pickup.address.split(',')[0]}</span>
                <span className="address">{order.pickup.address}</span>
                <span className="status-pill-wrapper">
                  <span className="status-dot completed"></span>
                  <span className="status-pill-text">{order.pickup.statusText}</span>
                </span>
              </div>
            </div>

            <div
              className={`details-timeline-item clickable ${activeTab === 'dropoff' ? 'active' : ''}`}
              onClick={() => setActiveTab('dropoff')}
            >
              <div className={`details-icon-container ${activeTab === 'dropoff' ? 'active' : ''}`}>
                <img
                  src={locationIcon}
                  alt="Location"
                  className={`details-icon-img ${activeTab === 'dropoff' ? 'active' : ''}`}
                />
              </div>

              <div className="details-info">
                <span className="label">Dropoff</span>
                <span className="city">{order.dropoff.address.split(',')[0]}</span>
                <span className="address">{order.dropoff.address}</span>
                <span className="status-pill-wrapper">
                  <span className="status-dot assigned"></span>
                  <span className="status-pill-text">{order.dropoff.statusText}</span>
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="driver-status-card">
          {order.driver.avatar ? (
            <div className="driver-avatar-container">
              <img
                src={order.driver.avatar}
                alt={order.driver.name || 'Conductor'}
                className="driver-avatar"
              />
            </div>
          ) : (
            <div className="driver-avatar-container">
              <div className="driver-avatar-placeholder">
                {order.driver.name?.charAt(0) || 'D'}
              </div>
            </div>
          )}

          <div className="time-stamp">10:30 PM</div>

          <div className="status-timeline">
            <div className={`timeline-item ${order.status >= 1 ? 'checked' : ''}`}>
              <div className="timeline-dot">✓</div>
              <span className="timeline-text">Created Order</span>
            </div>
            <div className={`timeline-item ${order.status >= 2 ? 'checked' : ''}`}>
              <div className="timeline-dot">✓</div>
              <span className="timeline-text">Accepted Order</span>
            </div>
            <div className={`timeline-item ${order.status >= 3 ? 'checked' : ''}`}>
              <div className="timeline-dot">✓</div>
              <span className="timeline-text">Pickup set up by {order.driver.name || 'Conductor'}</span>
            </div>
            <div className={`timeline-item ${order.status >= 4 ? 'checked' : ''}`}>
              <div className="timeline-dot">✓</div>
              <span className="timeline-text">Pickup Completed</span>
            </div>
          </div>

          <button
            className={`btn-track clickable ${order.status >= 3 ? 'active' : ''}`}
            disabled={order.status < 3}
            onClick={trackOrder}
          >
            Track Order
          </button>
        </div>

        <div className="expandable-panel">
          <div
            className="panel-header"
            onClick={() => setIsDetailsPanelOpen(!isDetailsPanelOpen)}
          >
            <span className="panel-title">
              {activeTab === 'pickup' ? 'Pickup Data' : 'Dropoff Data'}
            </span>
            <span className={`panel-chevron ${isDetailsPanelOpen ? 'rotated' : ''}`}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </span>
          </div>

          {isDetailsPanelOpen && (
            <div className="panel-content">
              <div className="info-item">
                <span className="info-value">{activeDestinationDetails.address}</span>
              </div>
              <div className="info-item">
                <span className="info-value">{activeDestinationDetails.date} • {activeDestinationDetails.time}</span>
              </div>
              <div className="info-item">
                <span className="info-value">{activeDestinationDetails.phone}</span>
              </div>
              <div className="info-item">
                <span className="info-value">{activeDestinationDetails.email}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};
