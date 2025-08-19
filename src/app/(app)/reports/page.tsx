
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
        <h1 className="text-3xl font-bold font-headline">Laporan</h1>
        <p className="text-muted-foreground">Buat dan lihat laporan keuangan dan dokumen.</p>
      </div>

       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Laporan Pemasukan</CardTitle>
              <CardDescription>Buat laporan semua pemasukan.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full">Buat Laporan Pemasukan</Button>
            </CardContent>
          </Card>
           <Card>
            <CardHeader>
              <CardTitle>Laporan Pengeluaran</CardTitle>
              <CardDescription>Buat laporan semua pengeluaran.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full">Buat Laporan Pengeluaran</Button>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Laporan Dokumen Keluar</CardTitle>
              <CardDescription>Buat laporan untuk dokumen yang dikirim keluar.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button className="w-full">Buat Laporan Keluar</Button>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Laporan Dokumen Masuk</CardTitle>
               <CardDescription>Buat laporan untuk dokumen yang diterima.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <Button className="w-full">Buat Laporan Masuk</Button>
            </CardContent>
          </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Laporan Jemaat</CardTitle>
              <CardDescription>Buat laporan tentang jemaat.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button className="w-full">Buat Laporan Jemaat</Button>
            </CardContent>
          </Card>
      </div>

    </div>
  );
}
