import { buildJkHandoff } from "../../src/lib/jk-handoff.server";
export { buildJkHandoff };
export default function handler(req: any, res: any) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Método inválido." });
  }
  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body;
    return res.status(200).json(buildJkHandoff(body));
  } catch {
    return res.status(400).json({ error: "Revise o pedido e os dados." });
  }
}
