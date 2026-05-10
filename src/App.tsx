/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  BarChart3, 
  FileText, 
  Users, 
  CheckCircle2, 
  AlertCircle, 
  Plus, 
  Send, 
  Download,
  LayoutDashboard,
  Calendar,
  Settings,
  Bell,
  Search,
  PenTool,
  Truck,
  Lock,
  ShieldCheck
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Orcamento, ThemeTokens } from './types';

export default function App() {
  const [theme, setTheme] = useState<ThemeTokens | null>(null);
  const [orcamentos, setOrcamentos] = useState<Orcamento[]>([]);
  const [loading, setLoading] = useState(true);
  const [showSplash, setShowSplash] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedClient, setSelectedClient] = useState<string | null>(null);
  const [notifications, setNotifications] = useState<{id: string, type: 'success' | 'error' | 'info', message: string}[]>([]);

  const addNotification = (type: 'success' | 'error' | 'info', message: string) => {
    const id = Math.random().toString(36).substr(2, 9);
    setNotifications(prev => [...prev, { id, type, message }]);
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 5000);
  };

  useEffect(() => {
    async function fetchData() {
      try {
        const [themeRes, orcamentosRes] = await Promise.all([
          fetch('/api/system/theme').then(res => res.json()),
          fetch('/api/orcamentos').then(res => res.json())
        ]);
        setTheme(themeRes);
        setOrcamentos(orcamentosRes);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
        // Ensure splash screen stays for a professional duration
        setTimeout(() => setShowSplash(false), 2200);
      }
    }
    fetchData();
  }, []);

  const stats = [
    { 
      label: 'Total Orçado', 
      value: `R$ ${orcamentos.reduce((acc, curr) => acc + curr.valor, 0).toLocaleString('pt-BR')}`, 
      icon: BarChart3, 
      color: '#0072ff' 
    },
    { 
      label: 'Conversão', 
      value: `${((orcamentos.filter(o => o.status === 'aprovado' || o.status === 'faturado').length / orcamentos.length) * 100).toFixed(1)}%`, 
      icon: CheckCircle2, 
      color: '#34d399' 
    },
    { 
      label: 'Pendências Fiscais', 
      value: orcamentos.filter(o => o.status === 'aprovado').length, 
      icon: AlertCircle, 
      color: '#4169E1' 
    }
  ];

  if (showSplash) {
    return (
      <div className="fixed inset-0 bg-[#0b0e14] z-[100] flex flex-col items-center justify-center overflow-hidden">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative"
        >
          {/* Stylized Mobile Crane Visual */}
          <div className="w-56 h-56 border-2 border-dashed border-[#4169E1]/20 rounded-full flex items-center justify-center relative">
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 border-t-2 border-[#4169E1] rounded-full opacity-20"
            />
            <div className="relative z-10 flex flex-col items-center">
              <motion.div
                initial={{ y: 20, scale: 0.8, opacity: 0 }}
                animate={{ y: 0, scale: 1, opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="mb-6 text-[#0072ff]"
              >
                <div className="relative w-48 h-32 flex items-end justify-center">
                  <svg viewBox="0 0 200 120" className="w-full h-full fill-current drop-shadow-[0_0_15px_rgba(0,114,255,0.4)]">
                    <rect x="20" y="85" width="160" height="15" rx="2" />
                    {[35, 60, 85, 110, 135, 160].map(x => (
                      <circle key={x} cx={x} cy="100" r="6" className="fill-[#0b0e14] stroke-current stroke-1" />
                    ))}
                    <path d="M140 85 L180 85 L175 65 L145 65 Z" />
                    <rect x="15" y="95" width="5" height="10" rx="1" />
                    <rect x="175" y="95" width="5" height="10" rx="1" />
                    <rect x="40" y="70" width="40" height="15" rx="2" />
                    <motion.g 
                      initial={{ rotate: 10 }}
                      animate={{ rotate: [-35, -40, -35] }}
                      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                      className="origin-[50px_75px]"
                    >
                      <rect x="45" y="68" width="120" height="10" rx="1" />
                      <motion.rect 
                        x="100" y="70" width="80" height="6" rx="1"
                        animate={{ x: [100, 130, 100] }}
                        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                      />
                      <motion.g
                        animate={{ rotate: [35, 40, 35] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                        className="origin-[200px_73px]"
                      >
                         <line x1="180" y1="73" x2="180" y2="110" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />
                         <path d="M177 110 L183 110 L180 115 Z" />
                      </motion.g>
                    </motion.g>
                  </svg>
                </div>
              </motion.div>
              <h1 className="text-2xl font-display font-black tracking-tighter text-white">Ms <span className="text-[#0072ff]">EXPERIENCE</span></h1>
              <div className="h-[2px] w-8 bg-[#4169E1] mt-2 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ x: -50 }}
                  animate={{ x: 50 }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                  className="w-full h-full bg-white shadow-[0_0_10px_rgba(65,105,225,1)]"
                />
              </div>
            </div>
          </div>
        </motion.div>
        
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-12 text-[#8b949e] text-[10px] font-bold uppercase tracking-[0.4em]"
        >
          {loading ? 'Initializing Core Engine...' : 'Rigging Systems Stable'}
        </motion.p>
      </div>
    );
  }

  function NavItem({ active, onClick, icon: Icon, label }: any) {
    return (
      <button
        onClick={onClick}
        className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-bold transition-all relative group ${
          active 
            ? 'text-[#0072ff] bg-[#0072ff]/10 border border-[#0072ff]/20' 
            : 'text-[#8b949e] hover:text-white hover:bg-white/5 border border-transparent'
        }`}
      >
        <Icon className={`w-4 h-4 ${active ? 'text-[#0072ff]' : 'text-[#8b949e] overflow-visible group-hover:scale-110 transition-transform'}`} />
        <span className="tracking-tight">{label}</span>
        {active && (
          <motion.div 
            layoutId="sidebar-nav-active"
            className="absolute left-0 w-1 h-4 bg-[#0072ff] rounded-r-full"
          />
        )}
      </button>
    );
  }

  function QuickAction({ icon: Icon, label, onClick }: any) {
    return (
      <button
        onClick={onClick}
        className="w-full flex items-center gap-3 px-4 py-2 text-[11px] font-bold text-[#8b949e] hover:text-white transition-all group"
      >
        <div className="w-6 h-6 rounded bg-[#161b22] border border-[#30363d] flex items-center justify-center group-hover:border-[#0072ff]/50 transition-colors">
          <Icon className="w-3 h-3 group-hover:text-[#0072ff] transition-colors" />
        </div>
        <span>{label}</span>
      </button>
    );
  }

  function StatusBadge({ status }: { status: string }) {
    const styles: any = {
      pendente: 'bg-[#f1e05a]/10 text-[#f1e05a] border-[#f1e05a]/20',
      aprovado: 'bg-[#34d399]/10 text-[#34d399] border-[#34d399]/20',
      faturado: 'bg-[#0072ff]/10 text-[#0072ff] border-[#0072ff]/20',
    };
    
    return (
      <div className={`px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-widest border inline-block ${styles[status] || styles.pendente}`}>
        {status}
      </div>
    );
  }

  function handleCreateOrcamento() {
    alert("Iniciando novo fluxo de orçamento técnico...");
  }

  function emitirNFSe(id: string) {
    const o = orcamentos.find(item => item.id === id);
    if (!o) return;
    
    addNotification('info', `Iniciando emissão de NFSe para ${o.projeto}...`);
    
    // Simulate API processing delay
    setTimeout(() => {
      // 90% success rate simulation
      if (Math.random() > 0.1) {
        setOrcamentos(prev => prev.map(item => 
          item.id === id ? { ...item, status: 'faturado' } : item
        ));
        addNotification('success', `NFSe emitida com sucesso para o projeto ${o.projeto}!`);
      } else {
        addNotification('error', `Falha na comunicação com a prefeitura para o projeto ${o.projeto}. Tente novamente.`);
      }
    }, 2500);
  }

  function NotificationToast({ n }: any) {
    const icons: any = {
      success: <CheckCircle2 className="w-5 h-5 text-[#34d399]" />,
      error: <AlertCircle className="w-5 h-5 text-red-500" />,
      info: <Send className="w-5 h-5 text-[#0072ff] animate-bounce" />,
    };

    const bgColors: any = {
      success: 'bg-[#0b0e14] border-[#34d399]/30',
      error: 'bg-[#0b0e14] border-red-500/30',
      info: 'bg-[#0b0e14] border-[#0072ff]/30',
    };

    return (
      <motion.div
        initial={{ opacity: 0, x: 50, scale: 0.9 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
        className={`flex items-center gap-4 p-4 rounded-xl border shadow-2xl backdrop-blur-md min-w-[320px] ${bgColors[n.type]}`}
      >
        <div className="flex-shrink-0">{icons[n.type]}</div>
        <div className="flex-1">
          <p className="text-xs font-bold text-white leading-tight uppercase tracking-tight">{n.type === 'info' ? 'Sistema' : n.type === 'success' ? 'Sucesso' : 'Erro Técnico'}</p>
          <p className="text-[11px] text-[#8b949e] mt-1">{n.message}</p>
        </div>
      </motion.div>
    );
  }

  function renderDashboard() {
    return (
      <div className="space-y-8 pb-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative h-[300px] rounded-3xl overflow-hidden border border-[#30363d] shadow-2xl group"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#0b0e14] via-[#0b0e14]/40 to-transparent z-10"></div>
          <img 
            src="https://images.unsplash.com/photo-1549463013-da2a0fc0996c?auto=format&fit=crop&q=80&w=1200&h=400" 
            alt="Mobile Crane" 
            className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-1000"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-y-0 left-0 flex flex-col justify-center p-12 z-20 max-w-xl">
            <div className="flex items-center gap-2 mb-4 text-[#4169E1] font-mono text-[10px] font-bold tracking-[0.2em] uppercase">
              <div className="w-1.5 h-1.5 rounded-full bg-[#4169E1] shadow-[0_0_8px_rgba(65,105,225,0.8)] animate-pulse"></div>
              Precision Engineering
            </div>
            <h1 className="text-3xl font-display font-bold text-white mb-3 leading-tight">
              Rigging Management & <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0072ff] to-[#4169E1]">Technical Projects</span>
            </h1>
            <div className="flex gap-3">
              <button onClick={handleCreateOrcamento} className="bg-[#0072ff] hover:bg-[#0061d9] text-white px-5 py-2.5 rounded-lg text-xs font-bold transition-all shadow-lg shadow-[#0072ff]/20">New Operation</button>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {stats.map((stat, i) => (
            <div key={stat.label} className="bg-[#161b22] p-4 rounded-xl border border-[#30363d] relative overflow-hidden group hover:border-[#0072ff]/50 transition-all">
              <span className="text-[9px] text-[#8b949e] font-bold uppercase tracking-wider block mb-1">{stat.label}</span>
              <span className="text-2xl font-bold text-white">{stat.value}</span>
            </div>
          ))}
        </div>

        <div className="bg-[#161b22] rounded-2xl border border-[#30363d] shadow-2xl overflow-hidden">
          <div className="px-6 py-4 border-b border-[#30363d] flex justify-between items-center">
            <h3 className="font-semibold text-xs font-display tracking-tight">Active Technical Proposals</h3>
            <button onClick={() => setActiveTab('orcamentos')} className="text-[9px] font-bold text-[#4169E1] uppercase tracking-widest hover:underline">Full Database</button>
          </div>
          <table className="w-full text-left">
            <thead className="text-[10px] text-[#8b949e] uppercase tracking-widest bg-[#0b0e14]/50">
              <tr>
                <th className="px-6 py-3">Project / Client</th>
                <th className="px-6 py-3">Value</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#30363d] text-xs">
              {orcamentos.slice(0, 5).map((orcamento) => (
                <tr key={orcamento.id} className="hover:bg-white/[0.05] cursor-pointer" onClick={() => setActiveTab('blueprint')}>
                  <td className="px-6 py-4">
                    <div className="font-medium text-white">{orcamento.projeto}</div>
                    <div className="text-[10px] text-[#8b949e]">{orcamento.cliente}</div>
                  </td>
                  <td className="px-6 py-4 font-mono text-[#f0f6fc]">R$ {orcamento.valor.toLocaleString()}</td>
                  <td className="px-6 py-4"><StatusBadge status={orcamento.status} /></td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-[#4169E1] p-1.5 hover:bg-[#4169E1]/10 rounded"><Search className="w-3.5 h-3.5" /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  function renderOrcamentos() {
    return (
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-display font-bold">Proposal Database</h2>
          <button onClick={handleCreateOrcamento} className="bg-[#0072ff] text-white px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-2">
            <Plus className="w-3 h-3" /> New Proposal
          </button>
        </div>
        <div className="bg-[#161b22] border border-[#30363d] rounded-xl overflow-hidden shadow-2xl">
          <table className="w-full text-left">
            <thead className="bg-[#0b0e14] text-[#8b949e] text-[9px] uppercase font-bold tracking-widest border-b border-[#30363d]">
              <tr>
                <th className="px-6 py-3">Code / Project</th>
                <th className="px-6 py-3">Value</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#30363d]">
              {orcamentos.map(o => (
                <tr key={o.id} className="hover:bg-white/[0.05] cursor-pointer" onClick={() => setActiveTab('blueprint')}>
                  <td className="px-6 py-3">
                    <div className="text-white font-medium text-xs">{o.projeto}</div>
                    <div className="text-[10px] text-[#8b949e]">{o.id} - {o.cliente}</div>
                  </td>
                  <td className="px-6 py-3 text-xs font-mono text-[#f0f6fc]">R$ {o.valor.toLocaleString()}</td>
                  <td className="px-6 py-3"><StatusBadge status={o.status} /></td>
                  <td className="px-6 py-3 text-right" onClick={(e) => e.stopPropagation()}>
                    <div className="flex items-center justify-end gap-2">
                       {o.status === 'aprovado' && (
                        <button onClick={() => emitirNFSe(o.id)} className="bg-[#34d399]/10 text-[#34d399] p-1.5 rounded hover:bg-[#34d399]/20" title="Emit NFSe">
                          <Send className="w-3 h-3" />
                        </button>
                       )}
                       <button className="text-[#4169E1] p-1.5 hover:bg-[#4169E1]/10 rounded"><Search className="w-3.5 h-3.5" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  function renderClientes() {
    const uniqueClients = [...new Set(orcamentos.map(o => o.cliente))];
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-display font-bold text-white">Base de Clientes</h2>
          <button 
            onClick={() => setActiveTab('cadastro-cliente')}
            className="bg-[#4169E1] hover:bg-[#4169E1]/80 text-white px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-2 transition-all shadow-lg shadow-[#4169E1]/20"
          >
            <Plus className="w-3.5 h-3.5" /> Adicionar Parceria
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {uniqueClients.map(client => (
            <div 
              key={client} 
              onClick={() => {
                setSelectedClient(client);
                setActiveTab('client-proposals');
              }}
              className="bg-[#161b22] border border-[#30363d] p-4 rounded-xl hover:border-[#0072ff]/50 transition-all group overflow-hidden cursor-pointer"
            >
              <h3 className="text-white font-bold mb-0.5 text-sm">{client}</h3>
              <p className="text-[11px] text-[#8b949e] mb-3">Parceiro Estratégico</p>
              <div className="flex justify-between items-center text-[10px] border-t border-[#30363d] pt-3">
                <span className="text-[#8b949e]">Total de Orçamentos:</span>
                <span className="text-white font-mono font-bold">{orcamentos.filter(o => o.cliente === client).length}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  function renderCadastroCliente() {
    return (
      <div className="max-w-xl mx-auto space-y-8">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setActiveTab('clientes')}
            className="p-2 hover:bg-white/5 rounded-lg text-[#8b949e] hover:text-white transition-all"
          >
            <LayoutDashboard className="w-5 h-5 rotate-180" />
          </button>
          <div>
            <h2 className="text-xl font-display font-bold text-white uppercase tracking-tight">Nova Parceria Técnica</h2>
            <p className="text-[10px] text-[#8b949e] font-bold uppercase tracking-widest">Cadastro de Cliente em Sincronia</p>
          </div>
        </div>

        <div className="bg-[#161b22] border border-[#30363d] rounded-2xl p-8 space-y-6 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-5">
             <Users className="w-32 h-32" />
          </div>

          <div className="space-y-4 relative z-10">
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-[#8b949e] uppercase tracking-widest ml-1">Razão Social / Nome Fantasia</label>
              <input 
                type="text" 
                placeholder="Ex: TechEvents S.A."
                className="w-full bg-[#0b0e14] border border-[#30363d] rounded-xl px-4 py-3 text-sm focus:border-[#0072ff] outline-none transition-all placeholder:text-white/10"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-[#8b949e] uppercase tracking-widest ml-1">CNPJ do Cliente</label>
              <input 
                type="text" 
                placeholder="00.000.000/0001-00"
                className="w-full bg-[#0b0e14] border border-[#30363d] rounded-xl px-4 py-3 text-sm focus:border-[#0072ff] outline-none transition-all placeholder:text-white/10"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-[#8b949e] uppercase tracking-widest ml-1">Cidade</label>
                <input 
                  type="text" 
                  placeholder="São Paulo"
                  className="w-full bg-[#0b0e14] border border-[#30363d] rounded-xl px-4 py-3 text-sm focus:border-[#0072ff] outline-none transition-all placeholder:text-white/10"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-[#8b949e] uppercase tracking-widest ml-1">Estado</label>
                <select className="w-full bg-[#0b0e14] border border-[#30363d] rounded-xl px-4 py-3 text-sm focus:border-[#0072ff] outline-none transition-all appearance-none cursor-pointer">
                  <option value="SP">SP</option>
                  <option value="RJ">RJ</option>
                  <option value="MG">MG</option>
                  <option value="PR">PR</option>
                </select>
              </div>
            </div>

            <div className="pt-4 border-t border-[#30363d] flex gap-3">
              <button 
                onClick={() => {
                  addNotification('success', 'Nova parceria estratégica registrada com sucesso!');
                  setActiveTab('clientes');
                }}
                className="flex-1 bg-[#0072ff] hover:bg-[#0061d9] text-white py-3 rounded-xl text-xs font-bold transition-all shadow-lg shadow-[#0072ff]/20"
              >
                Efetuar Registro
              </button>
              <button 
                onClick={() => setActiveTab('clientes')}
                className="px-6 py-3 border border-[#30363d] text-[#8b949e] hover:text-white hover:bg-white/5 rounded-xl text-xs font-bold transition-all"
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>

        <div className="bg-[#4169E1]/5 border border-[#4169E1]/20 rounded-xl p-4 flex items-center gap-3">
          <ShieldCheck className="w-5 h-5 text-[#4169E1]" />
          <p className="text-[10px] text-[#4169E1] font-medium uppercase tracking-tight">Os dados serão sincronizados automaticamente com o SSoT da Ms EXPERIENCE.</p>
        </div>
      </div>
    );
  }

  function renderClientProposals() {
    const clientOrcamentos = orcamentos.filter(o => o.cliente === selectedClient);
    return (
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setActiveTab('clientes')}
              className="p-2 hover:bg-white/5 rounded-lg text-[#8b949e] hover:text-white transition-all"
            >
              <Users className="w-5 h-5" />
            </button>
            <div>
              <h2 className="text-xl font-display font-bold">Propostas: {selectedClient}</h2>
              <p className="text-xs text-[#8b949e]">Exibindo todos os registros vinculados a este cliente</p>
            </div>
          </div>
          <button onClick={handleCreateOrcamento} className="bg-[#0072ff] text-white px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-2">
            <Plus className="w-3 h-3" /> Nova Proposta para Cliente
          </button>
        </div>
        
        <div className="bg-[#161b22] border border-[#30363d] rounded-xl overflow-hidden shadow-2xl">
          <table className="w-full text-left">
            <thead className="bg-[#0b0e14] text-[#8b949e] text-[9px] uppercase font-bold tracking-widest border-b border-[#30363d]">
              <tr>
                <th className="px-6 py-3">Código / Projeto</th>
                <th className="px-6 py-3">Valor</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#30363d]">
              {clientOrcamentos.length > 0 ? clientOrcamentos.map(o => (
                <tr key={o.id} className="hover:bg-white/[0.05] cursor-pointer" onClick={() => setActiveTab('blueprint')}>
                  <td className="px-6 py-3">
                    <div className="text-white font-medium text-xs">{o.projeto}</div>
                    <div className="text-[10px] text-[#8b949e] font-mono">{o.id}</div>
                  </td>
                  <td className="px-6 py-3 text-xs font-mono text-[#f0f6fc]">R$ {o.valor.toLocaleString()}</td>
                  <td className="px-6 py-3"><StatusBadge status={o.status} /></td>
                  <td className="px-6 py-3 text-right" onClick={(e) => e.stopPropagation()}>
                    <button className="text-[#4169E1] p-1.5 hover:bg-[#4169E1]/10 rounded"><Search className="w-3.5 h-3.5" /></button>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={4} className="px-6 py-12 text-center text-[#8b949e] italic text-sm">
                    Nenhum orçamento encontrado para este cliente.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  function renderAgenda() {
    return (
      <div className="bg-[#161b22] border border-[#30363d] border-dashed rounded-xl p-12 text-center space-y-6">
        <Calendar className="w-8 h-8 text-[#4169E1] mx-auto" />
        <h2 className="text-lg font-display font-bold text-white">Agenda Técnica</h2>
        <p className="text-xs text-[#8b949e]">Visualização de supervisão, rigging e laudos.</p>
        <button className="bg-[#4169E1] text-white px-6 py-2.5 rounded-lg text-xs font-bold mx-auto">Agendar Atividade</button>
      </div>
    );
  }

  function renderSettings() {
    return (
      <div className="max-w-2xl space-y-8">
        <h2 className="text-xl font-display font-bold">System Configuration</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-[#161b22] border border-[#30363d] rounded-xl flex justify-between items-center group">
            <div className="flex items-center gap-3">
              <Send className="w-5 h-5 text-[#34d399]" />
              <div>
                <p className="text-white font-bold text-sm">PlugNotas API</p>
                <p className="text-[10px] text-[#8b949e]">Status: Connected</p>
              </div>
            </div>
          </div>
          <div className="p-4 bg-[#161b22] border border-[#30363d] rounded-xl flex justify-between items-center opacity-50">
            <div className="flex items-center gap-3">
              <Settings className="w-5 h-5 text-[#4169E1]" />
              <div>
                <p className="text-white font-bold text-sm">Design Tokens (SSoT)</p>
                <p className="text-[10px] text-[#8b949e]">Sync: Real-time</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  function renderBlueprint() {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-xl font-display font-bold text-white">Technical Drawing View</h2>
            <p className="text-xs text-[#8b949e]">Precision schematic generation</p>
          </div>
          <button onClick={() => setActiveTab('dashboard')} className="text-[10px] font-bold text-[#4169E1] uppercase border border-[#4169E1]/30 px-3 py-1.5 rounded-lg">Exit Blueprint</button>
        </div>
        <div className="bg-[#0b172a] border-2 border-[#4169E1]/40 rounded-xl p-8 min-h-[500px] relative overflow-hidden shadow-[0_0_50px_rgba(65,105,225,0.15)] font-mono">
          <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#4169E1 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
          <header className="border-b border-[#4169E1]/30 pb-4 mb-8 flex justify-between items-start">
            <div>
              <p className="text-[10px] text-[#4169E1] font-bold">MS_EXPERIENCE_BLUEPRINT_V4.0</p>
              <h3 className="text-2xl text-white font-bold mt-1">SCHEMATIC: PROJECT_RIG_09</h3>
            </div>
          </header>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 relative z-10">
            <div className="space-y-8">
              <div className="border border-[#4169E1]/30 p-4 rounded bg-[#0b172a]/50">
                <p className="text-[9px] uppercase tracking-widest text-[#4169E1] mb-2 font-bold">[01] LOADING_PARAMETERS</p>
                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div><p className="text-[#8b949e]">SWL:</p><p className="text-white font-bold">12,500 KG</p></div>
                  <div><p className="text-[#8b949e]">SAFE_FACTOR:</p><p className="text-white font-bold">5.0 : 1</p></div>
                </div>
              </div>
              <div className="relative h-64 border border-[#4169E1]/30 rounded flex items-center justify-center">
                <svg viewBox="0 0 400 200" className="w-full h-full stroke-[#4169E1] fill-none opacity-80">
                  <path d="M50 150 L350 150 L350 130 L50 130 Z" strokeWidth="2" />
                  <line x1="50" y1="170" x2="350" y2="170" strokeWidth="1" />
                  <text x="180" y="185" className="text-[10px] fill-[#4169E1] font-bold">30.000 MM</text>
                </svg>
              </div>
            </div>
            <div className="space-y-6">
              <div className="border border-[#4169E1]/30 p-4 rounded bg-[#0b172a]/50">
                <p className="text-[9px] uppercase tracking-widest text-[#4169E1] mb-2 font-bold">[02] COMPLIANCE_CHECKLIST</p>
                <ul className="space-y-2 text-[11px] text-white">
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-3 h-3 text-[#34d399]" /> ART ISSUED</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-3 h-3 text-[#34d399]" /> SIMULATION PASSED</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0b0e14] text-[#f0f6fc] flex">
      <aside className="w-64 border-r border-[#30363d] bg-[#0b0e14] hidden lg:flex flex-col">
        <div className="p-6 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#0072ff] to-[#4169E1] shadow-neon flex items-center justify-center font-bold text-white leading-none">Ms</div>
          <span className="text-lg font-bold tracking-tight text-white uppercase font-display">EXPERIENCE</span>
        </div>
        <nav className="flex-1 px-4 py-2 space-y-1">
          <NavItem active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} icon={LayoutDashboard} label="Dashboard" />
          <NavItem active={activeTab === 'orcamentos'} onClick={() => setActiveTab('orcamentos')} icon={FileText} label="Orçamentos" />
          <NavItem active={activeTab === 'clientes'} onClick={() => setActiveTab('clientes')} icon={Users} label="Clientes" />
          <NavItem active={activeTab === 'calendario'} onClick={() => setActiveTab('calendario')} icon={Calendar} label="Agenda Técnica" />
          <NavItem active={activeTab === 'settings'} onClick={() => setActiveTab('settings')} icon={Settings} label="Configurações" />
          <div className="pt-6 pb-2 px-4"><span className="text-[10px] font-bold text-[#8b949e] uppercase tracking-widest">Ações Rápidas</span></div>
          <QuickAction icon={Plus} label="Novo Orçamento" onClick={handleCreateOrcamento} />
          <QuickAction icon={Send} label="Emitir NFSe" onClick={() => {
            const pending = orcamentos.find(o => o.status === 'aprovado');
            if (pending) {
              emitirNFSe(pending.id);
            } else {
              addNotification('error', 'Nenhum orçamento aprovado disponível para emissão imediata.');
            }
          }} />
        </nav>
      </aside>

      <main className="flex-1 flex flex-col overflow-hidden relative">
        <header className="h-20 border-b border-[#30363d] bg-[#0b0e14]/80 backdrop-blur-md flex items-center justify-between px-8 sticky top-0 z-10">
          <h1 className="text-xl font-semibold text-white font-display">Executive Control Center</h1>
          <div className="flex items-center gap-6">
            <button onClick={handleCreateOrcamento} className="bg-[#0072ff] text-white px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-2">
              <Plus className="w-4 h-4" /> Emitir Orçamento
            </button>
            <div className="flex items-center gap-3">
              <button className="relative p-2 text-[#8b949e] hover:text-white"><Bell className="w-5 h-5" /><span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#0072ff] rounded-full border border-[#0b0e14]" /></button>
              <div className="w-10 h-10 rounded-full border border-[#30363d] bg-[#161b22] flex items-center justify-center"><Users className="w-5 h-5 text-[#8b949e]" /></div>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8 bg-[#0b0e14]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
              className="max-w-7xl mx-auto space-y-8"
            >
              {activeTab === 'dashboard' && renderDashboard()}
              {activeTab === 'orcamentos' && renderOrcamentos()}
              {activeTab === 'clientes' && renderClientes()}
              {activeTab === 'calendario' && renderAgenda()}
              {activeTab === 'settings' && renderSettings()}
              {activeTab === 'blueprint' && renderBlueprint()}
              {activeTab === 'client-proposals' && renderClientProposals()}
              {activeTab === 'cadastro-cliente' && renderCadastroCliente()}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      <aside className="w-80 border-l border-[#30363d] bg-[#0b0e14] hidden xl:flex flex-col p-6 gap-6">
        <h4 className="text-[10px] font-bold text-[#8b949e] uppercase tracking-widest px-2">Sincronização Operacional</h4>
        <div className="flex-1 bg-black rounded-[40px] border-[8px] border-[#161b22] p-4 flex flex-col gap-4 overflow-hidden relative">
          <div className="bg-[#161b22] rounded-xl p-3 border border-[#30363d]">
            <div className="text-[8px] text-[#8b949e] uppercase font-bold tracking-tighter">Source of Truth</div>
            <div className="text-[10px] font-bold text-[#4169E1] font-mono">THEME_SYNC_OK</div>
          </div>
          <div className="space-y-3 px-1">
            <div className="text-[10px] font-bold text-[#8b949e] uppercase tracking-tight mb-2">Aguardando Coleta</div>
            {orcamentos.slice(0, 2).map((o, idx) => (
              <div key={idx} className="bg-white/[0.03] rounded-xl p-3 border-l-2 border-[#4169E1] border border-white/[0.05]">
                <div className="text-[10px] font-bold text-white mb-1 truncate">{o.cliente}</div>
                <button className="w-full bg-[#0072ff] text-white text-[9px] font-bold py-2 rounded-lg">Coletar Assinatura</button>
              </div>
            ))}
          </div>
        </div>
      </aside>

      {/* Notifications Portal */}
      <div className="fixed bottom-8 right-8 z-[110] flex flex-col gap-3">
        <AnimatePresence>
          {notifications.map(n => (
            <NotificationToast key={n.id} n={n} />
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
