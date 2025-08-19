
"use client"

import { useState } from "react"
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend } from "recharts"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { DateRangePicker } from "@/components/date-range-picker"
import { DateRange } from "react-day-picker"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Label } from "@/components/ui/label"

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


export default function ReportsPage() {
  const [date, setDate] = useState<DateRange | undefined>(undefined);

  return (
    <div className="flex flex-col gap-6">
       <div>
        <h1 className="text-3xl font-bold font-headline">Report</h1>
        <p className="text-muted-foreground">Generate and view financial and document reports.</p>
      </div>
      <Card>
          <CardHeader>
            <CardTitle>Financial Reports</CardTitle>
            <CardDescription>View income and expenses over a specified period.</CardDescription>
            <div className="flex flex-col sm:flex-row justify-between items-center pt-4 gap-4">
              <DateRangePicker date={date} setDate={setDate} />
            </div>
          </CardHeader>
      </Card>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Income Report</CardTitle>
              <CardDescription>Income over the selected period.</CardDescription>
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
              <Button className="w-full mt-4">Generate Report</Button>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Expense Report</CardTitle>
               <CardDescription>Expenses over the selected period.</CardDescription>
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
               <Button className="w-full mt-4">Generate Report</Button>
            </CardContent>
          </Card>
      </div>

       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Outgoing Document Report</CardTitle>
              <CardDescription>Generate reports for documents sent out.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="outgoing-doc-type">Document Type</Label>
                    <Select>
                        <SelectTrigger id="outgoing-doc-type">
                            <SelectValue placeholder="Select a document type" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="letters">Letters</SelectItem>
                            <SelectItem value="invoices">Invoices</SelectItem>
                            <SelectItem value="proposals">Proposals</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
              <Button className="w-full">Generate Outgoing Report</Button>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Incoming Document Report</CardTitle>
               <CardDescription>Generate reports for documents received.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="incoming-doc-type">Document Type</Label>
                    <Select>
                        <SelectTrigger id="incoming-doc-type">
                            <SelectValue placeholder="Select a document type" />
                        </SelectTrigger>
                        <SelectContent>
                             <SelectItem value="applications">Applications</SelectItem>
                            <SelectItem value="receipts">Receipts</SelectItem>
                            <SelectItem value="forms">Forms</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <Button className="w-full">Generate Incoming Report</Button>
            </CardContent>
          </Card>
      </div>

    </div>
  );
}
