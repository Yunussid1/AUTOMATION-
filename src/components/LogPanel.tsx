import type { LogEntry } from '@/types';
import { cn } from '@/utils/cn';

interface LogPanelProps {
  logs: LogEntry[];
  isOpen: boolean;
  onToggle: () => void;
}

export function LogPanel({ logs, isOpen, onToggle }: LogPanelProps) {
  const statusColors = {
    success: 'bg-green-100 text-green-700 border-green-200',
    error: 'bg-red-100 text-red-700 border-red-200',
    warning: 'bg-amber-100 text-amber-700 border-amber-200',
    info: 'bg-blue-100 text-blue-700 border-blue-200',
  };

  const statusIcons = {
    success: '✓',
    error: '✕',
    warning: '⚠',
    info: 'ℹ',
  };

  return (
    <div
      className={cn(
        'fixed bottom-0 right-0 bg-white shadow-2xl border-l border-t border-slate-200 transition-all duration-300 z-50',
        isOpen ? 'w-96 h-80' : 'w-48 h-12'
      )}
    >
      <button
        onClick={onToggle}
        className="absolute top-0 left-0 right-0 h-12 px-4 flex items-center justify-between bg-slate-800 text-white"
      >
        <span className="flex items-center gap-2">
          <span>📋</span>
          <span className="font-medium">Activity Log</span>
        </span>
        <span className="flex items-center gap-2">
          <span className="text-xs bg-slate-700 px-2 py-0.5 rounded-full">{logs.length}</span>
          <span className={cn('transition-transform', isOpen && 'rotate-180')}>▲</span>
        </span>
      </button>

      {isOpen && (
        <div className="pt-12 h-full overflow-y-auto">
          {logs.length === 0 ? (
            <div className="p-4 text-center text-slate-400">
              <p>No activity yet</p>
            </div>
          ) : (
            <div className="p-2 space-y-2">
              {logs.slice().reverse().map((log) => (
                <div
                  key={log.id}
                  className={cn(
                    'p-3 rounded-lg border',
                    statusColors[log.status]
                  )}
                >
                  <div className="flex items-start gap-2">
                    <span className="font-bold">{statusIcons[log.status]}</span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-medium text-sm truncate">{log.action}</span>
                        <span className="text-xs opacity-70 shrink-0">
                          {new Date(log.timestamp).toLocaleTimeString()}
                        </span>
                      </div>
                      <p className="text-xs mt-1 opacity-80">{log.message}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
