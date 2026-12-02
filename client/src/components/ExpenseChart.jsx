import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
} from 'recharts';
import { formatMonthLabel, formatShortVND, formatVND } from '../utils/formatters.js';

export function ExpensePieChart({ data = [] }) {
  if (!data || data.length === 0) {
    return (
      <div className="h-64 flex items-center justify-center text-sm text-slate-500">
        Chưa có dữ liệu chi tiêu trong tháng này.
      </div>
    );
  }

  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="totalAmount"
            nameKey="categoryName"
            cx="50%"
            cy="50%"
            innerRadius={55}
            outerRadius={90}
            paddingAngle={2}
          >
            {data.map((entry) => (
              <Cell key={entry.categoryId} fill={entry.categoryColor || '#64748B'} />
            ))}
          </Pie>
          <Tooltip
            formatter={(value) => formatVND(value)}
            contentStyle={{
              borderRadius: '12px',
              border: '1px solid #E2E8F0',
              fontSize: '13px',
            }}
          />
          <Legend
            layout="horizontal"
            verticalAlign="bottom"
            align="center"
            wrapperStyle={{ fontSize: '12px' }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export function MonthlyComparisonChart({ data = [] }) {
  if (!data || data.length === 0) {
    return (
      <div className="h-64 flex items-center justify-center text-sm text-slate-500">
        Chưa có dữ liệu thu chi theo tháng.
      </div>
    );
  }

  const formatted = data.map((item) => ({
    ...item,
    label: formatMonthLabel(item.month).replace('Tháng ', 'T'),
  }));

  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={formatted} margin={{ top: 10, right: 12, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
          <XAxis dataKey="label" tick={{ fontSize: 12, fill: '#64748B' }} />
          <YAxis
            tickFormatter={formatShortVND}
            tick={{ fontSize: 12, fill: '#64748B' }}
            width={52}
          />
          <Tooltip
            formatter={(value) => formatVND(value)}
            contentStyle={{
              borderRadius: '12px',
              border: '1px solid #E2E8F0',
              fontSize: '13px',
            }}
          />
          <Legend wrapperStyle={{ fontSize: '12px' }} />
          <Bar
            dataKey="totalIncome"
            name="Thu nhập"
            fill="#10B981"
            radius={[6, 6, 0, 0]}
          />
          <Bar
            dataKey="totalExpenses"
            name="Chi tiêu"
            fill="#F97316"
            radius={[6, 6, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
