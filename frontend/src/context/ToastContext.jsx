import { createContext, useCallback, useContext, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const ToastContext = createContext(null);
let nextId = 1;

export function ToastProvider({children}){
    const [toasts, setToasts] = useState([]);

    const dismiss = useCallback((id) => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
    }, []);

    const showToast = useCallback(
        (message, {type = "success", action, duration = 4000} = {}) => {
            const id = nextId++;
            setToasts((prev) => [...prev, {id, message, type, action}]);
            setTimeout(() => dismiss(id), duration);
            return id;
        },
        [dismiss]
    );

    return (
        <ToastContext.Provider value={showToast}>
            {children}

            <div className="toast-container" aria-live="polite">
                <AnimatePresence>
                    {toasts.map((toast) => (
                        <motion.div
                            key={toast.id}
                            layout
                            className={`toast toast-${toast.type}`}
                            initial={{opacity: 0, y: 24, scale: 0.95}}
                            animate={{opacity: 1, y: 0, scale: 1}}
                            exit={{opacity: 0, x: 80, transition: {duration: 0.2}}}
                            transition={{type:"spring", stiffness: 400, damping: 30}}
                        >
                            <span className="toast-message">{toast.message}</span>

                            {toast.action && (
                                <button className="toast-action" onClick={() => {toast.action.onClick(); dismiss(toast.id);}}>
                                    {toast.action.label}
                                </button>
                            )}

                            <button className="toast-clone" onClick={() => dismiss(toast.id)} aria-label="Dismiss">
                                X
                            </button>

                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        </ToastContext.Provider>
    );
}

export function useToast() {
    return useContext(ToastContext);
}