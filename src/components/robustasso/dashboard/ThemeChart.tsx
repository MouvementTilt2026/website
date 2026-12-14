import type { ReactNode } from 'react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import type { RiskTheme } from '../../../domain/robustasso/risk';

interface ThemeChartProps {
  title: string;
  icon: ReactNode;
  subtitle: string;
  series: string;
  data: { theme: RiskTheme; value: number; fill: string }[];
  scale?: boolean;
  verdict: { color: string; heading: string; label: string; text: string } | undefined;
}

export const ThemeChart = (props: ThemeChartProps) => {
  const { title, icon, subtitle, series, data, scale = false, verdict } = props;
  return (
    <div className="min-w-0 rounded-3xl border border-slate-100 bg-slate-50 p-6">
      <h3 className="mb-6 flex items-center gap-2 text-lg font-bold text-[#1A2F2F]">
        {icon} {title}
      </h3>
      <p className="mb-4 text-xs text-slate-500">{subtitle}</p>
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical" margin={{ left: 20, right: 30 }}>
            <CartesianGrid strokeDasharray="3 3" horizontal vertical={false} stroke="#e2e8f0" />
            <XAxis
              type="number"
              hide={!scale}
              {...(scale && { domain: [0, 4], ticks: [1, 2, 3, 4], tick: { fontSize: 10 } })}
            />
            <YAxis
              dataKey="theme"
              type="category"
              width={100}
              tick={{ fontSize: 10, fontWeight: 600, fill: '#64748b' }}
            />
            <Tooltip
              cursor={{ fill: '#f1f5f9' }}
              contentStyle={{
                borderRadius: '12px',
                border: 'none',
                boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
              }}
            />
            <Bar dataKey="value" name={series} radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      {verdict && (
        <div
          className="mt-6 flex items-center gap-4 rounded-2xl border-2 p-4"
          style={{ borderColor: verdict.color, backgroundColor: `${verdict.color}10` }}
        >
          <div
            className="h-10 w-10 shrink-0 rounded-full"
            style={{ backgroundColor: verdict.color }}
          />
          <div>
            <p className="text-sm font-bold text-[#1A2F2F]">
              {verdict.heading} : <span style={{ color: verdict.color }}>{verdict.label}</span>
            </p>
            <p className="text-xs text-slate-500">{verdict.text}</p>
          </div>
        </div>
      )}
    </div>
  );
};
