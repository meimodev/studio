
"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Label } from "@/components/ui/label"

export default function ReportsPage() {

  return (
    <div className="flex flex-col gap-6">
       <div>
        <h1 className="text-3xl font-bold font-headline">Reports</h1>
        <p className="text-muted-foreground">Generate and view financial and document reports.</p>
      </div>

       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Income Report</CardTitle>
              <CardDescription>Generate a report of all income.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full">Generate Income Report</Button>
            </CardContent>
          </Card>
           <Card>
            <CardHeader>
              <CardTitle>Expense Report</CardTitle>
              <CardDescription>Generate a report of all expenses.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full">Generate Expense Report</Button>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Outgoing Document Report</CardTitle>
              <CardDescription>Generate a report for documents sent out.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button className="w-full">Generate Outgoing Report</Button>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Incoming Document Report</CardTitle>
               <CardDescription>Generate a report for documents received.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <Button className="w-full">Generate Incoming Report</Button>
            </CardContent>
          </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Congregation Report</CardTitle>
              <CardDescription>Generate a report on the congregation.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button className="w-full">Generate Congregation Report</Button>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Services Report</CardTitle>
              <CardDescription>Generate a report of all services.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full">Generate Services Report</Button>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Activity Report</CardTitle>
              <CardDescription>Generate a report of all activities.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full">Generate Activity Report</Button>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Inventory Report</CardTitle>
              <CardDescription>Generate a report of all inventory.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full">Generate Inventory Report</Button>
            </CardContent>
          </Card>
      </div>

    </div>
  );
}
