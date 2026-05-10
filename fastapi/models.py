from sqlalchemy import Column, Integer, String, Float, Boolean, ForeignKey, DateTime
from sqlalchemy.orm import relationship
from sqlalchemy.ext.declarative import declarative_base
from datetime import datetime

Base = declarative_base()

class Cliente(Base):
    __tablename__ = "clientes"
    
    id = Column(Integer, primary_key=True, index=True)
    nome = Column(String, index=True)
    cnpj = Column(String, unique=True, index=True)
    email = Column(String)
    telefone = Column(String)
    
    orcamentos = relationship("OrcamentoTecnico", back_populates="cliente")

class OrcamentoTecnico(Base):
    __tablename__ = "orcamentos_tecnicos"
    
    id = Column(Integer, primary_key=True, index=True)
    codigo = Column(String, unique=True, index=True)
    slug = Column(String, unique=True)
    escopo = Column(String)
    valor = Column(Float)
    status = Column(String, default="pendente") # pendente, aprovado, faturado, cancelado
    
    emissao_art = Column(Boolean, default=False)
    memorial_descritivo = Column(Boolean, default=False)
    
    cliente_id = Column(Integer, ForeignKey("clientes.id"))
    cliente = relationship("Cliente", back_populates="orcamentos")
    
    nota_fiscal = relationship("NotaFiscal", back_populates="orcamento", uselist=False)
    
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

class NotaFiscal(Base):
    __tablename__ = "notas_fiscais"
    
    id = Column(Integer, primary_key=True, index=True)
    numero = Column(Integer)
    protocolo = Column(String)
    status = Column(String) # processado, erro, cancelado
    xml_url = Column(String)
    pdf_url = Column(String)
    
    orcamento_id = Column(Integer, ForeignKey("orcamentos_tecnicos.id"))
    orcamento = relationship("OrcamentoTecnico", back_populates="nota_fiscal")
    
    data_emissao = Column(DateTime, default=datetime.utcnow)
