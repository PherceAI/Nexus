import { useState, useCallback, useMemo } from 'react';
import { Entity } from '@/types';

interface CrudConfig<T> {
    initialData: T[];
    filterFn?: (item: T, searchTerm: string) => boolean;
    sortFn?: (a: T, b: T) => number;
}

export const useCrud = <T extends Entity>({
    initialData,
    filterFn,
    sortFn,
}: CrudConfig<T>) => {
    const [data, setData] = useState<T[]>(initialData);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentItem, setCurrentItem] = useState<Partial<T> | null>(null);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [itemToDelete, setItemToDelete] = useState<T | null>(null);
    const [searchTerm, setSearchTerm] = useState('');

    const handleOpenModal = useCallback((item?: T) => {
        setCurrentItem(item || {});
        setIsModalOpen(true);
    }, []);

    const handleCloseModal = useCallback(() => {
        setIsModalOpen(false);
        setCurrentItem(null);
    }, []);

    const handleSave = useCallback((item: Partial<T>) => {
        if ('id' in item && item.id) {
            setData(prevData => prevData.map(d => d.id === item.id ? { ...d, ...item } as T : d));
        } else {
            const newItem = { ...item, id: Date.now().toString() } as T;
            setData(prevData => [newItem, ...prevData]);
        }
        handleCloseModal();
    }, [handleCloseModal]);
    
    const handleOpenDeleteModal = useCallback((item: T) => {
        setItemToDelete(item);
        setIsDeleteModalOpen(true);
    }, []);
    
    const handleCloseDeleteModal = useCallback(() => {
        setItemToDelete(null);
        setIsDeleteModalOpen(false);
    }, []);

    const handleDelete = useCallback(() => {
        if (itemToDelete) {
            setData(prevData => prevData.filter(d => d.id !== itemToDelete.id));
            handleCloseDeleteModal();
        }
    }, [itemToDelete, handleCloseDeleteModal]);
    
    const filteredAndSortedData = useMemo(() => {
        let result = data;
        if (searchTerm && filterFn) {
            result = result.filter(item => filterFn(item, searchTerm));
        }
        if (sortFn) {
            result.sort(sortFn);
        }
        return result;
    }, [data, searchTerm, filterFn, sortFn]);

    return {
        data: filteredAndSortedData,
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
    };
};





