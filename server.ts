import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // --- Design Tokens (Single Source of Truth) ---
  const designTokens = {
    theme: "dark",
    colors: {
      background: "#0b0e14",
      surface: "#161b22",
      primary: "#0072ff",
      secondary: "#4169E1",
      success: "#34d399",
      text: "#f0f6fc",
      textSecondary: "#8b949e",
      border: "#30363d"
    },
    typography: {
      fontFamily: "Inter, sans-serif"
    }
  };

  // --- API Endpoints ---
  
  // 1. Get Design Tokens
  app.get("/api/system/theme", (req, res) => {
    res.json(designTokens);
  });

  // 2. Budget Management (Mock Database for Preview)
  let orcamentos = [
    {
      id: "ORC-2024-001",
      cliente: "TechEvents S.A.",
      cnpj: "12.345.678/0001-90",
      valor: 45000.00,
      status: "pendente",
      data: "2024-05-10",
      projeto: "Rigging Palco Principal - Festival Verão",
      emissaoART: true,
      memorialDescritivo: true
    },
    {
      id: "ORC-2024-002",
      cliente: "Logistix Brasil",
      cnpj: "98.765.432/0002-11",
      valor: 12500.00,
      status: "aprovado",
      data: "2024-05-09",
      projeto: "Supervisão Técnica de Estruturas Suspensas",
      emissaoART: false,
      memorialDescritivo: true
    }
  ];

  app.get("/api/orcamentos", (req, res) => {
    res.json(orcamentos);
  });

  app.post("/api/orcamentos", (req, res) => {
    const newOrcamento = {
      id: `ORC-2024-${(orcamentos.length + 1).toString().padStart(3, '0')}`,
      ...req.body,
      status: "pendente",
      data: new Date().toISOString().split('T')[0]
    };
    orcamentos.push(newOrcamento);
    res.status(201).json(newOrcamento);
  });

  // 3. Fiscal Automation
  app.post("/api/fiscal/emitir-nfse", (req, res) => {
    const { orcamentoId } = req.body;
    const orcamento = orcamentos.find(o => o.id === orcamentoId);

    if (!orcamento) {
      return res.status(404).json({ error: "Orçamento não encontrado" });
    }

    // Mock integration with PlugNotas
    const nfseResponse = {
      protocolo: `NFSE-${Math.floor(Math.random() * 1000000)}`,
      numero: Math.floor(Math.random() * 10000),
      status: "processado",
      xmlUrl: "https://mock-api.plugnotas.com.br/xml/123",
      pdfUrl: "https://mock-api.plugnotas.com.br/pdf/123"
    };

    // Update budget status
    orcamento.status = "faturado";

    res.json({
      message: "NFSe emitida com sucesso!",
      nfse: nfseResponse
    });
  });

  // --- Vite Middleware for Development ---
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Serve static files in production
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

startServer();
