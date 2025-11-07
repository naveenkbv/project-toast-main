import Toast from "../Toast";
import styles from "./ToastShelf.module.css";
import { ToastContext } from "../ToastProvider/ToastProvider";
import React, { useContext } from "react";
function ToastShelf() {
  console.log("toast shelf");
  const { toasts } = useContext(ToastContext);
  return (
    <ol className={styles.wrapper}>
      {toasts.map((toast) => {
        return (
          <li key={toast.id} className={styles.toastWrapper}>
            <Toast id={toast.id} variant={toast.variant}>
              {toast.message}
            </Toast>
          </li>
        );
      })}
    </ol>
  );
}

export default React.memo(ToastShelf);

//  <li className={styles.toastWrapper}>
//         <Toast variant="notice">Example notice toast</Toast>
//       </li>
//       <li className={styles.toastWrapper}>
//         <Toast variant="error">Example error toast</Toast>
//       </li>
