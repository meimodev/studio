
"use client"

import { useState, useMemo } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MoreHorizontal, Search } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";


export default function BillingPage() {
    return (
        <div className="flex flex-col gap-6">
            <div>
                <h1 className="text-3xl font-bold font-headline">Billing</h1>
                <p className="text-muted-foreground">Manage and pay your church's bills.</p>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Current Balance</CardTitle>
                    <CardDescription>This is the total outstanding amount to be paid.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="text-4xl font-bold">$1,234.56</div>
                    <p className="text-xs text-muted-foreground">Due by July 31, 2024</p>
                </CardContent>
                <CardFooter>
                    <Button>Start Payment Process</Button>
                </CardFooter>
            </Card>
        </div>
    );
}
