"use client";

import React from 'react';
import { useCrud } from '@/hooks/useCrud';
import { initialReservations } from '@/data/mockData';
import { Reservation } from '@/types';
import { PencilIcon, TrashIcon } from '@/components/Icons';
import PageLayout from '@/components/PageLayout';
import Modal from '@/components/Modal';
import ConfirmationModal from '@/components/ConfirmationModal';
import ReservationForm from '@/components/ReservationForm';
import { Table, TableHead, TableHeader, TableBody, TableRow, TableCell } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const filterFn = (reservation: Reservation, searchTerm: string) =>
    reservation.guestName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    reservation.roomNumber.includes(searchTerm);

const ReservationsPage: React.FC = () => {
    const {
        data: filteredReservations,
        isModalOpen,
        currentItem,
        isDeleteModalOpen,
        itemToDelete,
        searchTerm,
        handleOpenModal,
        handleCloseModal,
        handleSave,
        handleOpenDeleteModal,
        handleCloseDeleteModal,
        handleDelete,
        setSearchTerm,
    } = useCrud<Reservation>({ initialData: initialReservations, filterFn });

    return (
        <PageLayout
            actions={
                <Button onClick={() => handleOpenModal()}>
                    Añadir Reserva
                </Button>
            }
        >
            <div className="mb-4 max-w-xs">
                <Input
                    type="text"
                    placeholder="Buscar por huésped o habitación..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    aria-label="Search reservations"
                />
            </div>

            <Table>
                <TableHead>
                    <TableHeader>Huésped</TableHeader>
                    <TableHeader>Habitación</TableHeader>
                    <TableHeader>Check-in</TableHeader>
                    <TableHeader>Check-out</TableHeader>
                    <TableHeader>Acciones</TableHeader>
                </TableHead>
                <TableBody>
                    {filteredReservations.length > 0 ? filteredReservations.map((reservation) => (
                        <TableRow key={reservation.id}>
                            <TableCell>{reservation.guestName}</TableCell>
                            <TableCell>{reservation.roomNumber} ({reservation.roomType})</TableCell>
                            <TableCell>{reservation.checkInDate}</TableCell>
                            <TableCell>{reservation.checkOutDate}</TableCell>
                            <TableCell>
                                <div className="flex items-center space-x-2">
                                    <Button variant="ghost" size="sm" onClick={() => handleOpenModal(reservation)} title="Editar Reserva">
                                        <PencilIcon className="w-4 h-4" />
                                    </Button>
                                    <Button variant="ghost" size="sm" onClick={() => handleOpenDeleteModal(reservation)} className="text-rose-500 hover:text-rose-700 hover:bg-rose-100" title="Eliminar Reserva">
                                        <TrashIcon className="w-4 h-4" />
                                    </Button>
                                </div>
                            </TableCell>
                        </TableRow>
                    )) : (
                        <TableRow>
                            <TableCell colSpan={5} className="text-center text-slate-500">No se encontraron reservaciones.</TableCell>
                        </TableRow>
                    )}
                </TableBody>
            </Table>

            <Modal isOpen={isModalOpen} onClose={handleCloseModal} title={currentItem?.id ? "Editar Reserva" : "Añadir Nueva Reserva"}>
                <ReservationForm
                    reservation={currentItem}
                    onSave={handleSave}
                    onCancel={handleCloseModal}
                />
            </Modal>

            <ConfirmationModal
                isOpen={isDeleteModalOpen}
                onClose={handleCloseDeleteModal}
                onConfirm={handleDelete}
                title="Eliminar Reserva"
                message={`¿Estás seguro de que quieres eliminar la reserva de ${itemToDelete?.guestName}? Esta acción no se puede deshacer.`}
                confirmText="Sí, eliminar"
            />
        </PageLayout>
    );
};

export default ReservationsPage;






