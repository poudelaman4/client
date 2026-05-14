import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
const StatCard = ({ name, value, change, trend }) => {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {name}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <p className={cn(
          "text-xs font-semibold mt-1",
          trend === "up" ? "text-emerald-600" : "text-rose-600"
        )}>
          {change} <span className="text-muted-foreground font-normal ml-1">from last month</span>
        </p>
      </CardContent>
    </Card>
  );
};

export default StatCard;