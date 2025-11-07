import React, { useState } from "react";

import Button from "../Button";

import styles from "./ToastPlayground.module.css";
import ToastShelf from "../ToastShelf/ToastShelf";
import { ToastContext } from "../ToastProvider/ToastProvider";
import { useContext } from "react";
// import Toast from "../Toast/Toast";

const VARIANT_OPTIONS = ["notice", "warning", "success", "error"];

function ToastPlayground() {
  console.log("playground");
  const [message, setMessage] = useState("");
  const [variant, setVariant] = useState("");
  // const [renderToast, setRenderToast] = useState(false);

  const { createToast } = useContext(ToastContext);

  return (
    <div className={styles.wrapper}>
      <header>
        <img alt="Cute toast mascot" src="/toast.png" />
        <h1>Toast Playground</h1>
      </header>

      <ToastShelf />

      <form
        onSubmit={(e) => {
          e.preventDefault();
          createToast(message, variant);
          setMessage("");
          setVariant("");
        }}
        className={styles.controlsWrapper}
      >
        <div className={styles.row}>
          <label
            htmlFor="message"
            className={styles.label}
            style={{ alignSelf: "baseline" }}
          >
            Message
          </label>
          <div className={styles.inputWrapper}>
            <textarea
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              id="message"
              className={styles.messageInput}
            />
          </div>
        </div>

        <div className={styles.row}>
          <div className={styles.label}>Variant</div>
          <div className={`${styles.inputWrapper} ${styles.radioWrapper}`}>
            {VARIANT_OPTIONS.map((option) => {
              const optionKey = `variant-${option}`;

              return (
                <label key={optionKey} htmlFor={optionKey}>
                  <input
                    required
                    id={optionKey}
                    type="radio"
                    name="variant"
                    value={option}
                    onChange={(e) => setVariant(e.target.value)}
                    checked={option === variant}
                  />
                  {option}
                </label>
              );
            })}
          </div>
        </div>

        <div className={styles.row}>
          <div className={styles.label} />
          <div className={`${styles.inputWrapper} ${styles.radioWrapper}`}>
            {/* <Button onClick={() => setRenderToast(true)}>Pop Toast!</Button> */}
            <Button>Pop Toast!</Button>
          </div>
        </div>
      </form>
    </div>
  );
}

export default React.memo(ToastPlayground);
