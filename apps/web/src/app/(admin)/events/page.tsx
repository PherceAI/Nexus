"use client";

import React from 'react';
import { useCrud } from '@/hooks/useCrud';
import { initialEvents } from '@/data/mockData';
import { Event } from '@/types';
import { PencilIcon, TrashIcon } from '@/components/Icons';
import PageLayout from '@/components/PageLayout';
import Modal from '@/components/Modal';
import ConfirmationModal from '@/components/ConfirmationModal';
import EventForm from '@/components/EventForm';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const EventsPage: React.FC = () => {
    const {
        data: events,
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
    } = useCrud<Event>({ initialData: initialEvents });

    return (
        <PageLayout
            actions={
                <Button onClick={() => handleOpenModal()}>
                    Añadir Nuevo Evento
                </Button>
            }
        >
            {events.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {events.map((event) => (
                        <Card key={event.id} className="p-0 flex flex-col">
                            <div className="p-5 flex-grow">
                                <h3 className="text-lg font-bold text-slate-800 mb-2">{event.name}</h3>
                                <p className="text-sm text-slate-600"><span className="font-medium">Fecha:</span> {event.date} a las {event.time}</p>
                                <p className="text-sm text-slate-600"><span className="font-medium">Ubicación:</span> {event.location}</p>
                                <p className="text-sm text-slate-500 mt-2">{event.description}</p>
                            </div>
                            <div className="p-4 border-t border-slate-200/80 text-right space-x-1">
                                <Button variant="ghost" size="sm" onClick={() => handleOpenModal(event)} title="Editar Evento">
                                    <PencilIcon className="w-4 h-4" />
                                </Button>
                                <Button variant="ghost" size="sm" onClick={() => handleOpenDeleteModal(event)} className="text-rose-500 hover:text-rose-700 hover:bg-rose-100" title="Eliminar Evento">
                                    <TrashIcon className="w-4 h-4" />
                                </Button>
                            </div>
                        </Card>
                    ))}
                </div>
            ) : (
                <Card className="text-center py-12 text-slate-500">
                    <p>No hay eventos programados. Haz clic en "Añadir Nuevo Evento" para crear uno.</p>
                </Card>
            )}

            <Modal isOpen={isModalOpen} onClose={handleCloseModal} title={currentItem?.id ? 'Editar Evento' : 'Añadir Nuevo Evento'}>
                <EventForm event={currentItem} onSave={handleSave} onCancel={handleCloseModal} />
            </Modal>

            <ConfirmationModal
                isOpen={isDeleteModalOpen}
                onClose={handleCloseDeleteModal}
                onConfirm={handleDelete}
                title="Eliminar Evento"
                message={`¿Estás seguro de que quieres eliminar el evento "${itemToDelete?.name}"?`}
                confirmText="Sí, eliminar"
            />
        </PageLayout>
    );
};

export default EventsPage;






