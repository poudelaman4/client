import StatCard from "@/components/shared/StatCard";
import RevenueChart from "@/components/dashboard/RevenueChart";
import { stats, recentInvoices } from "@/data/dashboardData";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const Dashboard = () => {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Dashboard Overview</h2>
        <p className="text-muted-foreground mt-2">Monitor your agency's performance and finances.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.name} {...stat} />
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        {/* REVENUE CHART */}
        <Card className="col-span-4 border-none shadow-xl shadow-slate-100">
          <CardHeader>
            <CardTitle className="text-lg font-bold">Revenue Forecast</CardTitle>
          </CardHeader>
          <CardContent>
            <RevenueChart />
          </CardContent>
        </Card>

        {/* RECENT INVOICES LIST */}
        <Card className="col-span-3 border-none shadow-xl shadow-slate-100">
          <CardHeader>
            <CardTitle className="text-lg font-bold">Recent Invoices</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {recentInvoices.map((invoice) => (
                <div key={invoice.id} className="flex items-center justify-between border-b pb-4 last:border-0 last:pb-0">
                  <div className="space-y-1">
                    <p className="text-sm font-semibold leading-none">{invoice.client}</p>
                    <p className="text-xs text-muted-foreground">{invoice.id}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-sm font-bold">{invoice.amount}</div>
                    <Badge 
                      variant="secondary"
                      className={cn(
                        "text-xs uppercase tracking-wide font-bold",
                        invoice.status === "Paid" && "bg-emerald-100 text-emerald-700 hover:bg-emerald-100",
                        invoice.status === "Pending" && "bg-amber-100 text-amber-700 hover:bg-amber-100",
                        invoice.status === "Overdue" && "bg-rose-100 text-rose-700 hover:bg-rose-100"
                      )}
                    >
                      {invoice.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;