export interface Notification {
  id: string;
  type: 'service-client' | 'colis' | 'system';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
}