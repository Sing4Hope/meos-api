let data = [];

export default async function handler(req, res) {
  if (req.method === "POST") {
    data.push(req.body);
    return res.status(200).json({ ok: true });
  }

  if (req.method === "GET") {
    return res.status(200).json(data);
  }

  res.status(405).json({ error: "Method not allowed" });
}
