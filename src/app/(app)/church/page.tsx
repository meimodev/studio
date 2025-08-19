
"use client"

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function ChurchProfilePage() {
  return (
    <div className="flex flex-col gap-6">
        <div>
            <h1 className="text-3xl font-bold font-headline">Profil Gereja</h1>
            <p className="text-muted-foreground">Kelola informasi publik gereja Anda.</p>
        </div>
      <Card>
        <CardHeader>
          <CardTitle>Informasi Gereja</CardTitle>
          <CardDescription>
            Perbarui detail untuk gereja Anda. Informasi ini mungkin dapat dilihat oleh anggota.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="church-name">Nama Gereja</Label>
            <Input id="church-name" defaultValue="Gereja Komunitas Kasih Karunia" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="address">Alamat</Label>
            <Input id="address" defaultValue="Jl. Berkat 123, Kota Iman, FS 12345" />
          </div>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="phone">Nomor Telepon</Label>
                <Input id="phone" defaultValue="(123) 456-7890" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" defaultValue="kontak@komunitaskasihkarunia.com" />
              </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="about">Tentang Gereja</Label>
            <Textarea
              id="about"
              rows={5}
              defaultValue="Gereja Komunitas Kasih Karunia adalah keluarga orang percaya yang berdedikasi untuk mengenal Tuhan dan membuat-Nya dikenal. Kami berkomitmen pada ajaran Alkitab dan memelihara komunitas iman, harapan, dan kasih."
            />
          </div>
        </CardContent>
        <CardFooter>
          <Button>Simpan Perubahan</Button>
        </CardFooter>
      </Card>
    </div>
  );
}
