import { Reservation, Room, RoomStatus, MenuItem, Event, InventoryItem, CleaningTask, Transaction, TaskStatus, TaskPriority } from '@/types';

export const initialReservations: Reservation[] = [
  { id: '1', guestName: 'Alice Wonderland', checkInDate: '2024-08-01', checkOutDate: '2024-08-05', roomNumber: '101', roomType: 'Deluxe Queen', numberOfGuests: 2, totalAmount: 800 },
  { id: '2', guestName: 'Bob The Builder', checkInDate: '2024-08-03', checkOutDate: '2024-08-07', roomNumber: '205', roomType: 'Standard King', numberOfGuests: 1, totalAmount: 600 },
  { id: '3', guestName: 'Charlie Brown', checkInDate: '2024-08-10', checkOutDate: '2024-08-12', roomNumber: '302', roomType: 'Suite', numberOfGuests: 3, totalAmount: 1200 },
];

const rawRoomData: { number: string; type: 'Premium' | 'Ejecutiva' | 'Estandar'; description: string; floor: number }[] = [
  { number: '1001', type: 'Premium', description: '1 cama tres plazas', floor: 10 },
  { number: '1002', type: 'Premium', description: '1 cama tres plazas', floor: 10 },
  { number: '1003', type: 'Premium', description: '1 cama mas sofa', floor: 10 },
  { number: '1004', type: 'Premium', description: '1 cama mas sofa', floor: 10 },
  { number: '1005', type: 'Premium', description: '1 cama mas sofa', floor: 10 },
  { number: '1006', type: 'Premium', description: '1 cama mas sofa', floor: 10 },
  { number: '1007', type: 'Premium', description: '3 camas mas sofa', floor: 10 },
  { number: '1008', type: 'Premium', description: '3 camas mas sofa', floor: 10 },
  { number: '101', type: 'Estandar', description: '1 cama de 3 plazas', floor: 1 },
  { number: '102', type: 'Estandar', description: '2 camas de plaza y media', floor: 1 },
  { number: '103', type: 'Estandar', description: '2 camas de plaza y media', floor: 1 },
  { number: '104', type: 'Estandar', description: '2 camas de plaza y media', floor: 1 },
  { number: '105', type: 'Estandar', description: '2 camas de plaza y media', floor: 1 },
  { number: '106', type: 'Estandar', description: '2 camas de plaza y media', floor: 1 },
  { number: '107', type: 'Estandar', description: '2 camas de plaza y media', floor: 1 },
  { number: '108', type: 'Estandar', description: '2 camas de plaza y media', floor: 1 },
  { number: '201', type: 'Estandar', description: '2 camas de plaza y media', floor: 2 },
  { number: '202', type: 'Estandar', description: '2 camas de plaza y media', floor: 2 },
  { number: '203', type: 'Estandar', description: '2 camas de plaza y media', floor: 2 },
  { number: '204', type: 'Estandar', description: '1 cama de 2 plazas y una cama de plaza y media', floor: 2 },
  { number: '205', type: 'Estandar', description: '1 cama de 2 plazas y una cama de plaza y media', floor: 2 },
  { number: '206', type: 'Estandar', description: '1 cama de 2 plazas y una cama de plaza y media', floor: 2 },
  { number: '207', type: 'Estandar', description: '1 cama de 2 plazas y una cama de plaza y media', floor: 2 },
  { number: '208', type: 'Estandar', description: '1 cama de 2 plazas y una cama de plaza y media', floor: 2 },
  { number: '223', type: 'Estandar', description: '3 camas de plaza y media', floor: 2 },
  { number: '225', type: 'Estandar', description: '5 camas de plaza y media', floor: 2 },
  { number: '301', type: 'Estandar', description: '1 cama de 2 plazas y una cama de plaza y media', floor: 3 },
  { number: '302', type: 'Estandar', description: '1 cama de 2 plazas y una cama de plaza y media', floor: 3 },
  { number: '303', type: 'Estandar', description: '1 cama de 2 plazas y una cama de plaza y media', floor: 3 },
  { number: '304', type: 'Estandar', description: '1 cama de 2 plazas y una cama de plaza y media', floor: 3 },
  { number: '305', type: 'Estandar', description: '1 cama de 2 plazas y una cama de plaza y media', floor: 3 },
  { number: '306', type: 'Estandar', description: '1 cama de 2 plazas y una cama de plaza y media', floor: 3 },
  { number: '307', type: 'Estandar', description: '1 cama de 2 plazas y una cama de plaza y media', floor: 3 },
  { number: '308', type: 'Estandar', description: '1 cama de 2 plazas y una cama de plaza y media', floor: 3 },
  { number: '401', type: 'Ejecutiva', description: '1 cama de 2 plazas y una cama de plaza y media', floor: 4 },
  { number: '402', type: 'Ejecutiva', description: '1 cama de 2 plazas y una cama de plaza y media', floor: 4 },
  { number: '403', type: 'Ejecutiva', description: '1 cama de 2 plazas y una cama de plaza y media', floor: 4 },
  { number: '404', type: 'Ejecutiva', description: '1 cama de 2 plazas y una cama de plaza y media', floor: 4 },
  { number: '405', type: 'Ejecutiva', description: '1 cama de 2 plazas y una cama de plaza y media', floor: 4 },
  { number: '406', type: 'Ejecutiva', description: '1 cama de 2 plazas y una cama de plaza y media', floor: 4 },
  { number: '407', type: 'Ejecutiva', description: '1 cama de 2 plazas y una cama de plaza y media', floor: 4 },
  { number: '408', type: 'Ejecutiva', description: '1 cama de 2 plazas y una cama de plaza y media', floor: 4 },
  { number: '501', type: 'Ejecutiva', description: '1 cama de 2 plazas y una cama de plaza y media', floor: 5 },
  { number: '502', type: 'Ejecutiva', description: '1 cama de 2 plazas y una cama de plaza y media', floor: 5 },
  { number: '503', 'type': 'Ejecutiva', 'description': '1 cama de 2 plazas mas sofa', floor: 5 },
  { number: '504', type: 'Ejecutiva', description: '1 cama de 2 plazas y una cama de plaza y media', floor: 5 },
  { number: '505', type: 'Ejecutiva', description: '1 cama de 2 plazas y una cama de plaza y media', floor: 5 },
  { number: '506', type: 'Ejecutiva', description: '1 cama de 2 plazas y una cama de plaza y media', floor: 5 },
  { number: '507', type: 'Ejecutiva', description: '1 cama de 2 plazas y una cama de plaza y media', floor: 5 },
  { number: '508', type: 'Ejecutiva', description: '1 cama de 2 plazas y una cama de plaza y media', floor: 5 },
  { number: '602', type: 'Ejecutiva', description: '1 cama de 2 plazas y una cama de plaza y media', floor: 6 },
  { number: '603', type: 'Ejecutiva', description: '1 cama de 2 plazas y una cama de plaza y media', floor: 6 },
  { number: '604', type: 'Ejecutiva', description: '1 cama de 2 plazas mas sofa', floor: 6 },
  { number: '605', type: 'Ejecutiva', description: '1 cama de 2 plazas y una cama de plaza y media', floor: 6 },
  { number: '606', type: 'Ejecutiva', description: '1 cama de 2 plazas y una cama de plaza y media', floor: 6 },
  { number: '607', type: 'Ejecutiva', description: '1 cama de 2 plazas y una cama de plaza y media', floor: 6 },
  { number: '608', type: 'Ejecutiva', description: '1 cama de 2 plazas y una cama de plaza y media', floor: 6 },
  { number: '701', type: 'Premium', description: '1 cama de 3 plazas', floor: 7 },
  { number: '702', type: 'Premium', description: '1 cama de 3 plazas', floor: 7 },
  { number: '703', type: 'Premium', description: '1 cama de 2 plazas mas sofa', floor: 7 },
  { number: '704', type: 'Premium', description: '1 cama de 2 plazas mas sofa', floor: 7 },
  { number: '705', type: 'Premium', description: '1 cama de 2 plazas mas sofa', floor: 7 },
  { number: '706', type: 'Premium', description: '1 cama de 2 plazas mas sofa', floor: 7 },
  { number: '707', type: 'Premium', description: '1 cama de 2 plazas mas sofa', floor: 7 },
  { number: '708', type: 'Premium', description: '1 cama de 2 plazas mas sofa', floor: 7 },
  { number: '801', type: 'Premium', description: '1 cama de 3 plazas', floor: 8 },
  { number: '802', type: 'Premium', description: '1 cama de 3 plazas', floor: 8 },
  { number: '803', type: 'Premium', description: '2 camas de 2 plazas', floor: 8 },
  { number: '804', type: 'Premium', description: '2 camas de 2 plazas', floor: 8 },
  { number: '805', type: 'Premium', description: '2 camas de 2 plazas', floor: 8 },
  { number: '806', type: 'Premium', description: '2 camas de 2 plazas', floor: 8 },
  { number: '807', type: 'Premium', description: '2 camas de 2 plazas', floor: 8 },
  { number: '808', type: 'Premium', description: '1 cama de 2 plazas mas sofa', floor: 8 },
  { number: '901', type: 'Premium', description: '1 cama de 3 plazas', floor: 9 },
  { number: '902', type: 'Premium', description: '1 cama de 3 plazas', floor: 9 },
  { number: '903', type: 'Premium', description: '1 cama de 2 plazas mas sofa', floor: 9 },
  { number: '904', type: 'Premium', description: '1 cama de 2 plazas mas sofa', floor: 9 },
  { number: '905', type: 'Premium', description: '1 cama de 2 plazas mas sofa', floor: 9 },
  { number: '906', type: 'Premium', description: '1 cama de 2 plazas mas sofa', floor: 9 },
  { number: '907', type: 'Premium', description: '1 cama de 2 plazas mas sofa', floor: 9 },
  { number: '908', type: 'Premium', description: '1 cama de 2 plazas mas sofa', floor: 9 },
];

const statuses = Object.values(RoomStatus);

export const initialRooms: Room[] = rawRoomData.map((room, index) => {
  let pricePerNight = 80;
  if (room.type === 'Ejecutiva') pricePerNight = 120;
  if (room.type === 'Premium') pricePerNight = 180;

  return {
    ...room,
    id: `R${room.number}`,
    status: statuses[Math.floor(Math.random() * statuses.length)],
    pricePerNight,
  };
});


export const initialMenuItems: MenuItem[] = [
  { id: 'M1', name: 'Club Sandwich', description: 'Classic triple-decker sandwich.', price: 15.50, category: 'Lunch' },
  { id: 'M2', name: 'Caesar Salad', description: 'Crisp romaine lettuce, parmesan cheese.', price: 12.00, category: 'Appetizer' },
  { id: 'M3', name: 'Steak Frites', description: 'Grilled sirloin with french fries.', price: 28.00, category: 'Dinner' },
];

export const initialEvents: Event[] = [
  { id: 'E1', name: 'Summer Jazz Night', date: '2024-08-15', time: '19:00', location: 'Hotel Lounge', description: 'Live jazz music performance.' },
  { id: 'E2', name: 'Tech Conference Mixer', date: '2024-09-05', time: '18:00', location: 'Grand Ballroom', description: 'Networking event for attendees.' },
];

export const initialInventory: InventoryItem[] = [
  { id: 'I1', producto: 'Shampoo Bottles (Small)', stockActual: 250, stockMinimo: 50, departamento: 'Amenities' },
  { id: 'I2', producto: 'Bath Towels', stockActual: 50, stockMinimo: 20, departamento: 'Linens' },
  { id: 'I3', producto: 'Coffee Pods', stockActual: 1000, stockMinimo: 200, departamento: 'F&B Supplies' },
];

export const initialCleaningTasks: CleaningTask[] = [
  { id: 'C1', idTarea: 'T-001', descripcionTarea: 'Limpieza profunda de la suite presidencial', responsableId: 'E-001', fechaCreacion: '2024-08-01', fechaVencimiento: '2024-08-02', estado: TaskStatus.Pendiente, prioridad: TaskPriority.Alta },
  { id: 'C2', idTarea: 'T-002', descripcionTarea: 'Revisión de minibar habitación 205', responsableId: 'E-002', fechaCreacion: '2024-08-01', fechaVencimiento: '2024-08-01', estado: TaskStatus.EnProgreso, prioridad: TaskPriority.Media },
  { id: 'C3', idTarea: 'T-003', descripcionTarea: 'Cambio de sábanas habitación 301', responsableId: 'E-003', fechaCreacion: '2024-08-01', fechaVencimiento: '2024-08-01', estado: TaskStatus.Completado, prioridad: TaskPriority.Baja },
];

export const initialTransactions: Transaction[] = [
  { id: 'T1', date: '2024-07-28', description: 'Room 101 - Guest Payment', amount: 200.00, type: 'Income', category: 'Room Revenue' },
  { id: 'T2', date: '2024-07-28', description: 'Restaurant - Dinner Service', amount: 85.50, type: 'Income', category: 'F&B Revenue' },
  { id: 'T3', date: '2024-07-27', description: 'Linen Supply Invoice', amount: -150.00, type: 'Expense', category: 'Operational Costs' },
  { id: 'T4', date: '2024-07-26', description: 'Utility Bill - Electricity', amount: -320.75, type: 'Expense', category: 'Utilities' },
];




