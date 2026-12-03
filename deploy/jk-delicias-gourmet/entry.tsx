import React from "react";
import { createRoot } from "react-dom/client";
import {
  JkDeliciasGourmetPage,
  type JkHandoffInput,
} from "../../src/components/site/JkDeliciasGourmetPage";
async function standaloneHandoff(data: JkHandoffInput) {
  const res = await fetch("/api/order", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("handoff");
  const result = await res.json();
  if (typeof result.redirect !== "string") throw new Error("handoff");
  const target = new URL(result.redirect);
  if (target.protocol !== "https:" || target.hostname !== "wa.me") throw new Error("handoff");
  return target.href;
}
createRoot(document.getElementById("root")!).render(
  <JkDeliciasGourmetPage standaloneHandoff={standaloneHandoff} />,
);
