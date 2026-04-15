import { Users, FileText, Clock, CheckCircle, TrendingUp, AlertCircle } from "lucide-react";
import Card, { CardHeader, CardTitle, CardContent } from "../components/Card";
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

export default function Dashboard() {
  const stats = [
    {
      title: "Total Citizens",
      value: "2,547,832",
      change: "+12.5%",
      icon: <Users className="w-6 h-6" />,
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      title: "Total Requests",
      value: "45,234",
      change: "+8.2%",
      icon: <FileText className="w-6 h-6" />,
      color: "text-info",
      bgColor: "bg-info/10",
    },
    {
      title: "Pending Requests",
      value: "1,247",
      change: "-3.1%",
      icon: <Clock className="w-6 h-6" />,
      color: "text-warning",
      bgColor: "bg-warning/10",
    },
    {
      title: "Approved Cards",
      value: "42,891",
      change: "+15.3%",
      icon: <CheckCircle className="w-6 h-6" />,
      color: "text-success",
      bgColor: "bg-success/10",
    },
  ];

  const monthlyData = [
    { month: "Jan", requests: 3200 },
    { month: "Feb", requests: 3800 },
    { month: "Mar", requests: 3400 },
    { month: "Apr", requests: 4200 },
    { month: "May", requests: 3900 },
    { month: "Jun", requests: 4500 },
  ];

  const statusData = [
    { name: "Approved", value: 42891, color: "#10b981" },
    { name: "Pending", value: 1247, color: "#f59e0b" },
    { name: "In Progress", value: 896, color: "#3b82f6" },
    { name: "Rejected", value: 200, color: "#dc2626" },
  ];

  const alerts = [
    {
      type: "warning",
      title: "Delayed Requests",
      message: "34 requests have exceeded the standard processing time",
      time: "2 hours ago",
    },
    {
      type: "info",
      title: "System Maintenance",
      message: "Scheduled maintenance on Sunday 2:00 AM - 4:00 AM",
      time: "5 hours ago",
    },
    {
      type: "success",
      title: "Batch Processing Complete",
      message: "1,245 cards have been successfully printed",
      time: "1 day ago",
    },
  ];

  const alertColors = {
    warning: "border-l-warning bg-warning/5",
    info: "border-l-info bg-info/5",
    success: "border-l-success bg-success/5",
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl text-foreground mb-2">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back, monitor your system performance</p>
      </div>

      {/* Stats Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index} className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className={`w-12 h-12 ${stat.bgColor} rounded-lg flex items-center justify-center ${stat.color}`}>
                {stat.icon}
              </div>
              <div className="flex items-center gap-1 text-sm">
                <TrendingUp className="w-4 h-4 text-success" />
                <span className="text-success">{stat.change}</span>
              </div>
            </div>
            <h3 className="text-sm text-muted-foreground mb-1">{stat.title}</h3>
            <p className="text-2xl text-foreground">{stat.value}</p>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Monthly Requests</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis dataKey="month" className="text-muted-foreground" />
                <YAxis className="text-muted-foreground" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--card)",
                    border: "1px solid var(--border)",
                    borderRadius: "0.5rem",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="requests"
                  stroke="var(--primary)"
                  strokeWidth={2}
                  dot={{ fill: "var(--primary)", r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Request Status Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--card)",
                    border: "1px solid var(--border)",
                    borderRadius: "0.5rem",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-2 gap-2 mt-4">
              {statusData.map((item, index) => (
                <div key={index} className="flex items-center gap-2 text-sm">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-muted-foreground">{item.name}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Alerts */}
      <Card>
        <CardHeader>
          <CardTitle>System Alerts</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {alerts.map((alert, index) => (
              <div
                key={index}
                className={`flex items-start gap-4 p-4 border-l-4 rounded-lg ${
                  alertColors[alert.type as keyof typeof alertColors]
                }`}
              >
                <AlertCircle className="w-5 h-5 mt-0.5" />
                <div className="flex-1">
                  <h4 className="text-sm text-foreground mb-1">{alert.title}</h4>
                  <p className="text-sm text-muted-foreground mb-2">{alert.message}</p>
                  <span className="text-xs text-muted-foreground">{alert.time}</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
