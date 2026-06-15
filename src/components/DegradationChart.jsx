import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts'

const COLORS = ['#C0392B', '#1E8449']

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null
  const item = payload[0]
  return (
    <div className="bg-bg-secondary border border-border-color px-3 py-2 text-xs font-mono">
      <span className="text-accent-amber font-semibold">{item.name}</span>
      <span className="text-text-primary ml-2">{Number(item.value).toFixed(1)}%</span>
    </div>
  )
}

export default function DegradationChart({ degradacion, remanente }) {
  const data = [
    { name: 'Degradación', value: Number(degradacion.toFixed(2)) },
    { name: 'Remanente', value: Number(remanente.toFixed(2)) },
  ]

  return (
    <ResponsiveContainer width="100%" height={220}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={60}
          outerRadius={90}
          startAngle={90}
          endAngle={-270}
          dataKey="value"
          strokeWidth={0}
        >
          {data.map((_, index) => (
            <Cell key={index} fill={COLORS[index]} />
          ))}
        </Pie>
        <Tooltip content={<CustomTooltip />} />
        <Legend
          iconType="circle"
          iconSize={8}
          formatter={(value) => (
            <span style={{ color: '#E8EAF0', fontFamily: 'JetBrains Mono, monospace', fontSize: '11px' }}>
              {value}
            </span>
          )}
        />
      </PieChart>
    </ResponsiveContainer>
  )
}
