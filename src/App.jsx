import { useState, useEffect } from 'react';
import { supabase } from './supabase';
import { Thermometer, Droplets, CloudRain, Power, AlertTriangle } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import './App.css';

function App() {
  const [leitura, setLeitura] = useState({
    temperatura: 0,
    umidade_ar: 0,
    umidade_solo: 0,
    bomba_ativa: false,
    id: null
  });

  // Novo estado para guardar as últimas 15 leituras para o gráfico e tabela
  const [historico, setHistorico] = useState([]);

  const buscarDados = async () => {
    const { data, error } = await supabase
      .from('leituras')
      .select('*')
      .order('id', { ascending: false })
      .limit(15); // Puxa o histórico recente

    if (data && data.length > 0) {
      setLeitura(data[0]); // A primeira é a mais atual para os cards
      
      // O gráfico precisa dos dados do mais antigo pro mais novo (da esquerda pra direita)
      const dadosOrdenados = [...data].reverse();
      setHistorico(dadosOrdenados);
    }
  };

  useEffect(() => {
    buscarDados();
    const intervalo = setInterval(buscarDados, 5000);
    return () => clearInterval(intervalo);
  }, []);

  const toggleBomba = async () => {
    const novoEstado = !leitura.bomba_ativa;
    setLeitura({ ...leitura, bomba_ativa: novoEstado });

    if (leitura.id) {
      await supabase
        .from('leituras')
        .update({ bomba_ativa: novoEstado })
        .eq('id', leitura.id);
    }
  };

  // Lógica do Alerta Inteligente
  const plantaSeca = leitura.umidade_solo < 30;

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif', maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}>
      
      <h1 style={{ color: '#2E7D32', fontSize: '36px', marginBottom: '5px' }}>🌱 Dashboard CicloEco</h1>
      <p style={{ color: '#666', marginBottom: '30px' }}>Monitoramento Ambiental e Irrigação Inteligente</p>

      {/* 1. CARDS COM ALERTA INTELIGENTE */}
      <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
        
        {/* Card do Solo (Muda de cor se a terra estiver muito seca!) */}
        <div style={{ 
          padding: '30px 20px', 
          border: `2px solid ${plantaSeca ? '#ef5350' : '#ddd'}`, 
          borderRadius: '15px', 
          width: '220px', 
          backgroundColor: plantaSeca ? '#ffebee' : '#f4fbf4', 
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
          position: 'relative',
          transition: 'all 0.3s ease'
        }}>
          {plantaSeca && <AlertTriangle color="#ef5350" size={28} style={{ position: 'absolute', top: 15, right: 15 }} />}
          <Droplets color={plantaSeca ? "#ef5350" : "#1976D2"} size={48} style={{ margin: '0 auto' }} />
          <h3 style={{ marginTop: '15px', color: '#555' }}>Umidade do Solo</h3>
          <h2 style={{ color: plantaSeca ? '#ef5350' : '#1976D2', fontSize: '32px', margin: '10px 0' }}>{leitura.umidade_solo}%</h2>
          {plantaSeca && <span style={{ color: '#ef5350', fontWeight: 'bold', fontSize: '12px' }}>ALERTA: NECESSÁRIO IRRIGAR!</span>}
        </div>

        <div style={{ padding: '30px 20px', border: '1px solid #ddd', borderRadius: '15px', width: '220px', backgroundColor: '#fff9f9', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
          <Thermometer color="#D32F2F" size={48} style={{ margin: '0 auto' }} />
          <h3 style={{ marginTop: '15px', color: '#555' }}>Temperatura</h3>
          <h2 style={{ color: '#D32F2F', fontSize: '32px', margin: '10px 0' }}>{leitura.temperatura}°C</h2>
        </div>

        <div style={{ padding: '30px 20px', border: '1px solid #ddd', borderRadius: '15px', width: '220px', backgroundColor: '#f4f9fb', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
          <CloudRain color="#0097A7" size={48} style={{ margin: '0 auto' }} />
          <h3 style={{ marginTop: '15px', color: '#555' }}>Umidade do Ar</h3>
          <h2 style={{ color: '#0097A7', fontSize: '32px', margin: '10px 0' }}>{leitura.umidade_ar}%</h2>
        </div>
      </div>

      {/* BOTÃO DE CONTROLE */}
      <div style={{ marginTop: '40px' }}>
        <button
          onClick={toggleBomba}
          style={{
            padding: '15px 40px', fontSize: '20px', borderRadius: '10px', cursor: 'pointer',
            display: 'flex', alignItems: 'center', gap: '15px', margin: '0 auto',
            backgroundColor: leitura.bomba_ativa ? '#D32F2F' : '#2E7D32',
            color: 'white', border: 'none', fontWeight: 'bold',
            boxShadow: '0 4px 6px rgba(0,0,0,0.2)', transition: 'background-color 0.3s'
          }}
        >
          <Power size={28} />
          {leitura.bomba_ativa ? 'DESLIGAR IRRIGAÇÃO' : 'LIGAR IRRIGAÇÃO'}
        </button>
      </div>

      {/* 2. GRÁFICO EM TEMPO REAL */}
      <div style={{ marginTop: '50px', backgroundColor: 'white', padding: '20px', borderRadius: '15px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
        <h3 style={{ color: '#333', marginBottom: '20px', textAlign: 'left' }}>📊 Variação Climática Recente</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={historico} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
            <Line type="monotone" dataKey="temperatura" stroke="#D32F2F" name="Temp. (°C)" strokeWidth={3} dot={false} />
            <Line type="monotone" dataKey="umidade_ar" stroke="#0097A7" name="Umid. Ar (%)" strokeWidth={3} dot={false} />
            <CartesianGrid stroke="#ccc" strokeDasharray="5 5" />
            <XAxis dataKey="id" tick={false} />
            <YAxis />
            <Tooltip />
            <Legend />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* 3. LOG DE ATIVIDADES (TABELA) */}
      <div style={{ marginTop: '30px', backgroundColor: 'white', padding: '20px', borderRadius: '15px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', overflowX: 'auto' }}>
        <h3 style={{ color: '#333', marginBottom: '20px', textAlign: 'left' }}>📋 Últimos Registros do Sistema</h3>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ backgroundColor: '#f5f5f5', borderBottom: '2px solid #ddd' }}>
              <th style={{ padding: '12px' }}>ID Registro</th>
              <th style={{ padding: '12px' }}>Solo</th>
              <th style={{ padding: '12px' }}>Temp / Ar</th>
              <th style={{ padding: '12px' }}>Status da Bomba</th>
            </tr>
          </thead>
          <tbody>
            {/* Pegamos apenas os 5 mais recentes do histórico (que já estava invertido) e revertemos de volta */}
            {[...historico].reverse().slice(0, 5).map((item) => (
              <tr key={item.id} style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '12px', color: '#666' }}>#{item.id}</td>
                <td style={{ padding: '12px', color: item.umidade_solo < 30 ? '#ef5350' : '#1976D2', fontWeight: 'bold' }}>{item.umidade_solo}%</td>
                <td style={{ padding: '12px' }}>{item.temperatura}°C / {item.umidade_ar}%</td>
                <td style={{ padding: '12px' }}>
                  <span style={{ 
                    padding: '5px 10px', 
                    borderRadius: '20px', 
                    fontSize: '12px', 
                    fontWeight: 'bold',
                    backgroundColor: item.bomba_ativa ? '#ffebee' : '#f4fbf4',
                    color: item.bomba_ativa ? '#D32F2F' : '#2E7D32' 
                  }}>
                    {item.bomba_ativa ? '🔴 LIGADA' : '🟢 DESLIGADA'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}

export default App;