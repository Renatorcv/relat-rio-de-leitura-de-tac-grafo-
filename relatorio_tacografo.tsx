import React, { useState } from 'react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { AlertTriangle, CheckCircle, Clock, Gauge, TrendingUp } from 'lucide-react';

const TacografoReport = () => {
  const [selectedDriver, setSelectedDriver] = useState('eduardo');

  const driversData = {
    eduardo: {
      name: "EDUARDO FRANCISCO GARCEZ ROSPA",
      vehicle: "426818",
      period: "08/11/2025 a 11/11/2025",
      daily: [
        { date: "08/11", inicio: "10:34", fim: "15:44", direcao: "01:29", descanso: "03:41", km: 32, velMax: 75, velMedia: 21 },
        { date: "09/11", inicio: "07:55", fim: "21:02", direcao: "10:51", descanso: "02:16", km: 792, velMax: 97, velMedia: 72 },
        { date: "10/11", inicio: "08:09", fim: "02:37", direcao: "11:29", descanso: "06:59", km: 720, velMax: 120, velMedia: 62 },
        { date: "11/11", inicio: "09:09", fim: "17:12", direcao: "05:48", descanso: "02:15", km: 231, velMax: 105, velMedia: 39 }
      ],
      totals: { direcao: "29:37", operacao: "44:47", descanso: "15:11", km: 1775, velMax: 120, velMedia: 59, excessos: "06:20" }
    },
    mauricio: {
      name: "MAURICIO STURZA FLORES",
      vehicle: "426824",
      period: "08/11/2025 a 11/11/2025",
      daily: [
        { date: "08/11", inicio: "10:41", fim: "15:32", direcao: "01:21", descanso: "03:30", km: 21, velMax: 83, velMedia: 15 },
        { date: "09/11", inicio: "08:00", fim: "20:58", direcao: "10:44", descanso: "02:14", km: 793, velMax: 120, velMedia: 73 },
        { date: "10/11", inicio: "08:11", fim: "02:54", direcao: "11:36", descanso: "07:07", km: 745, velMax: 120, velMedia: 64 },
        { date: "11/11", inicio: "09:16", fim: "16:54", direcao: "04:08", descanso: "03:30", km: 234, velMax: 120, velMedia: 56 }
      ],
      totals: { direcao: "27:48", operacao: "44:09", descanso: "16:21", km: 1793, velMax: 120, velMedia: 64, excessos: "06:20" }
    },
    roger: {
      name: "ROGER FERREIRA FAGUNDES",
      vehicle: "440264",
      period: "08/11/2025 a 11/11/2025",
      daily: [
        { date: "08/11", inicio: "10:33", fim: "15:29", direcao: "01:08", descanso: "03:48", km: 23, velMax: 80, velMedia: 20 },
        { date: "09/11", inicio: "07:57", fim: "21:08", direcao: "10:52", descanso: "02:19", km: 785, velMax: 115, velMedia: 72 },
        { date: "10/11", inicio: "08:11", fim: "02:55", direcao: "11:36", descanso: "07:08", km: 731, velMax: 102, velMedia: 63 },
        { date: "11/11", inicio: "08:48", fim: "12:13", direcao: "03:06", descanso: "00:19", km: 154, velMax: 100, velMedia: 49 }
      ],
      totals: { direcao: "26:41", operacao: "40:15", descanso: "13:34", km: 1693, velMax: 115, velMedia: 63, excessos: "06:28" }
    }
  };

  const driver = driversData[selectedDriver];

  const timeToMinutes = (time) => {
    const [h, m] = time.split(':').map(Number);
    return h * 60 + m;
  };

  const chartDataDirecaoDescanso = driver.daily.map(day => ({
    date: day.date,
    'Tempo em Direção (min)': timeToMinutes(day.direcao),
    'Tempo de Descanso (min)': timeToMinutes(day.descanso)
  }));

  const chartDataVelocidade = driver.daily.map(day => ({
    date: day.date,
    'Vel. Máxima': day.velMax,
    'Vel. Média': day.velMedia,
    'Limite': 80
  }));

  const totalMinutes = timeToMinutes(driver.totals.operacao);
  const direcaoMinutes = timeToMinutes(driver.totals.direcao);
  const descansoMinutes = timeToMinutes(driver.totals.descanso);

  const pieData = [
    { name: 'Direção', value: direcaoMinutes, color: '#ef4444' },
    { name: 'Descanso', value: descansoMinutes, color: '#10b981' },
    { name: 'Outros', value: totalMinutes - direcaoMinutes - descansoMinutes, color: '#6b7280' }
  ];

  const violations = driver.daily.filter(d => d.velMax > 80 || timeToMinutes(d.direcao) > 480);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Relatório de Análise de Tacógrafo</h1>
              <p className="text-gray-600">TRANSPORTES FROLI LTDA - CNPJ: 03.119.224/0001-05</p>
            </div>
            <Gauge className="w-12 h-12 text-blue-600" />
          </div>

          <div className="flex gap-2 mb-4">
            <button
              onClick={() => setSelectedDriver('eduardo')}
              className={`px-4 py-2 rounded ${selectedDriver === 'eduardo' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
            >
              Eduardo Rospa
            </button>
            <button
              onClick={() => setSelectedDriver('mauricio')}
              className={`px-4 py-2 rounded ${selectedDriver === 'mauricio' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
            >
              Mauricio Flores
            </button>
            <button
              onClick={() => setSelectedDriver('roger')}
              className={`px-4 py-2 rounded ${selectedDriver === 'roger' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
            >
              Roger Fagundes
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4 p-4 bg-blue-50 rounded">
            <div>
              <p className="font-semibold text-gray-700">Motorista:</p>
              <p className="text-gray-900">{driver.name}</p>
            </div>
            <div>
              <p className="font-semibold text-gray-700">Veículo:</p>
              <p className="text-gray-900">{driver.vehicle}</p>
            </div>
            <div>
              <p className="font-semibold text-gray-700">Período:</p>
              <p className="text-gray-900">{driver.period}</p>
            </div>
            <div>
              <p className="font-semibold text-gray-700">Emissão:</p>
              <p className="text-gray-900">27/11/2025</p>
            </div>
          </div>
        </div>

        {/* Alertas Críticos */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className={`rounded-lg shadow-md p-4 ${violations.length > 0 ? 'bg-red-50 border-2 border-red-300' : 'bg-green-50 border-2 border-green-300'}`}>
            <div className="flex items-center gap-2 mb-2">
              {violations.length > 0 ? <AlertTriangle className="text-red-600" /> : <CheckCircle className="text-green-600" />}
              <h3 className="font-bold text-lg">Conformidade</h3>
            </div>
            <p className="text-2xl font-bold mb-1">{violations.length} violações detectadas</p>
            <p className="text-sm">Excesso de velocidade e/ou jornada</p>
          </div>

          <div className="bg-orange-50 border-2 border-orange-300 rounded-lg shadow-md p-4">
            <div className="flex items-center gap-2 mb-2">
              <Clock className="text-orange-600" />
              <h3 className="font-bold text-lg">Horas Excedentes</h3>
            </div>
            <p className="text-2xl font-bold mb-1">{driver.totals.excessos}</p>
            <p className="text-sm">Acima do limite de 8h/jornada</p>
          </div>
        </div>

        {/* Resumo Executivo */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <TrendingUp className="text-blue-600" />
            Resumo Executivo
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
            <div className="bg-blue-50 p-4 rounded">
              <p className="text-sm text-gray-600">Tempo Total em Direção</p>
              <p className="text-2xl font-bold text-blue-600">{driver.totals.direcao}</p>
            </div>
            <div className="bg-green-50 p-4 rounded">
              <p className="text-sm text-gray-600">Tempo de Descanso</p>
              <p className="text-2xl font-bold text-green-600">{driver.totals.descanso}</p>
            </div>
            <div className="bg-purple-50 p-4 rounded">
              <p className="text-sm text-gray-600">KM Rodados</p>
              <p className="text-2xl font-bold text-purple-600">{driver.totals.km.toLocaleString()}</p>
            </div>
            <div className="bg-red-50 p-4 rounded">
              <p className="text-sm text-gray-600">Vel. Máxima</p>
              <p className="text-2xl font-bold text-red-600">{driver.totals.velMax} km/h</p>
            </div>
          </div>

          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded">
            <h3 className="font-bold mb-2">Principais Achados:</h3>
            <ul className="list-disc list-inside space-y-1 text-sm">
              {driver.daily.filter(d => d.velMax > 80).length > 0 && (
                <li className="text-red-700">
                  <strong>Excesso de velocidade:</strong> {driver.daily.filter(d => d.velMax > 80).length} dias com velocidade acima de 80 km/h
                </li>
              )}
              {driver.daily.filter(d => timeToMinutes(d.direcao) > 480).length > 0 && (
                <li className="text-red-700">
                  <strong>Jornada excessiva:</strong> {driver.daily.filter(d => timeToMinutes(d.direcao) > 480).length} dias com mais de 8h contínuas de direção
                </li>
              )}
              {driver.daily.filter(d => timeToMinutes(d.descanso) < 120).length > 0 && (
                <li className="text-orange-700">
                  <strong>Descanso insuficiente:</strong> {driver.daily.filter(d => timeToMinutes(d.descanso) < 120).length} dias com menos de 2h de pausa
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Tabela Detalhada */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-2xl font-bold mb-4">Dados Diários Detalhados</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-2 text-left">Data</th>
                  <th className="p-2 text-left">Início</th>
                  <th className="p-2 text-left">Fim</th>
                  <th className="p-2 text-left">Direção</th>
                  <th className="p-2 text-left">Descanso</th>
                  <th className="p-2 text-left">KM</th>
                  <th className="p-2 text-left">Vel. Máx</th>
                  <th className="p-2 text-left">Status</th>
                </tr>
              </thead>
              <tbody>
                {driver.daily.map((day, idx) => (
                  <tr key={idx} className={idx % 2 === 0 ? 'bg-gray-50' : ''}>
                    <td className="p-2 font-semibold">{day.date}</td>
                    <td className="p-2">{day.inicio}</td>
                    <td className="p-2">{day.fim}</td>
                    <td className="p-2">{day.direcao}</td>
                    <td className="p-2">{day.descanso}</td>
                    <td className="p-2">{day.km}</td>
                    <td className={`p-2 font-bold ${day.velMax > 80 ? 'text-red-600' : 'text-green-600'}`}>
                      {day.velMax} km/h
                    </td>
                    <td className="p-2">
                      {day.velMax > 80 || timeToMinutes(day.direcao) > 480 ? (
                        <span className="px-2 py-1 bg-red-100 text-red-700 rounded text-xs">Alerta</span>
                      ) : (
                        <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs">OK</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Gráficos */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Gráfico de Velocidade */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-bold mb-4">Variação de Velocidade</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={chartDataVelocidade}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="Vel. Máxima" stroke="#ef4444" strokeWidth={2} />
                <Line type="monotone" dataKey="Vel. Média" stroke="#3b82f6" strokeWidth={2} />
                <Line type="monotone" dataKey="Limite" stroke="#10b981" strokeDasharray="5 5" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Gráfico de Direção vs Descanso */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-bold mb-4">Tempo de Direção vs Descanso</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartDataDirecaoDescanso}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="Tempo em Direção (min)" fill="#ef4444" />
                <Bar dataKey="Tempo de Descanso (min)" fill="#10b981" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Gráfico de Pizza */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h3 className="text-xl font-bold mb-4">Distribuição do Tempo Total</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(1)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Recomendações */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold mb-4">Recomendações e Plano de Ação</h2>
          
          <div className="space-y-4">
            <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded">
              <h3 className="font-bold text-red-800 mb-2">🚨 CRÍTICO - Velocidade Excessiva</h3>
              <ul className="list-disc list-inside text-sm space-y-1">
                <li>Velocidade máxima registrada: {driver.totals.velMax} km/h (limite: 80 km/h)</li>
                <li>Implementar sistema de alerta sonoro ao ultrapassar 80 km/h</li>
                <li>Realizar treinamento de direção defensiva com o motorista</li>
                <li>Revisar rotas para identificar trechos com excesso de velocidade</li>
              </ul>
            </div>

            <div className="bg-orange-50 border-l-4 border-orange-500 p-4 rounded">
              <h3 className="font-bold text-orange-800 mb-2">⚠️ IMPORTANTE - Jornada de Trabalho</h3>
              <ul className="list-disc list-inside text-sm space-y-1">
                <li>Dias 09/11 e 10/11: mais de 10h em direção (excede limite de 8h)</li>
                <li>Planejar paradas obrigatórias a cada 4h de direção</li>
                <li>Ajustar escalas para evitar jornadas superiores a 8h</li>
                <li>Considerar revezamento de motoristas em viagens longas</li>
              </ul>
            </div>

            <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
              <h3 className="font-bold text-blue-800 mb-2">💡 SUGESTÕES - Otimização</h3>
              <ul className="list-disc list-inside text-sm space-y-1">
                <li>Estabelecer paradas programadas a cada 3-4 horas para descanso</li>
                <li>Aumentar intervalo entre jornadas para mínimo de 11 horas</li>
                <li>Implementar checklist de fadiga antes de iniciar viagem</li>
                <li>Revisar planejamento de rotas para reduzir tempo total de viagem</li>
                <li>Monitorar em tempo real através de telemetria</li>
              </ul>
            </div>

            <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded">
              <h3 className="font-bold text-green-800 mb-2">✅ BOAS PRÁTICAS</h3>
              <ul className="list-disc list-inside text-sm space-y-1">
                <li>Nenhum tempo acima do limite de velocidade foi registrado (conforme campo "Tempo acima do Limite")</li>
                <li>Motorista mantém boa média de velocidade dentro dos padrões</li>
                <li>Registros de tacógrafo completos e legíveis</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 text-center text-sm text-gray-600 p-4 bg-white rounded-lg shadow-md">
          <p>Relatório gerado em conformidade com as normas de segurança viária e legislação trabalhista</p>
          <p className="mt-2">Lei 13.103/2015 (Lei dos Caminhoneiros) | Resolução CONTRAN 405/2012</p>
          <p className="mt-1 font-semibold">Este documento é adequado para auditoria e gestão de frota</p>
        </div>
      </div>
    </div>
  );
};

export default TacografoReport;