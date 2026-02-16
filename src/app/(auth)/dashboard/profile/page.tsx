'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Edit } from 'lucide-react';

export default function ProfilePage() {
  return (
    <div className="space-y-4">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight md:text-3xl font-headline">
          User Profile
        </h1>
        <p className="text-muted-foreground">
          View and manage your profile details.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Profile Information</CardTitle>
          <CardDescription>
            This information is used to identify you in the system.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center gap-4">
            <Avatar className="h-20 w-20">
              <AvatarImage
                src="https://picsum.photos/seed/avatar/80/80"
                alt="User avatar"
                data-ai-hint="user avatar"
              />
              <AvatarFallback>U</AvatarFallback>
            </Avatar>
            <div>
              <h2 className="text-xl font-semibold">Violator</h2>
              <p className="text-muted-foreground">AP01AB1234</p>
            </div>
            <Button variant="outline" size="icon" className="ml-auto">
              <Edit className="h-4 w-4" />
              <span className="sr-only">Edit Profile</span>
            </Button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1">
              <Label htmlFor="fullName">Full Name</Label>
              <Input id="fullName" value="Violator" disabled />
            </div>
            <div className="space-y-1">
              <Label htmlFor="vehicleNumber">Vehicle Number</Label>
              <Input id="vehicleNumber" value="AP01AB1234" disabled />
            </div>
            <div className="space-y-1">
              <Label htmlFor="mobileNumber">Registered Mobile</Label>
              <Input id="mobileNumber" value="+91 98765 43210" disabled />
            </div>
            <div className="space-y-1">
              <Label htmlFor="email">Email Address</Label>
              <Input id="email" value="violator@example.com" disabled />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
