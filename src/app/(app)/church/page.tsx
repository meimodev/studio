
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
            <h1 className="text-3xl font-bold font-headline">Church Profile</h1>
            <p className="text-muted-foreground">Manage your church's public information.</p>
        </div>
      <Card>
        <CardHeader>
          <CardTitle>Church Information</CardTitle>
          <CardDescription>
            Update the details for your church. This information may be visible to members.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="church-name">Church Name</Label>
            <Input id="church-name" defaultValue="Grace Community Church" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="address">Address</Label>
            <Input id="address" defaultValue="123 Blessing Ave, Faithville, FS 12345" />
          </div>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input id="phone" defaultValue="(123) 456-7890" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" defaultValue="contact@gracecommunity.com" />
              </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="about">About the Church</Label>
            <Textarea
              id="about"
              rows={5}
              defaultValue="Grace Community Church is a family of believers dedicated to knowing God and making Him known. We are committed to the teachings of the Bible and nurturing a community of faith, hope, and love."
            />
          </div>
        </CardContent>
        <CardFooter>
          <Button>Save Changes</Button>
        </CardFooter>
      </Card>
    </div>
  );
}
