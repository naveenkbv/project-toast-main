import React, { useState } from "react";

import ToastPlayground from "../ToastPlayground";
import Footer from "../Footer";
import ToastProvider from "../ToastProvider/ToastProvider";

function App() {
  const [count, setCount] = useState(1);
  console.log("app")
  return (
    <>
      <ToastProvider>
        <ToastPlayground />
      </ToastProvider>

      <button onClick={() => setCount(count + 1)}>click -{count}</button>
      <Footer />
    </>
  );
}

export default App;
