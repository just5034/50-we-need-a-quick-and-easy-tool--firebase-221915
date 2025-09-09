import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface TotalDisplayProps {
  total: number;
}

export default function TotalDisplay({ total }: TotalDisplayProps) {
  return (
    <Card className="mb-8 shadow-md bg-primary/10 border-primary/20">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-primary">Total Spend</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-4xl font-bold text-primary">
          ${total.toFixed(2)}
        </div>
      </CardContent>
    </Card>
  );
}
