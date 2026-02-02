import "dotenv/config";
import express from "express";
import rootRouter from "./routes/index.js";

const app = express();
app.use(express.json());
const PORT = process.env.PORT!;

app.use("/api", rootRouter);
app.get("/api/health", (_, res) => { res.json({ status: "ok" }); });

app.listen(PORT, () => { console.log(`Server is runing on http://localhost:${PORT}`); });

export default app;