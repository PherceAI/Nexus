"use client";

import React, { useMemo } from 'react';
import { useCrud } from '@/hooks/useCrud';
import { initialTransactions } from '@/data/mockData';
import { Transaction } from '@/types';
import PageLayout from '@/components/PageLayout';
import Modal from '@/components/Modal';
import TransactionForm from '@/components/TransactionForm';
import { Table, TableHead, TableHeader, TableBody, TableRow, TableCell } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { ArrowUpIcon, ArrowDownIcon, ScaleIcon } from '@/components/Icons';

const StatCard: React.FC<{ icon: React.ReactNode; title: string; value: string; }> = ({ icon, title, value }) => (
    <Card>
        <CardContent className="flex items-center gap-4">
            {icon}
            <div>
                <p className="text-sm text-gray-500">{title}</p>
                <p className="text-2xl font-bold text-gray-900">{value}</p>
            </div>
        </CardContent>
    </Card>
);

const AccountingPage: React.FC = () => {
    const {
        data: transactions,
        isModalOpen,
        currentItem,
        handleOpenModal,
        handleCloseModal,
        handleSave,
    } = useCrud<Transaction>({
        initialData: initialTransactions,
        sortFn: (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    });

    const { totalIncome, totalExpenses, netProfit } = useMemo(() => {
        const income = transactions.filter(t => t.type === 'Income').reduce((sum, t) => sum + Math.abs(t.amount), 0);
        const expenses = transactions.filter(t => t.type === 'Expense').reduce((sum, t) => sum + Math.abs(t.amount), 0);
        return {
            totalIncome: income,
            totalExpenses: expenses,
            netProfit: income - expenses,
        };
    }, [transactions]);

    const handleSaveTransaction = (transaction: Partial<Transaction>) => {
        const amount = transaction.type === 'Expense' ? -Math.abs(transaction.amount || 0) : Math.abs(transaction.amount || 0);
        handleSave({ ...transaction, amount });
    };

    return (
        <PageLayout>
            <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <StatCard icon={<div className="bg-success-light p-3 rounded-lg"><ArrowUpIcon className="w-6 h-6 text-success-dark" /></div>} title="Ingresos Totales" value={`$${totalIncome.toFixed(2)}`} />
                    <StatCard icon={<div className="bg-danger-light p-3 rounded-lg"><ArrowDownIcon className="w-6 h-6 text-danger-dark" /></div>} title="Egresos Totales" value={`$${totalExpenses.toFixed(2)}`} />
                    <StatCard icon={<div className="bg-info-light p-3 rounded-lg"><ScaleIcon className="w-6 h-6 text-info-dark" /></div>} title="Beneficio Neto" value={`$${netProfit.toFixed(2)}`} />
                </div>

                <Card className="p-0">
                    <CardHeader>
                        <div className="flex justify-between items-center">
                            <h3 className="text-lg font-bold text-gray-900">Transacciones Recientes</h3>
                            <Button onClick={() => handleOpenModal()}>
                                Añadir Transacción
                            </Button>
                        </div>
                    </CardHeader>
                    <Table>
                        <TableHead>
                            <TableHeader>Fecha</TableHeader>
                            <TableHeader>Descripción</TableHeader>
                            <TableHeader>Categoría</TableHeader>
                            <TableHeader>Tipo</TableHeader>
                            <TableHeader className="text-right">Monto</TableHeader>
                        </TableHead>
                        <TableBody>
                            {transactions.map((transaction) => (
                                <TableRow key={transaction.id}>
                                    <TableCell>{transaction.date}</TableCell>
                                    <TableCell>{transaction.description}</TableCell>
                                    <TableCell>{transaction.category}</TableCell>
                                    <TableCell>
                                        <span className={`px-3 py-1 text-xs font-semibold rounded-full ${transaction.type === 'Income' ? 'bg-success-light text-success-dark' : 'bg-danger-light text-danger-dark'}`}>
                                            {transaction.type === 'Income' ? 'Ingreso' : 'Egreso'}
                                        </span>
                                    </TableCell>
                                    <TableCell className={`text-right font-medium ${transaction.type === 'Income' ? 'text-success' : 'text-danger'}`}>
                                        {transaction.type === 'Income' ? '+' : '-'}${Math.abs(transaction.amount).toFixed(2)}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </Card>
                <Modal isOpen={isModalOpen} onClose={handleCloseModal} title="Añadir Nueva Transacción">
                    <TransactionForm transaction={currentItem} onSave={handleSaveTransaction} onCancel={handleCloseModal} />
                </Modal>
            </div>
        </PageLayout>
    );
};

export default AccountingPage;






