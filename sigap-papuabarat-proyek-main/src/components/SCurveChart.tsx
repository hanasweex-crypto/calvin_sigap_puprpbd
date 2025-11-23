import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

const data = [
  { week: "Week 1", planned: 5, actual: 4 },
  { week: "Week 2", planned: 12, actual: 10 },
  { week: "Week 3", planned: 20, actual: 18 },
  { week: "Week 4", planned: 30, actual: 28 },
  { week: "Week 5", planned: 42, actual: 40 },
  { week: "Week 6", planned: 55, actual: 52 },
  { week: "Week 7", planned: 68, actual: 65 },
  { week: "Week 8", planned: 78, actual: 73 },
  { week: "Week 9", planned: 87, actual: 82 },
  { week: "Week 10", planned: 94, actual: 88 },
  { week: "Week 11", planned: 98, actual: 92 },
  { week: "Week 12", planned: 100, actual: 95 },
];

const SCurveChart = () => {
  return (
    <Card className="shadow-card">
      <CardHeader>
        <CardTitle>Kurva S - Progress vs Rencana</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={350}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="week" />
            <YAxis label={{ value: 'Progress (%)', angle: -90, position: 'insideLeft' }} />
            <Tooltip />
            <Legend />
            <Line 
              type="monotone" 
              dataKey="planned" 
              stroke="hsl(var(--primary))" 
              strokeWidth={2}
              name="Rencana"
              dot={{ fill: "hsl(var(--primary))" }}
            />
            <Line 
              type="monotone" 
              dataKey="actual" 
              stroke="hsl(var(--success))" 
              strokeWidth={2}
              name="Aktual"
              dot={{ fill: "hsl(var(--success))" }}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};

export default SCurveChart;
