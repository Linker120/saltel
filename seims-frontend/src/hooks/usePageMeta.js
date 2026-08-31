import { useLocation } from 'react-router-dom'

const META = {
  '/dashboard':       { title: 'Dashboard',       subtitle: 'Monitor equipment, IoT devices, maintenance activities and operational alerts.' },
  '/equipment':       { title: 'Equipment',        subtitle: 'Manage all physical equipment assets.' },
  '/categories':      { title: 'Equipment Categories', subtitle: 'Organise equipment by category.' },
  '/locations':       { title: 'Locations',        subtitle: 'Manage physical locations of equipment.' },
  '/iot-devices':     { title: 'IoT Devices',      subtitle: 'Monitor connected IoT devices and their status.' },
  '/sensors':         { title: 'Sensors',          subtitle: 'Manage sensors attached to IoT devices.' },
  '/sensor-readings': { title: 'Sensor Readings',  subtitle: 'View real-time and historical sensor data.' },
  '/maintenance':     { title: 'Maintenance',      subtitle: 'Schedule and track equipment maintenance.' },
  '/incidents':       { title: 'Incidents',        subtitle: 'Report and manage equipment incidents.' },
  '/alerts':          { title: 'Alerts',           subtitle: 'Monitor and respond to system alerts.' },
  '/technicians':     { title: 'Technicians',      subtitle: 'Manage technician staff and assignments.' },
  '/reports':         { title: 'Reports',          subtitle: 'Analyse system data and generate reports.' },
  '/settings':        { title: 'Settings',         subtitle: 'Application configuration and preferences.' },
}

export function usePageMeta() {
  const { pathname } = useLocation()
  return META[pathname] || { title: 'SALTEL SEIMS', subtitle: '' }
}
