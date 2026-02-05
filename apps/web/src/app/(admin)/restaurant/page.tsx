"use client";

import React from 'react';
import { useCrud } from '@/hooks/useCrud';
import { initialMenuItems } from '@/data/mockData';
import { MenuItem } from '@/types';
import { PencilIcon, TrashIcon } from '@/components/Icons';
import PageLayout from '@/components/PageLayout';
import Modal from '@/components/Modal';
import ConfirmationModal from '@/components/ConfirmationModal';
import MenuItemForm from '@/components/MenuItemForm';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const RestaurantPage: React.FC = () => {
  const {
    data: menuItems,
    isModalOpen,
    currentItem,
    isDeleteModalOpen,
    itemToDelete,
    handleOpenModal,
    handleCloseModal,
    handleSave,
    handleOpenDeleteModal,
    handleCloseDeleteModal,
    handleDelete,
  } = useCrud<MenuItem>({ initialData: initialMenuItems });

  return (
    <PageLayout
      actions={
        <Button onClick={() => handleOpenModal()}>
          Añadir Platillo
        </Button>
      }
    >
      {menuItems.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {menuItems.map(item => (
            <Card key={item.id} className="flex flex-col">
              <div className="p-5 flex-grow">
                <div className="flex justify-between items-start">
                  <h3 className="text-lg font-bold text-slate-800">{item.name}</h3>
                  <span className="text-lg font-bold text-primary">${item.price.toFixed(2)}</span>
                </div>
                <p className="text-sm text-slate-600 mt-1">{item.description}</p>
                <p className="text-xs text-slate-500 font-medium mt-3 bg-slate-100 px-2 py-1 rounded-full inline-block">{item.category}</p>
              </div>
              <div className="mt-4 p-4 border-t border-slate-200/80 text-right space-x-1">
                <Button variant="ghost" size="sm" onClick={() => handleOpenModal(item)} title="Editar Platillo">
                  <PencilIcon className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="sm" onClick={() => handleOpenDeleteModal(item)} className="text-rose-500 hover:text-rose-700 hover:bg-rose-100" title="Eliminar Platillo">
                  <TrashIcon className="w-4 h-4" />
                </Button>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="text-center py-12 text-slate-500">
          <p>No hay platillos en el menú. Haz clic en "Añadir Platillo" para empezar.</p>
        </Card>
      )}

      <Modal isOpen={isModalOpen} onClose={handleCloseModal} title={currentItem?.id ? 'Editar Platillo' : 'Añadir Nuevo Platillo'}>
        <MenuItemForm item={currentItem} onSave={handleSave} onCancel={handleCloseModal} />
      </Modal>

      <ConfirmationModal
        isOpen={isDeleteModalOpen}
        onClose={handleCloseDeleteModal}
        onConfirm={handleDelete}
        title="Eliminar Platillo"
        message={`¿Estás seguro de que quieres eliminar "${itemToDelete?.name}" del menú?`}
        confirmText="Sí, eliminar"
      />
    </PageLayout>
  );
};

export default RestaurantPage;






