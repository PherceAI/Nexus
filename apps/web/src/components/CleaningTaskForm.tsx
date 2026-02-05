import React, { useState } from 'react';
import { CleaningTask, TaskPriority } from '@/types';
import { Input } from "@/components/ui/input";
import Select from "@/components/ui-legacy/Select";
import { Button } from "@/components/ui/button";

interface CleaningTaskFormProps {
  onSave: (task: Partial<CleaningTask>) => void;
  onCancel: () => void;
  isSaving: boolean;
}

const CleaningTaskForm: React.FC<CleaningTaskFormProps> = ({ onSave, onCancel, isSaving }) => {
  const [formData, setFormData] = useState<Partial<CleaningTask>>({
    descripcionTarea: '',
    responsableId: '',
    prioridad: TaskPriority.Media,
    fechaVencimiento: new Date().toISOString().split('T')[0], // Default to today
    guiaPasoAPaso: '',
    horaInicio: '09:00', // Default start time
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input label="Descripción de la Tarea" name="descripcionTarea" id="descripcionTarea" value={formData.descripcionTarea || ''} onChange={handleChange} required />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input label="ID Responsable" name="responsableId" id="responsableId" placeholder="Ej: E-001" value={formData.responsableId || ''} onChange={handleChange} required />
        <Select label="Prioridad" name="prioridad" id="prioridad" value={formData.prioridad || ''} onChange={handleChange} required>
          {Object.values(TaskPriority).map(p => <option key={p} value={p}>{p}</option>)}
        </Select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input label="Fecha de Vencimiento" type="date" name="fechaVencimiento" id="fechaVencimiento" value={formData.fechaVencimiento || ''} onChange={handleChange} required />
        <Input label="Hora de Inicio" type="time" name="horaInicio" id="horaInicio" value={formData.horaInicio || ''} onChange={handleChange} required />
      </div>

      <div>
        <label htmlFor="guiaPasoAPaso" className="block text-sm font-medium text-slate-700 mb-1">Guía Paso a Paso (Opcional)</label>
        <textarea name="guiaPasoAPaso" id="guiaPasoAPaso" rows={3} value={formData.guiaPasoAPaso || ''} onChange={handleChange} className="block w-full px-3 py-2 bg-white text-slate-900 border border-slate-300/70 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary sm:text-sm transition" />
      </div>

      <div className="flex justify-end space-x-3 pt-4">
        <Button type="button" variant="secondary" onClick={onCancel} disabled={isSaving}>Cancelar</Button>
        <Button type="submit" disabled={isSaving}>
          {isSaving ? 'Guardando...' : 'Guardar Tarea'}
        </Button>
      </div>
    </form>
  );
};

export default CleaningTaskForm;




