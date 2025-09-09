import type { ExpenseItem } from '@/app/page';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface ExpenseListProps {
  items: ExpenseItem[];
}

export default function ExpenseList({ items }: ExpenseListProps) {
  if (items.length === 0) {
    return (
      <div className="text-center text-muted-foreground py-10 border-2 border-dashed rounded-lg mt-8">
        <p className="text-lg">Your expense list is empty.</p>
        <p>Add an item above to get started!</p>
      </div>
    );
  }
  
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold font-headline tracking-tight">Your Items</h2>
      <ul className="space-y-3">
        {items.map((item) => (
          <li key={item.id} className="animate-fade-in-down">
            <Card className="shadow-sm">
              <CardContent className="p-4 flex justify-between items-center">
                <div>
                  <p className="font-semibold text-card-foreground">{item.description}</p>
                  {item.category && (
                    <Badge variant="outline" className="mt-1 border-accent text-accent bg-accent/10">{item.category}</Badge>
                  )}
                </div>
                <p className="text-xl font-mono font-semibold text-primary">
                  ${item.amount.toFixed(2)}
                </p>
              </CardContent>
            </Card>
          </li>
        ))}
      </ul>
    </div>
  );
}
