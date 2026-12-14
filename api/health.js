export const runtime = "nodejs24.x";

export default async function handler(req, res) {
  if (req.method !== "GET") return res.status(405).json({ error: "Method Not Allowed" });
  return res.status(200).json({
    ok: true,
    service: "askalni-ai",
    storyEngine: "gemini",
    storyEngineConfigured: Boolean(process.env.GEMINI_API_KEY),
    videoEngine: "agnes",
    videoEngineConfigured: Boolean(process.env.AGNES_API_KEY),
    runwayEngineConfigured: Boolean(process.env.RUNWAYML_API_SECRET),
    node: process.version
  });
}