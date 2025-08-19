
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
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function AccountProfilePage() {
  return (
    <div className="flex flex-col gap-6">
        <div>
            <h1 className="text-3xl font-bold font-headline">Akun</h1>
            <p className="text-muted-foreground">Kelola informasi pribadi Anda.</p>
        </div>
      <Card>
        <CardHeader>
          <CardTitle>Profil</CardTitle>
          <CardDescription>
            Ini adalah akun pribadi Anda. Nama dan gambar Anda dapat dilihat oleh anggota gereja lainnya.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
            <div className="flex items-center gap-4">
                 <Avatar className="h-20 w-20">
                    <AvatarImage src="https://placehold.co/100x100.png" alt="Pengguna" data-ai-hint="user avatar" />
                    <AvatarFallback>P</AvatarFallback>
                </Avatar>
                <Button variant="outline">Ganti Foto</Button>
            </div>
          <div className="space-y-2">
            <Label htmlFor="full-name">Nama Lengkap</Label>
            <Input id="full-name" defaultValue="Pengguna Admin" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" defaultValue="admin@gereja.com" />
          </div>
        </CardContent>
        <CardFooter>
          <Button>Simpan Perubahan</Button>
        </CardFooter>
      </Card>
       <Card>
        <CardHeader>
          <CardTitle>Kata Sandi</CardTitle>
          <CardDescription>
            Kelola kata sandi Anda di sini. Merupakan praktik yang baik untuk menggunakan kata sandi yang kuat dan unik.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="current-password">Kata Sandi Saat Ini</Label>
            <Input id="current-password" type="password" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="new-password">Kata Sandi Baru</Label>
            <Input id="new-password" type="password" />
          </div>
           <div className="space-y-2">
            <Label htmlFor="confirm-password">Konfirmasi Kata Sandi Baru</Label>
            <Input id="confirm-password" type="password" />
          </div>
        </CardContent>
        <CardFooter>
          <Button>Ubah Kata Sandi</Button>
        </CardFooter>
      </Card>
    </div>
  );
}
