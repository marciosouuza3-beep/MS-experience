export interface ThemeTokens {
  theme: "dark" | "light";
  colors: {
    background: string;
    surface: string;
    primary: string;
    secondary: string;
    success: string;
    text: string;
    textSecondary: string;
    border: string;
  };
  typography: {
    fontFamily: string;
  };
}

export interface Orcamento {
  id: string;
  cliente: string;
  cnpj: string;
  valor: number;
  status: "pendente" | "aprovado" | "faturado" | "cancelado";
  data: string;
  projeto: string;
  emissaoART: boolean;
  memorialDescritivo: boolean;
}

export interface NFSe {
  protocolo: string;
  numero: number;
  status: string;
  xmlUrl: string;
  pdfUrl: string;
}
