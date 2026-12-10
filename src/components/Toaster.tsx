import { useEffect, useState } from "react";
import { subscribeToast } from "../lib/demo";

type Item = { id: number; message: string };

/** Single global toast slot. Mounted once, near the router root. */
export default function Toaster() {
  const [items, setItems] = useState<Item[]>([]);

  useEffect(() => {
    let seq = 0;
    return subscribeToast((message) => {
      const id = ++seq;
      setItems((prev) => [...prev.slice(-2), { id, message }]);
      setTimeout(() => setItems((prev) => prev.filter((i) => i.id !== id)), 3600);
    });
  }, []);

  if (items.length === 0) return null;

  return (
    <div className="toaster" role="status" aria-live="polite">
      {items.map((i) => (
        <div className="toast" key={i.id}>
          {i.message}
        </div>
      ))}
    </div>
  );
}
