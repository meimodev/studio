
"use client"

import { useState } from "react"
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend } from "recharts"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { DateRangePicker } from "@/components/date-range-picker"
import { DateRange } from "react-day-picker"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const incomeData = [
  { date: "Apr 15", amount: 1200 },
  { date: "Apr 22", amount: 1350 },
  { date: "Apr 29", amount: 1100 },
  { date: "May 06", amount: 1400 },
  { date: "May 13", amount: 1550 },
];

const expenseData = [
  { date: "Apr 18", amount: 300 },
  { date: "Apr 25", amount: 450 },
  { date: "May 02", amount: 250 },
  { date: "May 09", amount: 600 },
  { date: "May 16", amount: 320 },
];

const documentData = [
  { name: "Jan", count: 12 },
  { name: "Feb", count: 19 },
  { name: "Mar", count: 3 },
  { name: "Apr", count: 5 },
  { name: "May", count: 2 },
  { name: "Jun", count: 3 },
];


export default function ReportsPage() {
  const [incomeDate, setIncomeDate] = useState<DateRange | undefined>(undefined);
  const [expenseDate, setExpenseDate] = useState<DateRange | undefined>(undefined);
  const [documentDate, setDocumentDate] = useState<DateRange | undefined>(undefined);

  return (
    <div className="flex flex-col gap-6">
       <div>
        <h1 className="text-3xl font-bold font-headline">Report</h1>
        <p className="text-muted-foreground">Generate and view financial and document reports.</p>
      </div>
      <Tabs defaultValue="income" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="income">Income Report</TabsTrigger>
          <TabsTrigger value="expenses">Expense Report</TabsTrigger>
          <TabsTrigger value="documents">Document Report</TabsTrigger>
        </TabsList>
        <TabsContent value="income" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Income Report</CardTitle>
              <CardDescription>View income over a specified period.</CardDescription>
              <div className="flex flex-col sm:flex-row justify-between items-center pt-4 gap-4">
                <DateRangePicker date={incomeDate} setDate={setIncomeDate} />
                <Button className="w-full sm:w-auto">Generate Report</Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-[350px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={incomeData}>
                    <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
                    <Tooltip cursor={{ fill: 'hsl(var(--accent))' }} contentStyle={{ background: "hsl(var(--background))", border: "1px solid hsl(var(--border))", borderRadius: "var(--radius)" }} />
                    <Bar dataKey="amount" name="Income" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="expenses" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Expense Report</CardTitle>
               <CardDescription>View expenses over a specified period.</CardDescription>
                <div className="flex flex-col sm:flex-row justify-between items-center pt-4 gap-4">
                    <DateRangePicker date={expenseDate} setDate={setExpenseDate} />
                    <Button className="w-full sm:w-auto">Generate Report</Button>
                </div>
            </CardHeader>
            <CardContent>
              <div className="h-[350px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={expenseData}>
                    <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
                    <Tooltip cursor={{ fill: 'hsl(var(--accent))' }} contentStyle={{ background: "hsl(var(--background))", border: "1px solid hsl(var(--border))", borderRadius: "var(--radius)" }}/>
                    <Bar dataKey="amount" name="Expense" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
         <TabsContent value="documents" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Document Report</CardTitle>
               <CardDescription>View document approvals over a specified period.</CardDescription>
                <div className="flex flex-col sm:flex-row justify-between items-center pt-4 gap-4">
                    <DateRangePicker date={documentDate} setDate={setDocumentDate} />
                    <Button className="w-full sm:w-auto">Generate Report</Button>
                </div>
            </CardHeader>
            <CardContent>
              <div className="h-[350px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={documentData}>
                    <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}`} />
                    <Tooltip cursor={{ fill: 'hsl(var(--accent))' }} contentStyle={{ background: "hsl(var(--background))", border: "1px solid hsl(var(--border))", borderRadius: "var(--radius)" }}/>
                    <Bar dataKey="count" name="Documents" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
