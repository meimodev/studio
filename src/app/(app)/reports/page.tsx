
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
        <h1 className="text-3xl font-bold font-headline">Report</h1>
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Congregation Report</CardTitle>
              <CardDescription>Generate reports about the congregation.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="congregation-report-type">Report Type</Label>
                    <Select>
                        <SelectTrigger id="congregation-report-type">
                            <SelectValue placeholder="Select a report type" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="demographics">Demographics</SelectItem>
                            <SelectItem value="attendance">Attendance</SelectItem>
                            <SelectItem value="giving">Giving</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
              <Button className="w-full">Generate Congregation Report</Button>
            </CardContent>
          </Card>
      </div>

    </div>
  );
}
