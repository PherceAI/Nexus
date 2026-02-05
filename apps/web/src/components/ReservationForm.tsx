import React, { useState, useEffect } from 'react';
import { Reservation } from '@/types';
import { Input } from "@/components/ui/input";
import Select from "@/components/ui-legacy/Select";
import { Button } from "@/components/ui/button";

interface ReservationFormProps {
  reservation: Partial<Reservation> | null;
  onSave: (reservation: Partial<Reservation>) => void;
  onCancel: () => void;
}

const ReservationForm: React.FC<ReservationFormProps> = ({ reservation, onSave, onCancel }) => {
  const [formData, setFormData] = useState<Partial<Reservation>>(reservation || {});

  useEffect(() => {
    setFormData(reservation || {});
  }, [reservation]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    const isNumeric = ['numberOfGuests', 'totalAmount'].includes(name);
    setFormData(prev => ({ ...prev, [name]: isNumeric ? Number(value) : value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input label="Nombre del Huésped" name="guestName" id="guestName" value={formData.guestName || ''} onChange={handleChange} required />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input label="Fecha de Check-in" type="date" name="checkInDate" id="checkInDate" value={formData.checkInDate || ''} onChange={handleChange} required />
        <Input label="Fecha de Check-out" type="date" name="checkOutDate" id="checkOutDate" value={formData.checkOutDate || ''} onChange={handleChange} required />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input label="Número de Habitación" name="roomNumber" id="roomNumber" value={formData.roomNumber || ''} onChange={handleChange} required />
        <Select label="Tipo de Habitación" name="roomType" id="roomType" value={formData.roomType || ''} onChange={handleChange} required>
          <option value="">Seleccionar Tipo</option>
          <option value="Standard King">Standard King</option>
          <option value="Deluxe Queen">Deluxe Queen</option>
          <option value="Suite">Suite</option>
          <option value="Family Room">Family Room</option>
        </Select>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input label="Número de Huéspedes" type="number" name="numberOfGuests" id="numberOfGuests" min="1" value={formData.numberOfGuests || 1} onChange={handleChange} required />
        <Input label="Monto Total ($)" type="number" name="totalAmount" id="totalAmount" min="0" step="0.01" value={formData.totalAmount || 0} onChange={handleChange} required />
      </div>
      <div className="flex justify-end space-x-3 pt-4">
        <Button type="button" variant="secondary" onClick={onCancel}>Cancelar</Button>
        <Button type="submit">Guardar Reserva</Button>
      </div>
    </form>
  );
};

export default ReservationForm;





