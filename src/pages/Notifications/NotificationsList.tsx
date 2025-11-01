import { useState, useEffect } from 'react';
import { Bell, Package, Headphones, X } from 'lucide-react';
import { Notification } from '@/types/notification';
import { notificationService } from '@/Services/notificationService';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import { useNavigate } from 'react-router-dom';

export const NotificationsList = () => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadNotifications();
  }, []);

  const loadNotifications = async () => {
    setLoading(true);
    const data = await notificationService.getNotifications();
    setNotifications(data);
    setLoading(false);
  };

  const handleMarkAsRead = async (id: string) => {
    const success = await notificationService.markAsRead(id);
    if (success) {
      setNotifications(notifications.map(notif => 
        notif.id === id ? {...notif, read: true} : notif
      ));
    }
  };

  const handleOpenNotification = (notif: Notification) => {
    // Navigue vers la page de détail selon le type
    if (notif.type === 'colis') {
      navigate(`/notifications/colis/${notif.id}`);
    } else if (notif.type === 'service-client') {
      navigate(`/notifications/service-client/${notif.id}`);
    } else {
      navigate(`/notifications/${notif.id}`);
    }
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'service-client':
        return <Headphones className="h-5 w-5 text-blue-500" />;
      case 'colis':
        return <Package className="h-5 w-5 text-green-500" />;
      default:
        return <Bell className="h-5 w-5 text-orange-500" />;
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500" />
      </div>
    );
  }

  // Séparation des notifications lues/non lues
  const unread = notifications.filter(n => !n.read);
  const read = notifications.filter(n => n.read);

  return (
    <div className="w-full max-w-3xl bg-white rounded-lg shadow-lg overflow-hidden mx-auto">
      <div className="p-4 bg-orange-500 text-white flex items-center justify-between">
        <h2 className="text-lg font-semibold">Notifications ({notifications.length})</h2>
        <button onClick={loadNotifications}>
          <Bell className="h-5 w-5" />
        </button>
      </div>
      <div className="p-6">
        <div className="mb-6">
          <h3 className="font-bold text-gray-700 mb-2">Non lue</h3>
          {unread.length === 0 ? (
            <div className="text-gray-400 text-sm">Aucune notification non lue</div>
          ) : (
            unread.map(notif => (
              <div 
                key={notif.id}
                className="flex items-start gap-3 p-4 rounded-lg bg-orange-50 mb-2 hover:bg-orange-100 transition cursor-pointer"
                onClick={() => handleOpenNotification(notif)}
              >
                {getIcon(notif.type)}
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-gray-900">{notif.title}</span>
                    <span className="text-xs text-gray-500">
                      {format(new Date(notif.timestamp), 'HH:mm', {locale: fr})}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mt-1 truncate">{notif.message}</p>
                </div>
                <button 
                  onClick={e => {e.stopPropagation(); handleMarkAsRead(notif.id);}}
                  className="text-gray-400 hover:text-gray-600"
                  title="Marquer comme lue"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ))
          )}
        </div>
        <div>
          <h3 className="font-bold text-gray-700 mb-2">Lue</h3>
          {read.length === 0 ? (
            <div className="text-gray-400 text-sm">Aucune notification lue</div>
          ) : (
            read.map(notif => (
              <div 
                key={notif.id}
                className="flex items-start gap-3 p-4 rounded-lg bg-gray-50 mb-2 hover:bg-gray-100 transition cursor-pointer"
                onClick={() => handleOpenNotification(notif)}
              >
                {getIcon(notif.type)}
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-gray-500">{notif.title}</span>
                    <span className="text-xs text-gray-400">
                      {format(new Date(notif.timestamp), 'HH:mm', {locale: fr})}
                    </span>
                  </div>
                  <p className="text-sm text-gray-400 mt-1 truncate">{notif.message}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};