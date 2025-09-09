"use client";

import { useState, useMemo } from 'react';
import { useToast } from "@/hooks/use-toast";
import { categorizeExpenseItem } from '@/ai/flows/categorize-expense-item';
import TallyUpForm from '@/components/TallyUpForm';
import ExpenseList from '@/components/ExpenseList';
import TotalDisplay from '@/components/TotalDisplay';

export interface ExpenseItem {
  id: string;
  description: string;
  amount: number;
  category?: string;
}

export default function Home() {
  const [items, setItems] = useState<ExpenseItem[]>([]);
  const [isCategorizing, setIsCategorizing] = useState(false);
  const { toast } = useToast();

  const total = useMemo(() => {
    return items.reduce((sum, item) => sum + item.amount, 0);
  }, [items]);

  const handleAddItem = async (description: string, amount: number) => {
    setIsCategorizing(true);
    let newItem: ExpenseItem;
    try {
      const { suggestedCategory } = await categorizeExpenseItem({ itemDescription: description });
      newItem = {
        id: Date.now().toString() + Math.random(),
        description,
        amount,
        category: suggestedCategory,
      };
    } catch (error) {
      console.error("Failed to categorize item:", error);
      toast({
        variant: "destructive",
        title: "AI Categorization Failed",
        description: "Adding item without a category suggestion.",
      })
      newItem = {
        id: Date.now().toString() + Math.random(),
        description,
        amount,
      };
    } finally {
      setItems(prevItems => [newItem, ...prevItems]);
      setIsCategorizing(false);
    }
  };
  
  return (
    <div className="min-h-screen bg-background text-foreground">
      <main className="container mx-auto max-w-2xl px-4 py-8 sm:px-6 lg:py-12">
        <header className="text-center mb-10">
          <h1 className="text-5xl font-bold font-headline text-primary tracking-tight">TallyUp</h1>
          <p className="text-muted-foreground mt-2 text-lg">A simple, session-only expense tracker.</p>
        </header>

        <TallyUpForm onAddItem={handleAddItem} isSubmitting={isCategorizing} />
        
        <TotalDisplay total={total} />
        
        <ExpenseList items={items} />
      </main>
    </div>
  );
}
