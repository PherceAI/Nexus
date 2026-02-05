import React, { useState, useEffect } from 'react';
import { InventoryItem } from '@/types';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface InventoryItemFormProps {
  item: Partial<InventoryItem> | null;
  onSave: (item: Partial<InventoryItem>) => void;
  onCancel: () => void;
}

const InventoryItemForm: React.FC<InventoryItemFormProps> = ({ item, onSave, onCancel }) => {
  const [formData, setFormData] = useState<Partial<InventoryItem>>(item || {});

  useEffect(() => {
    setFormData(item || {});
  }, [item]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const isNumeric = ['stockActual', 'stockMinimo'].includes(name);
    setFormData(prev => ({ ...prev, [name]: isNumeric ? Number(value) : value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input label="Nombre del Producto" name="producto" id="producto" value={formData.producto || ''} onChange={handleChange} required />
      <Input label="Departamento" name="departamento" id="departamento" value={formData.departamento || ''} onChange={handleChange} required />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input label="Stock Actual" type="number" name="stockActual" id="stockActual" min="0" value={formData.stockActual || 0} onChange={handleChange} required />
        <Input label="Stock Mínimo" type="number" name="stockMinimo" id="stockMinimo" min="0" value={formData.stockMinimo || 0} onChange={handleChange} required />
      </div>
      <div className="flex justify-end space-x-3 pt-4">
        <Button type="button" variant="secondary" onClick={onCancel}>Cancelar</Button>
        <Button type="submit">Guardar Artículo</Button>
      </div>
    </form>
  );
};

export default InventoryItemForm;




