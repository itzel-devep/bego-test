import React from 'react';
import './Header.css';
import notificationIcon from '../assets/Notification.png';
import arrowLeftIcon from '../assets/ArrowLeft.png';


interface HeaderProps {
  title: string;
  onBack?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ title, onBack }) => {
  return (
    <header className="header">
      <button 
        className="header-btn clickable" 
        onClick={onBack} 
        aria-label="Volver"
      >
        <img src={arrowLeftIcon} alt="Volver" className="back-icon-img" />
      </button>

      <h1 className="header-title">{title}</h1>

      <button className="header-btn notification-icon clickable" aria-label="Notificaciones">
        <img src={notificationIcon} alt="Notificaciones" className="notification-icon-img" />
      </button>
    </header>
  );
};

