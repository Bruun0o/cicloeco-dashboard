import { useState, useEffect } from 'react';
import { supabase } from './supabase';
import { Thermometer, Droplets, CloudRain, Power } from 'lucide-react';
import './App.css';

function App() {
  // Guarda os dados que vêm do banco
  const [leitura, setLeitura] = useState({
    temperatura: 0,
    umidade_ar: 0,
    umidade_solo: 0,
    bomba_ativa: false,
    id: null
  });

  // Função para ir no Supabase buscar a última leitura do ESP32
  const buscarDados = async () => {
    const { data, error } = await supabase
      .from('leituras')
      .select('*')
      .order('id', { ascending: false })
      .limit(1);

    if (data && data.length > 0) {
      setLeitura(data[0]);
    }
  };

  // Faz o React buscar os dados sozinho a cada 5 segundos
  useEffect(() => {
    buscarDados();
    const intervalo = setInterval(buscarDados, 5000);
    return () => clearInterval(intervalo);
  }, []);

  // Função do botão para ligar/desligar a bomba de água
  const toggleBomba = async () => {
    const novoEstado = !leitura.bomba_ativa;
    
    // Atualiza na tela instantaneamente
    setLeitura({ ...leitura, bomba_ativa: novoEstado });

    // Manda a ordem de ligar/desligar para o banco de dados
    if (leitura.id) {
      await supabase
        .from('leituras')
        .update({ bomba_ativa: novoEstado })
        .eq('id', leitura.id);
    }
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif', maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
      
      <h1 style={{ color: '#2E7D32', fontSize: '36px', marginBottom: '10px' }}>🌱 Dashboard CicloEco</h1>
      <p style={{ color: '#666', marginBottom: '40px' }}>Monitoramento Inteligente em Tempo Real</p>

      {/* Os Cards dos Sensores */}
      <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
        
        <div style={{ padding: '30px 20px', border: '1px solid #ddd', borderRadius: '15px', width: '220px', backgroundColor: '#f4fbf4', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
          <Droplets color="#1976D2" size={48} style={{ margin: '0 auto' }} />
          <h3 style={{ marginTop: '15px', color: '#555' }}>Umidade do Solo</h3>
          <h2 style={{ color: '#1976D2', fontSize: '32px', margin: '10px 0' }}>{leitura.umidade_solo}%</h2>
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

      {/* O Botão de Controle da Bomba */}
      <div style={{ marginTop: '60px' }}>
        <button
          onClick={toggleBomba}
          style={{
            padding: '15px 40px',
            fontSize: '20px',
            borderRadius: '10px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '15px',
            margin: '0 auto',
            backgroundColor: leitura.bomba_ativa ? '#D32F2F' : '#2E7D32',
            color: 'white',
            border: 'none',
            fontWeight: 'bold',
            boxShadow: '0 4px 6px rgba(0,0,0,0.2)',
            transition: 'background-color 0.3s'
          }}
        >
          <Power size={28} />
          {leitura.bomba_ativa ? 'DESLIGAR IRRIGAÇÃO' : 'LIGAR IRRIGAÇÃO'}
        </button>
        <p style={{ marginTop: '15px', color: '#666', fontSize: '18px', fontWeight: 'bold' }}>
          Status da Bomba: <span style={{ color: leitura.bomba_ativa ? '#D32F2F' : '#2E7D32' }}>
            {leitura.bomba_ativa ? 'LIGADA (Irrigando)' : 'DESLIGADA (Aguardando)'}
          </span>
        </p>
      </div>

    </div>
  );
}

export default App;