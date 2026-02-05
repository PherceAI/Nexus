import React, { useState, useEffect } from 'react';
import { Transaction } from '@/types';
import { Input } from "@/components/ui/input";
import Select from "@/components/ui-legacy/Select";
import { Button } from "@/components/ui/button";

interface TransactionFormProps {
  transaction: Partial<Transaction> | null;
  onSave: (transaction: Partial<Transaction>) => void;
  onCancel: () => void;
}

const TransactionForm: React.FC<TransactionFormProps> = ({ transaction, onSave, onCancel }) => {
  const [formData, setFormData] = useState<Partial<Transaction>>(transaction || {});

  useEffect(() => {
    setFormData(transaction || { type: 'Income', date: new Date().toISOString().split('T')[0] });
  }, [transaction]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: name === 'amount' ? Number(value) : value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Select label="Tipo" name="type" id="type" value={formData.type || 'Income'} onChange={handleChange} required>
          <option value="Income">Ingreso</option>
          <option value="Expense">Egreso</option>
        </Select>
        <Input label="Fecha" type="date" name="date" id="date" value={formData.date || ''} onChange={handleChange} required />
      </div>
      <Input label="Descripción" name="description" id="description" value={formData.description || ''} onChange={handleChange} required />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input label="Categoría" name="category" id="category" value={formData.category || ''} onChange={handleChange} required />
        <Input label="Monto ($)" type="number" name="amount" id="amount" min="0" step="0.01" value={formData.amount || ''} onChange={handleChange} required />
      </div>
      <div className="flex justify-end space-x-3 pt-4">
        <Button type="button" variant="secondary" onClick={onCancel}>Cancelar</Button>
        <Button type="submit">Guardar Transacción</Button>
      </div>
    </form>
  );
};

export default TransactionForm;





