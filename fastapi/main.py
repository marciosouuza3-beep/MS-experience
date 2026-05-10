from fastapi import FastAPI, HTTPException, Depends
from typing import List, Optional
from pydantic import BaseModel
from datetime import datetime

app = FastAPI(title="Ms EXPERIENCE API - Gestão Fiscal")

# --- Design Tokens Definition ---
DESIGN_TOKENS = {
    "theme": "dark",
    "colors": {
        "background": "#0b0e14",
        "surface": "#161b22",
        "primary": "#0072ff",
        "secondary": "#00c6ff",
        "success": "#34d399"
    }
}

# --- Pydantic Schemas ---
class OrcamentoIn(BaseModel):
    cliente_id: int
    escopo: str
    valor: float
    emissao_art: bool = False
    memorial_descritivo: bool = False

class OrcamentoOut(OrcamentoIn):
    id: int
    codigo: str
    status: str
    created_at: datetime

# --- Endpoints ---

@app.get("/api/system/theme")
async def get_theme():
    """Retorna os Design Tokens da identidade visual (Single Source of Truth)"""
    return DESIGN_TOKENS

@app.post("/api/orcamentos", response_model=OrcamentoOut)
async def create_orcamento(orcamento: OrcamentoIn):
    """Cria um novo orçamento técnico"""
    # Lógica de persistência (Banco de Dados) aqui
    return {
        "id": 1,
        "codigo": "ORC-2024-001",
        "status": "pendente",
        "created_at": datetime.now(),
        **orcamento.dict()
    }

@app.post("/api/fiscal/emitir-nfse")
async def emitir_nfse(orcamento_id: int):
    """Gera a NFSe via integração com API de prefeitura (ex: PlugNotas)"""
    # 1. Busca orçamento no BD
    # 2. Envia para provedor fiscal
    # 3. Atualiza status no BD
    return {
        "status": "success",
        "nfse_protocolo": "PROT-998877",
        "nfse_numero": 1234,
        "message": "Nota Fiscal emitida com sucesso via PlugNotas"
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
