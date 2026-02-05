export interface Entity {
  id: string;
}

export enum RoomStatus {
  Disponible = 'Disponible',
  Ocupada = 'Ocupada',
  Sucia = 'Sucia',
  EnLimpieza = 'En Limpieza',
  Mantenimiento = 'Mantenimiento',
  Bloqueada = 'Bloqueada',
}

export interface Room extends Entity {
  number: string;
  type: 'Premium' | 'Ejecutiva' | 'Estandar';
  status: RoomStatus;
  pricePerNight: number;
  description: string; // e.g., "1 cama de 3 plazas", "2 camas de plaza y media"
  floor: number;
  // Dynamic fields from Supabase (Live Data)
  currentGuest?: string;
  checkIn?: string;
  checkOut?: string;
  totalAmount?: number;
  paidAmount?: number;
  pendingAmount?: number;
  isPaid?: boolean;
}


export interface Reservation extends Entity {
  guestName: string;
  checkInDate: string;

  checkOutDate: string;
  roomNumber: string;
  roomType: string;
  numberOfGuests: number;
  totalAmount: number;
}

export interface Event extends Entity {
  name: string;
  date: string;
  time: string;
  location: string;
  description: string;
}

export interface MenuItem extends Entity {
  name: string;
  description: string;
  price: number;
  category: string;
}

export enum StockStatus {
  Bueno = 'Bueno',
  Bajo = 'Bajo',
  Critico = 'Crítico',
}

export interface InventoryItem extends Entity {
  producto: string;
  departamento: string;
  stockActual: number;
  stockMinimo: number;
}


export enum TaskStatus {
  Pendiente = 'Pendiente',
  EnProgreso = 'En Progreso',
  Completado = 'Completado',
  Bloqueado = 'Bloqueado',
}

export enum TaskPriority {
  Alta = 'Alta',
  Media = 'Media',
  Baja = 'Baja',
}

export interface CleaningTask {
  id: string;
  idTarea: string;
  descripcionTarea: string;
  responsableId: string;
  fechaCreacion: string;
  fechaVencimiento: string;
  estado: TaskStatus;
  prioridad: TaskPriority;
  guiaPasoAPaso?: string;
  notificacionEnviada?: string;
  horaInicio?: string;
  nivelNotificacion?: string;
  idPlantillaOrigen?: string;
}


export interface Transaction extends Entity {
  date: string;
  description: string;
  amount: number;
  type: 'Income' | 'Expense';
  category: string;
}

export interface NavItem {
  name: string;
  path: string;
  subtitle?: string; // Subtitle for the dynamic header
  status?: string;
  badge?: number;
}

export enum EmployeeStatus {
  Disponible = 'Disponible',
  Ocupado = 'Ocupado',
  Ausente = 'Ausente',
}

export interface Employee {
  id: string;
  idEmpleado: string;
  nombreCompleto: string;
  emailCorporativo: string;
  idArea: string;
  chatidTelegram: string;
  cargo: string;
  estado: EmployeeStatus;
}


export interface Department {
  id: string;
  idArea: string;
  nombreArea: string;
  responsableId: string;
}



