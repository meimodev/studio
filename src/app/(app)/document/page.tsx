
"use client"

import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";

const recentDocuments = [
  { id: 1, name: "Financial Report Q1 2024", identityNumber: "FR-2024-Q1-001" },
  { id: 2, name: "Youth Camp Proposal", identityNumber: "PRO-YC-2024-003" },
  { id: 3, name: "Building Maintenance Contract", identityNumber: "CTR-BM-2024-015" },
];

export default function DocumentPage() {
  const [identityNumber, setIdentityNumber] = useState("DOC-2024-001");
  const [documents] = useState(recentDocuments);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold font-headline">Document Settings</h1>
        <p className="text-muted-foreground">Manage document identity numbers and view recent approvals.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Identity Number Configuration</CardTitle>
          <CardDescription>Set the template for new document identity numbers.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            <div className="space-y-2">
                <Label htmlFor="identity-number">Current Identity Number Template</Label>
                <Input id="identity-number" value={identityNumber} onChange={(e) => setIdentityNumber(e.target.value)} />
            </div>
            <Button>Save Changes</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Recently Approved Documents</CardTitle>
          <CardDescription>A list of the most recently approved documents.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Document Name</TableHead>
                <TableHead>Identity Number</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {documents.map((doc) => (
                <TableRow key={doc.id}>
                  <TableCell className="font-medium">{doc.name}</TableCell>
                  <TableCell>{doc.identityNumber}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
