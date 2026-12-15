// 2026-12-14 - Accordion: expandable FAQ sections, one open at a time.
import { useState } from "react";

const ITEMS = [
  { id: "shipping", title: "How long does shipping take?", body: "Orders leave within 2 business days and usually arrive in 3-5 business days." },
  { id: "returns", title: "What is the return policy?", body: "Unused items can be returned within 30 days for a full refund." },
  { id: "support", title: "How do I contact support?", body: "Email support@example.com and we reply within one business day." },
];

export default function Accordion({ items = ITEMS }) {
  const [openId, setOpenId] = useState(items[0]?.id ?? null);
  return (
    <div style={{ maxWidth: 520, fontFamily: "system-ui, sans-serif" }}>
      {items.map((item) => {
        const open = openId === item.id;
        return (
          <div key={item.id} style={{ border: "1px solid #ddd", borderRadius: 8, marginBottom: 8 }}>
            <button
              type="button"
              aria-expanded={open}
              onClick={() => setOpenId(open ? null : item.id)}
              style={{ width: "100%", textAlign: "left", padding: "12px 16px", background: "none", border: "none", cursor: "pointer", fontWeight: 600 }}
            >
              {item.title} <span aria-hidden="true">{open ? "-" : "+"}</span>
            </button>
            {open && <p style={{ margin: 0, padding: "0 16px 14px", color: "#444" }}>{item.body}</p>}
          </div>
        );
      })}
    </div>
  );
}
