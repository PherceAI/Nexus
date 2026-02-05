import React, { useState, useEffect } from 'react';
import { Event } from '@/types';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface EventFormProps {
  event: Partial<Event> | null;
  onSave: (event: Partial<Event>) => void;
  onCancel: () => void;
}

const EventForm: React.FC<EventFormProps> = ({ event, onSave, onCancel }) => {
  const [formData, setFormData] = useState<Partial<Event>>(event || {});

  useEffect(() => {
    setFormData(event || {});
  }, [event]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input label="Nombre del Evento" name="name" id="name" value={formData.name || ''} onChange={handleChange} required />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input label="Fecha" type="date" name="date" id="date" value={formData.date || ''} onChange={handleChange} required />
        <Input label="Hora" type="time" name="time" id="time" value={formData.time || ''} onChange={handleChange} required />
      </div>
      <Input label="Ubicación" name="location" id="location" value={formData.location || ''} onChange={handleChange} required />
      <div>
        <label htmlFor="description" className="block text-sm font-medium text-slate-700 mb-1">Descripción</label>
        <textarea name="description" id="description" rows={3} value={formData.description || ''} onChange={handleChange} className="block w-full px-3 py-2 border border-slate-300/70 rounded-lg shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm transition" />
      </div>
      <div className="flex justify-end space-x-3 pt-4">
        <Button type="button" variant="secondary" onClick={onCancel}>Cancelar</Button>
        <Button type="submit">Guardar Evento</Button>
      </div>
    </form>
  );
};

export default EventForm;





