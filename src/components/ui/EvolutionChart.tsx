'use client';

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';

interface ChartProps {
  data: Record<string, unknown>[];
  dataKeys: string[];
  colors?: string[];
  title: string;
}

const DEFAULT_COLORS = ['#39FF14', '#000000', '#FF00FF', '#00FFFF'];

export function EvolutionChart({ data, dataKeys, colors = DEFAULT_COLORS, title }: ChartProps) {
  if (!data || data.length === 0) {
    return (
      <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
        <p>Dados insuficientes para gerar o gráfico de {title}.</p>
      </div>
    );
  }

  return (
    <div className="card" style={{ marginBottom: '2rem' }}>
      <h3 style={{ marginBottom: '1.5rem', textTransform: 'uppercase' }}>Evolução: {title}</h3>
      <div style={{ width: '100%', height: 300 }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 20, left: -20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#ccc" vertical={false} />
            <XAxis 
              dataKey="date" 
              stroke="#000" 
              tick={{ fontSize: 12, fontWeight: 'bold' }} 
              padding={{ left: 10, right: 10 }}
            />
            <YAxis 
              stroke="#000" 
              tick={{ fontSize: 12, fontWeight: 'bold' }} 
              domain={['auto', 'auto']}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#000', 
                color: '#fff', 
                border: '4px solid #39FF14',
                borderRadius: 0,
                fontWeight: 'bold'
              }}
              itemStyle={{ color: '#39FF14' }}
            />
            <Legend />
            {dataKeys.map((key, index) => (
              <Line
                key={key}
                type="monotone"
                dataKey={key}
                stroke={colors[index % colors.length]}
                strokeWidth={4}
                dot={{ r: 6, fill: colors[index % colors.length], stroke: '#000', strokeWidth: 2 }}
                activeDot={{ r: 8, stroke: '#000', strokeWidth: 2 }}
                isAnimationActive={false}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
