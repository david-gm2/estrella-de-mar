import { useApp } from '../context/AppContext';
import { useEffect } from 'react';
import '../styles/Notification.css';

const Notification = () => {
  const { state, actions } = useApp();
  const { showNotification, notificationMessage, notificationType } = state;

  useEffect(() => {
    if (!showNotification) return;

    const timer = setTimeout(() => {
      actions.hideNotification();
    }, 4000);

    return () => clearTimeout(timer);
  }, [showNotification, actions]);

  if (!showNotification) return null;

  return (
    <div
      className={`notification ${notificationType}`}
      onClick={actions.hideNotification}
      role="alert"
      aria-live="polite"
    >
  <span className="notification-icon">
  {notificationType === 'success' ? '✅' 
  : notificationType === 'error' ? '❌' 
  : notificationType === 'warning' ? '⚠️' 
  : 'ℹ️'}
</span>

      <span className="notification-message">{notificationMessage}</span>
      
      <button
        onClick={actions.hideNotification}
        className="notification-close"
        aria-label="Cerrar notificación"
      >
        ×
      </button>
    </div>
  );
};

export default Notification; 