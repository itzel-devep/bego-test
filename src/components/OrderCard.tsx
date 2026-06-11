import React, { useState, useEffect } from 'react';
import type { Order } from '../interfaces/Interface';
import './OrderCard.css';

import truckIcon from '../assets/Truck.png';
import locationIcon from '../assets/Location.png';
import iconFcl from '../assets/IconFCL.png';
import iconFtl from '../assets/IconFTL.png';
import eyeIcon from '../assets/Eye.png';

interface OrderCardProps {
  order: Order;
  onSelect: (orderId: string) => void;
  isLoading?: boolean;
}

export const OrderCard: React.FC<OrderCardProps> = ({ order, onSelect, isLoading }) => {
  const [timeLeft, setTimeLeft] = useState<string>('');
  const [isExpired, setIsExpired] = useState<boolean>(false);

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = +new Date(order.startDate) - +new Date();
      if (difference <= 0) {
        setTimeLeft('00:00:00');
        setIsExpired(true);
        return;
      }

      const hours = Math.floor(difference / (1000 * 60 * 60));
      const minutes = Math.floor((difference / 1000 / 60) % 60);
      const seconds = Math.floor((difference / 1000) % 60);

      const formatTwoDigits = (num: number) => String(num).padStart(2, '0');
      setTimeLeft(`${formatTwoDigits(hours)}:${formatTwoDigits(minutes)}:${formatTwoDigits(seconds)}`);
      setIsExpired(false);
    };

    calculateTimeLeft();
    const interval = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(interval);
  }, [order.startDate]);

  const handleNavigateClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    console.log('Navegar');
  };

  return (
    <div className="order-group">
      <div className="order-number-label">
        <span className="order-label-text">Order</span> #{order.id}
      </div>
      <div className="order-card">
        <div className="order-card-header">
          <div className="card-title">
            <img
              src={order.type === 'FCL' ? iconFcl : iconFtl}
              alt={order.type}
              className={`card-header-icon ${order.type.toLowerCase()}`}
            />
            <span>{order.type}</span>
          </div>

          <div className="status-badge">
            <span className={`status-dot ${order.statusText.toLowerCase().replace(' ', '-')}`}></span>
            <span>{order.statusText}</span>
          </div>
        </div>

        <div className="route-timeline">
          <div className="route-step">
            <img src={truckIcon} alt="Truck" className="route-icon-img pickup-img" />
            <div className="route-info">
              <span className="route-label">Pickup</span>
              <span className="route-city">{order.pickup.address.split(',')[0]}</span>
              <span className="route-address">{order.pickup.address}</span>
            </div>
            <div className="route-time-info">
              <span className="route-date">{order.pickup.date}</span>
              <span className="route-time">{order.pickup.time}</span>
            </div>
          </div>

          <div className="route-step">
            <img src={locationIcon} alt="Location" className="route-icon-img dropoff-img" />
            <div className="route-info">
              <span className="route-label">Dropoff</span>
              <span className="route-city">{order.dropoff.address.split(',')[0]}</span>
              <span className="route-address">{order.dropoff.address}</span>
            </div>
            <div className="route-time-info">
              <span className="route-date">{order.dropoff.date}</span>
              <span className="route-time">{order.dropoff.time}</span>
            </div>
          </div>
        </div>

        <div className="order-card-footer">
          <div>
            {!isExpired ? (
              <button className="btn-primary" disabled style={{ backgroundColor: '#282828', color: '#888888' }}>
                Start pickup in <span className="timer-countdown">{timeLeft}</span>
              </button>
            ) : (
              <button className="btn-primary clickable" onClick={handleNavigateClick}>
                Its time for pickup
              </button>
            )}
          </div>

          <button className="btn-primary clickable" onClick={() => onSelect(order.id)} disabled={isLoading}>
            {isLoading ? (
              <>
                Cargando...
                <div className="spinner-mini" />
              </>
            ) : (
              <>
                Resume
                <img src={eyeIcon} alt="Resume" className="resume-icon-img" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
