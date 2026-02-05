import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import Modal from './Modal';
import { Button } from "@/components/ui/button";
import { AiChipIcon, BedIcon, BoxIcon, ClipboardListIcon, SparklesIcon, ExclamationTriangleIcon, CurrencyDollarIcon } from './Icons';
import { cn } from '@/lib/utils';

// --- Type Definitions ---
type StepColor = 'info' | 'success' | 'warning' | 'primary';

interface SimulationStepData {
  icon: React.FC<{ className?: string }>;
  title: string;
  status: string; // Final status
  description: string;
  statusClasses: string;
  color: StepColor;
  logs: string[];
}

// --- Constants ---
const SIMULATION_STEPS: SimulationStepData[] = [
  {
    icon: AiChipIcon,
    title: 'Análisis de Solicitud',
    status: 'Completado',
    description: 'Petición: Planificar llegada de grupo "Conferencia Tech 2025" (30 personas, 15 habitaciones dobles) del 28 al 30 de agosto.',
    statusClasses: 'bg-success-light text-success-dark',
    color: 'info',
    logs: [
      '[NLP] Iniciando análisis de PNL (Procesamiento de Lenguaje Natural)...',
      '[EXTRACT] Entidades extraídas: Grupo="Conferencia Tech 2025", Cantidad=30, Habitaciones=15.',
      '[VALIDATE] Petición validada. Iniciando orquestación interdepartamental.'
    ]
  },
  {
    icon: BedIcon,
    title: 'Módulo de Habitaciones',
    status: 'Completado',
    description: 'Disponibilidad confirmada. 15 habitaciones dobles han sido bloqueadas y pre-asignadas para optimizar el check-in.',
    statusClasses: 'bg-success-light text-success-dark',
    color: 'success',
    logs: [
      '[API] Consultando disponibilidad de habitaciones dobles...',
      '[DB] Respuesta: 25 habitaciones dobles disponibles.',
      '[ACTION] Bloqueando 15 habitaciones (IDs: 301-315) en el sistema.',
      '[OPTIMIZE] Pre-asignación optimizada para agrupar en el mismo piso.'
    ]
  },
  {
    icon: BoxIcon,
    title: 'Módulo de Inventario',
    status: '¡Alerta de Stock Crítico!',
    description: 'Stock de "Amenities Kit de Bienvenida" es insuficiente. Stock actual: 50, Necesario: 80. Se ha enviado una notificación al Jefe de Compras.',
    statusClasses: 'bg-warning-light text-warning-dark',
    color: 'warning',
    logs: [
      '[QUERY] Calculando necesidad de "Amenities Kit de Bienvenida": 30 kits.',
      '[DB] Consultando stock actual... Stock: 50 unidades.',
      '[RULE] Evaluando regla de stock mínimo (se requiere 50 de colchón + 30 de necesidad = 80).',
      '[ALERT] ¡Stock crítico detectado! (Actual: 50, Requerido: 80).',
      '[NOTIFY] Notificación enviada a Jefe de Compras (Telegram/Email).'
    ]
  },
  {
    icon: ClipboardListIcon,
    title: 'Módulo de Personal y Tareas',
    status: 'Completado',
    description: 'Identificado equipo de Housekeeping de turno. 15 tareas de "Preparación Especial de Habitación" asignadas a "Equipo A" para el 27 de agosto.',
    statusClasses: 'bg-success-light text-success-dark',
    color: 'success',
    logs: [
      '[HR] Identificando personal de Housekeeping disponible para el 27 de agosto.',
      '[SCHEDULE] Equipo "A" (5 personas) confirmado como responsable.',
      '[TASK-GEN] Creando 15 tareas de "Preparación Especial Habitación".',
      '[ASSIGN] Tareas asignadas a la líder del Equipo "A" en el sistema.'
    ]
  },
  {
    icon: CurrencyDollarIcon,
    title: 'Análisis Financiero Preliminar',
    status: 'Completado',
    description: 'Ingreso estimado del grupo: **$4,200**. Costo operativo asociado (insumos, horas extra de personal): **$350**. **Margen de beneficio proyectado: 91.6%**.',
    statusClasses: 'bg-success-light text-success-dark',
    color: 'success',
    logs: [
      '[CALC] Calculando ingreso estimado: 15 habs * 2 noches * $140/noche = $4,200.',
      '[COST] Estimando costo operativo (amenities + personal): $350.',
      '[PROFIT] Calculando margen proyectado: 91.6%.',
      '[FINANCE] Datos financieros preliminares registrados.'
    ]
  },
  {
    icon: SparklesIcon,
    title: 'Orquestación Finalizada',
    status: 'Éxito con Alertas',
    description: 'El evento ha sido coordinado. Se han bloqueado 15 habitaciones, generado 1 alerta de inventario, asignado 15 tareas y realizado un análisis financiero preliminar. Todos los departamentos están sincronizados.',
    statusClasses: 'bg-primary-light text-primary-dark',
    color: 'primary',
    logs: [
      '[VERIFY] Verificación de consistencia final... OK.',
      '[CALENDAR] Evento "Conferencia Tech 2025" guardado en calendario del hotel.',
      '[SUMMARY] Proceso completado con 1 alerta pendiente de resolución.'
    ]
  }
];


// --- Sub-Components ---

const FormattedDescription: React.FC<{ text: string }> = ({ text }) => {
  const parts = text.split(/(\*\*.*?\*\*)/g).filter(Boolean);
  return (
    <>
      {parts.map((part, index) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return <strong key={index} className="font-semibold text-slate-900">{part.slice(2, -2)}</strong>;
        }
        return part;
      })}
    </>
  );
};

const StepItem: React.FC<{ step: SimulationStepData; revealedLogs: string[] }> = ({ step, revealedLogs }) => {
  const Icon = step.icon;
  const isProcessing = revealedLogs.length < step.logs.length;
  const currentStatus = isProcessing ? 'Procesando...' : step.status;
  const currentStatusClasses = isProcessing ? 'bg-slate-200 text-slate-700 animate-pulse' : step.statusClasses;

  const colorClasses: Record<StepColor, { bg: string, text: string, border: string }> = {
    success: { bg: 'bg-success-light', text: 'text-success-dark', border: 'border-success' },
    warning: { bg: 'bg-warning-light', text: 'text-warning-dark', border: 'border-warning' },
    info: { bg: 'bg-info-light', text: 'text-info-dark', border: 'border-info' },
    primary: { bg: 'bg-primary-light', text: 'text-primary-dark', border: 'border-primary' }
  };
  const stepColors = colorClasses[step.color];

  const renderLog = (log: string) => {
    const match = log.match(/^(\[.*?\])(.*)$/);
    if (match) {
      return (
        <p className="text-xs text-slate-500 font-mono animate-fade-in">
          <strong className="text-slate-600">{match[1]}</strong>{match[2]}
        </p>
      );
    }
    return <p className="text-xs text-slate-500 font-mono animate-fade-in">{log}</p>;
  };

  return (
    <div className={cn("flex items-start gap-4 p-4 bg-white rounded-xl animate-fade-in shadow-sm border-l-4", stepColors.border)}>
      <div className={cn("flex-shrink-0 mt-1 p-2 rounded-lg", stepColors.bg)}>
        <Icon className={cn("w-6 h-6", stepColors.text)} />
      </div>
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-2 flex-wrap">
          <h4 className="font-semibold text-slate-800">{step.title}</h4>
          <span className={cn('text-xs font-semibold px-2 py-0.5 rounded-full flex items-center gap-1', currentStatusClasses)}>
            {step.status === '¡Alerta de Stock Crítico!' && !isProcessing && <ExclamationTriangleIcon className="w-3 h-3" />}
            {currentStatus}
          </span>
        </div>

        <div className="mt-2 pl-4 border-l-2 border-slate-200 space-y-1.5">
          {revealedLogs.map((log, index) => <React.Fragment key={index}>{renderLog(log)}</React.Fragment>)}
        </div>

        {!isProcessing && (
          <p className="text-sm text-slate-700 mt-3 pt-3 border-t border-slate-200/60 animate-fade-in">
            <FormattedDescription text={step.description} />
          </p>
        )}
      </div>
    </div>
  );
};


const OrchestrationModal: React.FC<{ isOpen: boolean; onClose: () => void; }> = ({ isOpen, onClose }) => {
  const [visibleSteps, setVisibleSteps] = useState<SimulationStepData[]>([]);
  const [revealedLogs, setRevealedLogs] = useState<Record<number, string[]>>({});
  const [progress, setProgress] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const totalSteps = SIMULATION_STEPS.length;

  useEffect(() => {
    if (!isOpen) return;

    setVisibleSteps([]);
    setRevealedLogs({});
    setProgress(0);
    setIsFinished(false);

    let stepIndex = -1;
    const timeouts: ReturnType<typeof setTimeout>[] = [];

    const scheduleNextStep = () => {
      stepIndex++;
      if (stepIndex >= totalSteps) {
        const finalTimeout = setTimeout(() => setIsFinished(true), 700);
        timeouts.push(finalTimeout);
        return;
      }

      const currentStepData = SIMULATION_STEPS[stepIndex];
      setVisibleSteps(prev => [...prev, currentStepData]);
      setProgress(p => p + (100 / totalSteps));

      currentStepData.logs.forEach((log, logIndex) => {
        const logTimeout = setTimeout(() => {
          setRevealedLogs(prev => ({
            ...prev,
            [stepIndex]: [...(prev[stepIndex] || []), log]
          }));
        }, (logIndex + 1) * 700);
        timeouts.push(logTimeout);
      });

      const totalLogTime = currentStepData.logs.length * 700;
      const delayForNextStep = totalLogTime + 1500;
      const nextStepTimeout = setTimeout(scheduleNextStep, delayForNextStep);
      timeouts.push(nextStepTimeout);
    };

    scheduleNextStep();

    return () => {
      timeouts.forEach(clearTimeout);
    };
  }, [isOpen, totalSteps]);

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Orquestando Solicitud de Grupo...">
      <div className="space-y-4">
        <div>
          <p className="text-xs text-slate-500 mb-1 text-center">Progreso de la Orquestación</p>
          <div className="w-full bg-slate-200 rounded-full h-2.5">
            <div
              className="bg-primary h-2.5 rounded-full transition-all duration-1000 ease-out"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>
        <div className="space-y-3 max-h-[60vh] overflow-y-auto p-2 bg-slate-50/80 rounded-lg">
          {visibleSteps.map((step, index) => (
            <StepItem key={index} step={step} revealedLogs={revealedLogs[index] || []} />
          ))}
        </div>

        {isFinished && (
          <div className="mt-4 p-4 bg-slate-50 border border-slate-200/80 rounded-xl animate-fade-in">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary-light rounded-lg">
                <AiChipIcon className="w-6 h-6 text-primary-dark" />
              </div>
              <h4 className="text-md font-bold text-slate-800">Resumen del Orquestador</h4>
            </div>
            <div className="text-sm text-slate-600 mt-3 pl-1 space-y-2">
              <p>¡Listo! He completado la planificación para la <strong>"Conferencia Tech 2025"</strong>. Aquí está el resumen:</p>
              <ul className="list-disc list-inside space-y-1.5 pl-2">
                <li>He reservado y pre-asignado <strong>15 habitaciones dobles</strong>, optimizando su ubicación.</li>
                <li>He generado y enviado una <strong className="text-warning-dark">alerta crítica de inventario</strong> por los kits de bienvenida.</li>
                <li>El equipo de Housekeeping ya tiene asignadas las <strong>15 tareas de preparación especial</strong>.</li>
                <li>He realizado un análisis financiero con un margen proyectado del <strong>91.6%</strong>.</li>
              </ul>
              <p className="pt-2 border-t border-slate-200/80">Todo está sincronizado y listo para la llegada del grupo.</p>
            </div>
          </div>
        )}
        {isFinished && (
          <div className="pt-4 text-right animate-fade-in">
            <Button onClick={onClose}>
              Entendido
            </Button>
          </div>
        )}
      </div>
    </Modal>
  );
};


// --- Main Component ---
const OrchestrationSimulation: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <Card>
        <CardHeader className="flex items-center gap-3">
          <div className="p-2 bg-accent-light rounded-lg">
            <AiChipIcon className="w-6 h-6 text-accent" />
          </div>
          <h3 className="text-lg font-bold text-slate-800">Orquestador de Eventos</h3>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-slate-500 mb-4">
            Observe en tiempo real cómo la IA coordina automáticamente múltiples departamentos para gestionar eventos complejos.
          </p>
          <Button onClick={() => setIsModalOpen(true)} className="w-full">
            <SparklesIcon className="w-4 h-4 mr-2" />
            Iniciar Orquestación
          </Button>
        </CardContent>
      </Card>

      <OrchestrationModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
};

export default OrchestrationSimulation;




