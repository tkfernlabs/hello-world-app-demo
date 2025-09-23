import React from 'react';

interface AlertProps {
  type: 'success' | 'error' | 'info';
  message: string;
  onClose?: () => void;
}

const Alert: React.FC<AlertProps> = ({ type, message, onClose }) => {
  const getAlertStyles = () => {
    switch (type) {
      case 'success':
        return {
          gradient: 'from-green-400 to-emerald-500',
          icon: '✅',
          shadow: 'shadow-green-500/50',
        };
      case 'error':
        return {
          gradient: 'from-red-400 to-pink-500',
          icon: '❌',
          shadow: 'shadow-red-500/50',
        };
      case 'info':
        return {
          gradient: 'from-blue-400 to-cyan-500',
          icon: 'ℹ️',
          shadow: 'shadow-blue-500/50',
        };
      default:
        return {
          gradient: 'from-gray-400 to-gray-500',
          icon: '💬',
          shadow: 'shadow-gray-500/50',
        };
    }
  };

  const styles = getAlertStyles();

  return (
    <div 
      className={`relative mb-6 animate-slideInRight overflow-hidden rounded-2xl ${styles.shadow} shadow-xl`}
      role="alert"
    >
      <div className={`bg-gradient-to-r ${styles.gradient} p-1`}>
        <div className="bg-white/10 backdrop-blur-lg p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-2xl animate-bounce">{styles.icon}</span>
              <span className="text-white font-bold text-lg drop-shadow-lg">{message}</span>
            </div>
            {onClose && (
              <button
                onClick={onClose}
                className="ml-4 p-2 bg-white/20 rounded-full hover:bg-white/30 transition-all duration-300 transform hover:scale-110 hover:rotate-90"
                aria-label="Close alert"
              >
                <svg
                  className="fill-current h-5 w-5 text-white"
                  role="button"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                >
                  <title>Close</title>
                  <path d="M14.348 14.849a1.2 1.2 0 0 1-1.697 0L10 11.819l-2.651 3.029a1.2 1.2 0 1 1-1.697-1.697l2.758-3.15-2.759-3.152a1.2 1.2 0 1 1 1.697-1.697L10 8.183l2.651-3.031a1.2 1.2 0 1 1 1.697 1.697l-2.758 3.152 2.758 3.15a1.2 1.2 0 0 1 0 1.698z" />
                </svg>
              </button>
            )}
          </div>
        </div>
      </div>
      {/* Animated shine effect */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 transform -translate-x-full animate-shine"></div>
    </div>
  );
};

export default Alert;
