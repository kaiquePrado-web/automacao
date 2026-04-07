import express from "express";
import cors from "cors";
import path from "path";
import os from "os";
import fs from "fs";

import csgSimulacaoRoutes from "./routes/csgSimulacao.routes.js";
import roboFVERoutes from "./routes/roboFVE.routes.js";

const app = express();

// ================= CONFIG BASE =================
app.use(cors());
app.use(express.json());

// ================= DIRETÓRIO BASE =================
const baseDir =
  process.env.APPDATA ||
  process.env.LOCALAPPDATA ||
  path.join(os.homedir(), "AppData", "Roaming");

// ================= PASTAS DE OUTPUT =================
const dataRoot = path.join(baseDir, "robo-santander-data");

const outputDirCSG = path.join(dataRoot, "outputs");
const outputDirFVE = path.join(dataRoot, "fve", "outputs");

// ================= GARANTE QUE AS PASTAS EXISTEM =================
if (!fs.existsSync(outputDirCSG)) {
  fs.mkdirSync(outputDirCSG, { recursive: true });
}

if (!fs.existsSync(outputDirFVE)) {
  fs.mkdirSync(outputDirFVE, { recursive: true });
}

// ================= ARQUIVOS ESTÁTICOS =================
// CSG
app.use("/outputs", express.static(outputDirCSG));

// FVE
app.use("/outputs/fve", express.static(outputDirFVE));

// ================= ROTAS =================
app.use("/api/csg-simulacao", csgSimulacaoRoutes);
app.use("/api/fve-simulacao", roboFVERoutes);

// ================= ROTA TESTE =================
app.get("/", (req, res) => {
  res.json({
    status: "OK",
    message: "API rodando 🚀",
    rotas: {
      csg: "/api/csg-simulacao",
      fve: "/api/fve-simulacao",
    },
    outputs: {
      csg: "/outputs",
      fve: "/outputs/fve",
    },
  });
});

// ================= START =================
const PORT = 3000;

app.listen(PORT, () => {
  console.log(`🚀 Backend rodando em http://localhost:${PORT}`);
  console.log(`📁 Outputs CSG disponíveis em http://localhost:${PORT}/outputs`);
  console.log(`📁 Outputs FVE disponíveis em http://localhost:${PORT}/outputs/fve`);
});