"use client";

import { useState, useEffect, useCallback } from "react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

export function useLaundry() {
    const [loading, setLoading] = useState(true);
    const [progress, setProgress] = useState<any>(null);
    const [activeCycle, setActiveCycle] = useState<any>(null);
    const [error, setError] = useState<string | null>(null);

    const getAuthHeader = () => {
        const token = localStorage.getItem("token"); // Assuming auth stores token here
        return {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        };
    };

    const fetchProgress = useCallback(async () => {
        try {
            const res = await fetch(`${API_URL}/laundry/daily-progress`, {
                headers: getAuthHeader(),
            });
            if (!res.ok) throw new Error("Failed to fetch progress");
            const data = await res.json();
            setProgress(data);
            setActiveCycle(data.activeCycle);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchProgress();
    }, [fetchProgress]);

    const startCycle = async (data: any) => {
        const res = await fetch(`${API_URL}/laundry/cycles`, {
            method: "POST",
            headers: getAuthHeader(),
            body: JSON.stringify(data),
        });
        if (!res.ok) throw new Error("Failed to start cycle");
        await fetchProgress();
    };

    const updatePhase = async (cycleId: string, phase: string) => {
        const res = await fetch(`${API_URL}/laundry/cycles/${cycleId}/phase`, {
            method: "PATCH",
            headers: getAuthHeader(),
            body: JSON.stringify({ phase }),
        });
        if (!res.ok) throw new Error("Failed to update phase");
        await fetchProgress();
    };

    const completeCycle = async (cycleId: string) => {
        const res = await fetch(`${API_URL}/laundry/cycles/${cycleId}/complete`, {
            method: "POST",
            headers: getAuthHeader(),
        });
        if (!res.ok) throw new Error("Failed to complete cycle");
        await fetchProgress();
    };

    const submitDailyReport = async (observations: string) => {
        const res = await fetch(`${API_URL}/laundry/daily-report`, {
            method: "POST",
            headers: getAuthHeader(),
            body: JSON.stringify({ observations }),
        });
        if (!res.ok) throw new Error("Failed to submit report");
        await fetchProgress();
    };

    return {
        loading,
        progress,
        activeCycle,
        error,
        startCycle,
        updatePhase,
        completeCycle,
        submitDailyReport,
        refresh: fetchProgress,
    };
}
