import React, { useState, useEffect } from 'react';
import { MenuItem } from '@/types';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface MenuItemFormProps {
  item: Partial<MenuItem> | null;
  onSave: (item: Partial<MenuItem>) => void;
  onCancel: () => void;
}

const MenuItemForm: React.FC<MenuItemFormProps> = ({ item, onSave, onCancel }) => {
  const [formData, setFormData] = useState<Partial<MenuItem>>(item || {});

  useEffect(() => {
    setFormData(item || {});
  }, [item]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: name === 'price' ? parseFloat(value) : value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input label="Nombre del Platillo" name="name" id="name" value={formData.name || ''} onChange={handleChange} required />
      <div>
        <label htmlFor="description" className="block text-sm font-medium text-slate-700 mb-1">Descripción</label>
        <textarea name="description" id="description" rows={3} value={formData.description || ''} onChange={handleChange} className="block w-full px-3 py-2 border border-slate-300/70 rounded-lg shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm transition" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input label="Precio ($)" type="number" name="price" id="price" min="0" step="0.01" value={formData.price || ''} onChange={handleChange} required />
        <Input label="Categoría" name="category" id="category" value={formData.category || ''} onChange={handleChange} required />
      </div>
      <div className="flex justify-end space-x-3 pt-4">
        <Button type="button" variant="secondary" onClick={onCancel}>Cancelar</Button>
        <Button type="submit">Guardar Platillo</Button>
      </div>
    </form>
  );
};

export default MenuItemForm;





