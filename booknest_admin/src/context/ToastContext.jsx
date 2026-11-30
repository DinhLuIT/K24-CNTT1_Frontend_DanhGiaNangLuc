import { createContext, useContext, useEffect, useState } from 'react';

const ToastContext = createContext(() => {});

// Bọc ngoài các route để toast vẫn hiện sau khi navigate('/products').
export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null); // { id, message }

  useEffect(() => {
    if (!toast) return undefined;
    const id = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(id);
  }, [toast]);

  const showToast = (message) => setToast({ id: Date.now(), message });

  return (
    <ToastContext.Provider value={showToast}>
      {children}
      {toast && (
        <div className="toast" data-testid="toast" role="status" key={toast.id}>
          {toast.message}
        </div>
      )}
    </ToastContext.Provider>
  );
}

export function useToast() {
  return useContext(ToastContext);
}
