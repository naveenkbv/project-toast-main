import React, { createContext, useCallback, useEffect, useMemo, useState } from "react";

export const ToastContext = createContext();
const ToastProvider = ({ children }) => {
  console.log("toast provider");
  const [toasts, setToasts] = useState(() => {
    return [
      {
        id: crypto.randomUUID(),
        message: "hi login successful",
        variant: "success",
      },

      {
        id: crypto.randomUUID(),
        message: "something went wrong",
        variant: "error",
      },
    ];
  });

  const createToast = useCallback((message, variant) => {
    const newToastObject = {
      id: crypto.randomUUID(),
      // message: message,
      // variant: variant,
      message,
      variant,
    };

    // const newToastArr = [...toasts, newToastObject];
    // setToasts(newToastArr);
    setToasts((toasts) => [...toasts, newToastObject]);
  }, []);

  const deleteToast = useCallback((id) => {
    // const filteredToastArr =  toasts.filter((toast) => toast.id !== id);
    // // console.log(filteredToastArr);
    // setToasts(filteredToastArr);
    setToasts((toasts) => toasts.filter((toast) => toast.id !== id));
  }, []);

  useEffect(() => {
    const clearToasts = (e) => {
      console.log("clear");
      if (e.code === "Escape") {
        setToasts([]);
      }
    };
    window.addEventListener("keydown", clearToasts);

    return () => window.removeEventListener("keydown", clearToasts);
  }, []);

  const value = useMemo(() => {
    return { toasts, createToast, deleteToast };
  }, [toasts, createToast, deleteToast]);
  // const value = { toasts, createToast, deleteToast };

  return (
    <ToastContext.Provider value={value}>{children}</ToastContext.Provider>
  );
};
export default React.memo(ToastProvider);
