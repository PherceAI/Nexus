"use client";

import React, { useState, useMemo, useRef, useEffect } from "react";
import { Room, RoomStatus } from "@/types";
import { initialRooms } from "@/data/mockData";
import PageLayout from "@/components/PageLayout";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import {
    KeyIcon,
    CheckCircleIcon,
    UserCircleIcon,
    ExclamationCircleIcon,
    BroomIcon,
    WrenchIcon,
    LockClosedIcon,
    ChevronDownIcon,
} from "@/components/Icons";
import { supabase } from "@/lib/supabaseClient";

// --- Configuration & Types ---

const STORAGE_KEY = "hotel_room_states_v1";

interface LocalRoomState {
    status: RoomStatus;
    lastUpdated: number; // Timestamp of manual update
}

const statusConfig: Record<
    RoomStatus,
    { icon: React.FC<{ className?: string }>; classes: string; label: string }
> = {
    [RoomStatus.Disponible]: {
        icon: CheckCircleIcon,
        classes: "bg-emerald-100 text-emerald-700 border-emerald-200",
        label: "Disponible",
    },
    [RoomStatus.Ocupada]: {
        icon: UserCircleIcon,
        classes: "bg-red-100 text-red-700 border-red-200",
        label: "Ocupada",
    },
    [RoomStatus.Sucia]: {
        icon: ExclamationCircleIcon,
        classes: "bg-amber-100 text-amber-800 border-amber-200",
        label: "Sucia",
    },
    [RoomStatus.EnLimpieza]: {
        icon: BroomIcon,
        classes: "bg-blue-50 text-blue-700 border-blue-200",
        label: "En Limpieza",
    },
    [RoomStatus.Mantenimiento]: {
        icon: WrenchIcon,
        classes: "bg-orange-100 text-orange-700 border-orange-200",
        label: "Mantenimiento",
    },
    [RoomStatus.Bloqueada]: {
        icon: LockClosedIcon,
        classes: "bg-sky-100 text-sky-700 border-sky-200",
        label: "Bloqueada",
    },
};

const roomTypes = ["Todos", "Premium", "Ejecutiva", "Estandar"];
const roomStatuses = ["Todos", ...Object.values(RoomStatus)];

// --- RoomCard Component ---

const RoomCard: React.FC<{
    room: Room;
    onStatusChange: (id: string, newStatus: RoomStatus) => void;
}> = ({ room, onStatusChange }) => {
    const config = statusConfig[room.status];
    const Icon = config.icon;
    const [bgColor, textColor, borderColor] = config.classes.split(" ");

    // Formatter for currency
    const formatCurrency = (value: number) =>
        new Intl.NumberFormat('es-EC', { style: 'currency', currency: 'USD' }).format(value);

    // Formatter for date
    const formatDate = (dateString?: string) => {
        if (!dateString) return "";
        return new Date(dateString).toLocaleDateString('es-EC', {
            day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit'
        });
    };

    return (
        <Card
            className={cn(
                "p-0 overflow-hidden flex flex-col border-l-4 transition-colors hover:bg-slate-50/50 bg-white",
                borderColor
            )}
        >
            <div className="p-3 sm:p-4 flex-grow space-y-2 sm:space-y-3">
                {/* Header: Number and Status Badge */}
                <div className="flex justify-between items-start gap-2">
                    <h3 className="text-xl sm:text-2xl font-bold text-slate-800 flex items-center">
                        <KeyIcon className="w-4 h-4 sm:w-5 sm:h-5 mr-1.5 sm:mr-2 text-slate-400" />
                        {room.number}
                    </h3>
                    <div
                        className={cn(
                            "px-2 sm:px-3 py-1 text-[10px] sm:text-xs font-semibold rounded-full flex items-center gap-1 sm:gap-1.5 shadow-sm shrink-0",
                            config.classes
                        )}
                    >
                        <Icon className="w-3 h-3 sm:w-4 sm:h-4" />
                        <span className="hidden xs:inline">{config.label}</span>
                    </div>
                </div>

                {/* Main Content */}
                <div className="space-y-2">
                    {/* If Occupied and has Guest Data -> Show Enhanced Details */}
                    {room.status === RoomStatus.Ocupada && room.currentGuest ? (
                        <div className="animate-fade-in bg-slate-50 rounded-lg p-2.5 border border-slate-100/80 text-sm space-y-2">
                            <div className="flex items-center gap-2 text-slate-800 font-semibold border-b border-slate-200 pb-1.5 mb-1.5">
                                <UserCircleIcon className="w-4 h-4 text-primary" />
                                <span className="truncate" title={room.currentGuest}>
                                    {room.currentGuest}
                                </span>
                            </div>

                            <div className="grid grid-cols-2 gap-x-2 gap-y-1 text-xs text-slate-500">
                                <div>Check-in:</div>
                                <div className="text-slate-700 font-medium text-right">{formatDate(room.checkIn)}</div>

                                <div>Check-out:</div>
                                <div className="text-slate-700 font-medium text-right">{formatDate(room.checkOut)}</div>

                                <div className="mt-1 pt-1 border-t border-slate-200 col-span-2 flex justify-between items-center">
                                    <span>Total:</span>
                                    <span className="font-bold text-slate-800">{formatCurrency(room.totalAmount || 0)}</span>
                                </div>

                                <div className="col-span-2 flex justify-between items-center">
                                    <span>Estado Pago:</span>
                                    <span className={cn(
                                        "font-bold text-xs px-1.5 py-0.5 rounded",
                                        room.pendingAmount && room.pendingAmount > 0.01
                                            ? "bg-red-50 text-red-600"
                                            : "bg-green-50 text-green-600"
                                    )}>
                                        {room.pendingAmount && room.pendingAmount > 0.01 ? "Pendiente" : "Pagado"}
                                    </span>
                                </div>
                            </div>
                        </div>
                    ) : (
                        /* Default View for non-occupied or missing data */
                        <div className="text-sm text-slate-500 py-1">
                            {/* If Dirty/Sucia -> Show checkout time if available */}
                            {room.status === RoomStatus.Sucia && room.checkOut ? (
                                <p className="text-warning font-medium flex items-center gap-1">
                                    <ExclamationCircleIcon className="w-3 h-3" />
                                    Salida: {formatDate(room.checkOut)}
                                </p>
                            ) : null}

                            <p className="line-clamp-2">
                                <span className="font-medium text-slate-600">{room.type}</span> -{" "}
                                {room.description}
                            </p>
                            <p className="mt-1 text-xs text-slate-400">
                                Piso {room.floor}
                            </p>
                        </div>
                    )}
                </div>
            </div>

            {/* Actions Footer - Touch-friendly 48px min height */}
            <div className={cn("px-3 sm:px-4 py-2.5 sm:py-2 border-t flex items-center justify-between min-h-[48px]", bgColor, borderColor)}>
                <select
                    id={`status-change-${room.id}`}
                    value={room.status}
                    onChange={(e) =>
                        onStatusChange(room.id, e.target.value as RoomStatus)
                    }
                    className={cn(
                        "w-full text-base sm:text-sm py-1 bg-transparent border-0 focus:ring-0 cursor-pointer font-semibold outline-none",
                        textColor
                    )}
                    aria-label={`Change status for room ${room.number}`}
                >
                    {Object.values(RoomStatus).map((status) => (
                        <option key={status} value={status} className="bg-white text-slate-800">
                            {status}
                        </option>
                    ))}
                </select>
                <ChevronDownIcon className={cn("w-5 h-5 sm:w-4 sm:h-4 opacity-50", textColor)} />
            </div>
        </Card>
    );
};

// --- Main Page Component ---

export default function RoomsPage() {
    const [rooms, setRooms] = useState<Room[]>(initialRooms);
    const [typeFilter, setTypeFilter] = useState<string>("Todos");
    const [statusFilter, setStatusFilter] = useState<string>("Todos");
    const [openFilter, setOpenFilter] = useState<"type" | "status" | null>(null);
    const [loading, setLoading] = useState(false);

    const typeFilterRef = useRef<HTMLDivElement>(null);
    const statusFilterRef = useRef<HTMLDivElement>(null);

    // -- Local Storage Logic --

    const getLocalStates = (): Record<string, LocalRoomState> => {
        if (typeof window === 'undefined') return {};
        try {
            return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
        } catch {
            return {};
        }
    };

    const handleStatusChange = (roomId: string, newStatus: RoomStatus) => {
        // Save to local storage
        const currentData = getLocalStates();
        const updatedData = {
            ...currentData,
            [roomId]: {
                status: newStatus,
                lastUpdated: Date.now()
            }
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedData));

        // Update local state (Optimistic)
        setRooms(prev => prev.map(r => r.id === roomId ? { ...r, status: newStatus } : r));

        // If the user manually sets "Sucia", it will stick until they set "Disponible".
        // The timestamp helps us know if a NEW checkout happened after this manual action.
    };

    // -- Supabase Sync Logic --

    const refreshData = async () => {
        setLoading(true);
        try {
            console.log("Sincronizando con ERP/Supabase...");

            // 1. Fetch Operations: Active AND Recent Past (last 48h)
            // We need past ops to detect "Recently Left -> Dirty" state
            const twoDaysAgo = new Date();
            twoDaysAgo.setHours(twoDaysAgo.getHours() - 48);

            const { data: opsData, error: opsError } = await supabase
                .from('operaciones_roi')
                .select('*')
                .gte('check_out', twoDaysAgo.toISOString());

            if (opsError) throw opsError;

            // 2. Fetch Guests
            const guestIds = Array.from(new Set(opsData?.map(op => op.id_huesped_erp).filter(Boolean)));
            let guestsMap: Record<number, any> = {};

            if (guestIds.length > 0) {
                const { data: guestsData } = await supabase
                    .from('maestros_huespedes')
                    .select('id_huesped_erp, nombre_completo')
                    .in('id_huesped_erp', guestIds);

                guestsData?.forEach(g => { guestsMap[g.id_huesped_erp] = g; });
            }

            // 3. Get Local Manual States
            const localStates = getLocalStates();

            // 4. Merge Logic (Smart Status)
            setRooms(prevRooms => {
                return prevRooms.map(room => {
                    // Filter ops for this room
                    const roomOps = opsData?.filter(op => op.codigo_habitacion === room.number) || [];

                    const now = new Date();

                    // A. Check for OCCUPATION (Priority 1)
                    // Active = Now is between check_in and check_out
                    const activeOp = roomOps.find(op => {
                        const checkIn = new Date(op.check_in);
                        const checkOut = new Date(op.check_out);
                        return now >= checkIn && now <= checkOut;
                    });

                    if (activeOp) {
                        const guest = guestsMap[activeOp.id_huesped_erp];
                        return {
                            ...room,
                            status: RoomStatus.Ocupada,
                            currentGuest: guest?.nombre_completo || activeOp.nombre_empresa || "Huésped",
                            checkIn: activeOp.check_in,
                            checkOut: activeOp.check_out,
                            totalAmount: Number(activeOp.monto_total_facturado || 0),
                            paidAmount: Number(activeOp.monto_total_pagado || 0),
                            pendingAmount: Number(activeOp.saldo_pendiente || 0),
                            isPaid: Number(activeOp.saldo_pendiente) <= 0.01
                        };
                    }

                    // B. Check for DIRTY (Priority 2)
                    // If not occupied, check if a checkout occurred AFTER the last manual cleaning.
                    // Find the LATEST checkout in the past.
                    const recentChekouts = roomOps
                        .filter(op => new Date(op.check_out) < now)
                        .sort((a, b) => new Date(b.check_out).getTime() - new Date(a.check_out).getTime());

                    const lastCheckoutOp = recentChekouts[0];

                    if (lastCheckoutOp) {
                        const checkoutTime = new Date(lastCheckoutOp.check_out).getTime();
                        const localState = localStates[room.id];
                        const lastManualUpdate = localState?.lastUpdated || 0;

                        // Magic Logic: If Checkout is NEWER than the last time human touched the status -> AUTO DIRTY
                        if (checkoutTime > lastManualUpdate) {
                            return {
                                ...room,
                                status: RoomStatus.Sucia,
                                currentGuest: undefined,
                                checkOut: lastCheckoutOp.check_out // Keep checkout time to show "Salida: 10:00"
                            };
                        }
                    }

                    // C. Fallback to Manual State (Priority 3)
                    if (localStates[room.id]) {
                        return {
                            ...room,
                            status: localStates[room.id].status,
                            currentGuest: undefined
                        };
                    }

                    // D. Default
                    return {
                        ...room,
                        status: RoomStatus.Disponible,
                        currentGuest: undefined
                    };
                });
            });

        } catch (err) {
            console.error("Failed to sync with Supabase:", err);
        } finally {
            setLoading(false);
        }
    };

    // Initial Load & Interval
    useEffect(() => {
        refreshData();
        const interval = setInterval(refreshData, 180000); // 3 minutes
        return () => clearInterval(interval);
    }, []);

    // -- Filter Logic (Unchanged) --

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                openFilter === "type" &&
                typeFilterRef.current &&
                !typeFilterRef.current.contains(event.target as Node)
            ) {
                setOpenFilter(null);
            }
            if (
                openFilter === "status" &&
                statusFilterRef.current &&
                !statusFilterRef.current.contains(event.target as Node)
            ) {
                setOpenFilter(null);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [openFilter]);

    const filteredRooms = useMemo(() => {
        return rooms.filter((room) => {
            const typeMatch = typeFilter === "Todos" || room.type === typeFilter;
            const statusMatch =
                statusFilter === "Todos" || room.status === statusFilter;
            return typeMatch && statusMatch;
        });
    }, [rooms, typeFilter, statusFilter]);

    const groupedByFloor = useMemo(() => {
        const groups: Record<number, Room[]> = {};
        for (const room of filteredRooms) {
            const floor = room.floor;
            if (!groups[floor]) {
                groups[floor] = [];
            }
            groups[floor].push(room);
        }
        return groups;
    }, [filteredRooms]);

    return (
        <PageLayout>
            <div className="space-y-4 sm:space-y-6">
                {/* Filters Header - Stacked on mobile */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-4">
                    {/* Type Filter */}
                    <div className="relative w-full sm:w-auto" ref={typeFilterRef}>
                        <button
                            onClick={() =>
                                setOpenFilter(openFilter === "type" ? null : "type")
                            }
                            className="w-full sm:w-52 flex items-center justify-between px-4 py-3 sm:py-2 bg-white border border-slate-300/70 rounded-xl shadow-sm text-base sm:text-sm font-medium text-slate-700 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary/50 min-h-[48px]"
                        >
                            <span>
                                Tipo: <span className="font-semibold">{typeFilter}</span>
                            </span>
                            <ChevronDownIcon
                                className={cn(
                                    "w-4 h-4 text-slate-400 transition-transform",
                                    openFilter === "type" && "rotate-180"
                                )}
                            />
                        </button>
                        {openFilter === "type" && (
                            <div className="absolute z-10 mt-1 w-full bg-white shadow-lg rounded-xl border border-slate-200/80 p-1 animate-fade-in">
                                {roomTypes.map((type) => (
                                    <button
                                        key={type}
                                        onClick={() => {
                                            setTypeFilter(type);
                                            setOpenFilter(null);
                                        }}
                                        className={cn(
                                            "w-full text-left px-3 py-2.5 sm:py-1.5 text-base sm:text-sm rounded-lg transition-colors min-h-[44px] flex items-center",
                                            typeFilter === type
                                                ? "bg-primary/10 text-primary font-semibold"
                                                : "text-slate-700 hover:bg-slate-100"
                                        )}
                                    >
                                        {type}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Status Filter */}
                    <div className="relative w-full sm:w-auto" ref={statusFilterRef}>
                        <button
                            onClick={() =>
                                setOpenFilter(openFilter === "status" ? null : "status")
                            }
                            className="w-full sm:w-52 flex items-center justify-between px-4 py-3 sm:py-2 bg-white border border-slate-300/70 rounded-xl shadow-sm text-base sm:text-sm font-medium text-slate-700 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary/50 min-h-[48px]"
                        >
                            <span>
                                Estado: <span className="font-semibold">{statusFilter}</span>
                            </span>
                            <ChevronDownIcon
                                className={cn(
                                    "w-4 h-4 text-slate-400 transition-transform",
                                    openFilter === "status" && "rotate-180"
                                )}
                            />
                        </button>
                        {openFilter === "status" && (
                            <div className="absolute z-10 mt-1 w-full bg-white shadow-lg rounded-xl border border-slate-200/80 p-1 animate-fade-in max-h-60 overflow-y-auto">
                                {roomStatuses.map((status) => (
                                    <button
                                        key={status}
                                        onClick={() => {
                                            setStatusFilter(status);
                                            setOpenFilter(null);
                                        }}
                                        className={cn(
                                            "w-full text-left px-3 py-2.5 sm:py-1.5 text-base sm:text-sm rounded-lg transition-colors min-h-[44px] flex items-center",
                                            statusFilter === status
                                                ? "bg-primary/10 text-primary font-semibold"
                                                : "text-slate-700 hover:bg-slate-100"
                                        )}
                                    >
                                        {status}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                <p className="text-sm text-slate-500 font-medium pt-2">
                    Mostrando {filteredRooms.length} de {initialRooms.length} habitaciones.
                    {loading && <span className="ml-2 text-primary animate-pulse">Sincronizando...</span>}
                </p>

                {Object.keys(groupedByFloor).length > 0 ? (
                    <div className="space-y-6 sm:space-y-8">
                        {Object.entries(groupedByFloor)
                            .sort(([a], [b]) => Number(a) - Number(b))
                            .map(([floor, floorRooms]: [string, Room[]]) => (
                                <div key={floor}>
                                    <h2 className="text-lg sm:text-xl font-bold text-slate-800 pb-2 mb-3 sm:mb-4 border-b-2 border-slate-200 sticky top-0 bg-surface/95 backdrop-blur-sm py-2 -mx-1 px-1 z-10">
                                        Piso {floor}
                                    </h2>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-5">
                                        {floorRooms.map((room) => (
                                            <RoomCard
                                                key={room.id}
                                                room={room}
                                                onStatusChange={handleStatusChange}
                                            />
                                        ))}
                                    </div>
                                </div>
                            ))}
                    </div>
                ) : (
                    <Card className="text-center py-16 text-slate-500">
                        <h3 className="text-lg font-semibold">
                            No se encontraron habitaciones
                        </h3>
                        <p>Prueba a cambiar o reiniciar los filtros.</p>
                    </Card>
                )}
            </div>
        </PageLayout>
    );
}
