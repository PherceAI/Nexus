'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowLeft, Delete, Fingerprint, Loader2 } from 'lucide-react';
import Link from 'next/link';

export default function StaffLogin() {
    const [pin, setPin] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [shake, setShake] = useState(false);
    const router = useRouter();

    const handleKeyPress = (digit: string) => {
        if (pin.length < 4) {
            const newPin = pin + digit;
            setPin(newPin);
            setError('');

            // Auto-submit when 4 digits entered
            if (newPin.length === 4) {
                handleLogin(newPin);
            }
        }
    };

    const handleDelete = () => {
        setPin(pin.slice(0, -1));
        setError('');
    };

    const handleClear = () => {
        setPin('');
        setError('');
    };

    const handleLogin = async (pinCode: string) => {
        setLoading(true);
        setError('');

        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/staff/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ pin: pinCode }),
            });

            if (!response.ok) {
                throw new Error('PIN Incorrecto');
            }

            const user = await response.json();
            sessionStorage.setItem('staff_user', JSON.stringify(user));
            router.push('/workspace');
        } catch (err) {
            setError('PIN incorrecto');
            setShake(true);
            setTimeout(() => {
                setShake(false);
                setPin('');
            }, 500);
        } finally {
            setLoading(false);
        }
    };

    const keypadNumbers = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
            <div className="sm:mx-auto sm:w-full sm:max-w-md">
                <div className="flex justify-center mb-6">
                    <div className="w-12 h-12 bg-teal-600 rounded-xl flex items-center justify-center">
                        <Fingerprint className="h-6 w-6 text-white" />
                    </div>
                </div>
                <h2 className="text-center text-2xl font-bold tracking-tight text-slate-900">
                    Acceso Personal
                </h2>
                <p className="mt-2 text-center text-sm text-slate-600">
                    Ingresa tu PIN de 4 dígitos
                </p>
            </div>

            <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
                <div className="bg-white py-8 px-4 shadow-sm border border-slate-200 sm:rounded-lg sm:px-10">

                    {/* PIN Display */}
                    <div className={`flex justify-center gap-3 mb-8 ${shake ? 'animate-shake' : ''}`}>
                        {[0, 1, 2, 3].map((index) => (
                            <div
                                key={index}
                                className={`w-12 h-12 rounded-lg border flex items-center justify-center transition-all duration-200 ${index < pin.length
                                    ? 'border-teal-500 bg-teal-50'
                                    : 'border-slate-200 bg-slate-50'
                                    }`}
                            >
                                {index < pin.length && (
                                    <div className="w-2.5 h-2.5 bg-teal-600 rounded-full" />
                                )}
                            </div>
                        ))}
                    </div>

                    {/* Error Message */}
                    {error && (
                        <div className="mb-6 p-3 bg-red-50 text-red-700 text-sm font-medium text-center rounded-md">
                            {error}
                        </div>
                    )}

                    {/* Keypad */}
                    <div className="grid grid-cols-3 gap-3">
                        {keypadNumbers.map((num) => (
                            <Button
                                key={num}
                                variant="outline"
                                className="h-16 text-2xl font-normal text-slate-700 hover:bg-slate-50 border-slate-200"
                                onClick={() => handleKeyPress(num)}
                                disabled={loading}
                            >
                                {num}
                            </Button>
                        ))}

                        {/* Bottom row */}
                        <Button
                            variant="ghost"
                            className="h-16 text-slate-500 hover:text-slate-700 hover:bg-slate-50"
                            onClick={handleClear}
                            disabled={loading}
                        >
                            Borrar
                        </Button>

                        <Button
                            variant="outline"
                            className="h-16 text-2xl font-normal text-slate-700 hover:bg-slate-50 border-slate-200"
                            onClick={() => handleKeyPress('0')}
                            disabled={loading}
                        >
                            0
                        </Button>

                        <Button
                            variant="ghost"
                            className="h-16 text-slate-400 hover:text-red-600 hover:bg-red-50"
                            onClick={handleDelete}
                            disabled={loading || pin.length === 0}
                        >
                            <Delete className="h-6 w-6" />
                        </Button>
                    </div>

                    {/* Loading indicator */}
                    {loading && (
                        <div className="mt-6 flex justify-center">
                            <Loader2 className="h-6 w-6 text-teal-600 animate-spin" />
                        </div>
                    )}

                    <div className="mt-6 text-center">
                        <Link href="/login" className="text-sm font-medium text-slate-600 hover:text-slate-900">
                            Volver al inicio
                        </Link>
                    </div>
                </div>
            </div>

            {/* Shake user experience helper */}
            <style jsx global>{`
                @keyframes shake {
                    0%, 100% { transform: translateX(0); }
                    25% { transform: translateX(-4px); }
                    75% { transform: translateX(4px); }
                }
                .animate-shake {
                    animation: shake 0.3s ease-in-out;
                }
            `}</style>
        </div>
    );
}
