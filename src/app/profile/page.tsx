
'use client';

import { useState } from 'react';
import type { Metadata } from 'next';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Activity, Edit, Flame, Timer, Trophy } from 'lucide-react';
import { ProfileForm, type ProfileFormValues } from '@/components/profile/profile-form';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

const recentWorkouts = [
    { exercise: 'Heavy Bag', duration: '30 min', intensity: 'High', date: 'Today' },
    { exercise: 'Pad Work', duration: '45 min', intensity: 'Medium', date: 'Yesterday' },
    { exercise: 'Shadowboxing', duration: '20 min', intensity: 'Low', date: '2 days ago' },
];

const intensityVariant = {
    High: 'destructive',
    Medium: 'secondary',
    Low: 'outline',
} as const;

const userPosts = [
  {
    id: 1,
    username: 'John Doe',
    avatar: 'https://picsum.photos/seed/user-avatar/40/40',
    caption: 'Great morning run! Feeling energized for the day.',
    image: PlaceHolderImages.find(img => img.id === 'community-post-3'),
  },
  {
    id: 2,
    username: 'John Doe',
    avatar: 'https://picsum.photos/seed/user-avatar/40/40',
    caption: 'Hit a new PR on bench press today! #beastmode',
    image: PlaceHolderImages.find(img => img.id === 'community-post-1'),
  },
];


export default function ProfilePage() {
  const [profileData, setProfileData] = useState<ProfileFormValues>({
    fullName: 'John Doe',
    bio: 'Pushing limits and breaking sweat.',
    fitnessLevel: 'intermediate',
  });

  return (
    <div className="space-y-8">
      {/* Profile Header */}
      <div className="flex flex-col items-center gap-4 sm:flex-row">
        <Avatar className="h-24 w-24 border-4 border-primary">
          <AvatarImage src="https://picsum.photos/seed/user-avatar/100/100" />
          <AvatarFallback>{profileData.fullName.split(' ').map(n => n[0]).join('')}</AvatarFallback>
        </Avatar>
        <div className="text-center sm:text-left">
          <h1 className="text-3xl font-bold text-primary">{profileData.fullName}</h1>
          <p className="text-sm text-muted-foreground">
            {profileData.bio}
          </p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline" size="icon" className="ml-auto shrink-0">
              <Edit className="h-4 w-4" />
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Edit Profile</DialogTitle>
              <DialogDescription>
                Make changes to your profile here. Click save when you're done.
              </DialogDescription>
            </DialogHeader>
            <ProfileForm initialData={profileData} onUpdate={setProfileData} />
          </DialogContent>
        </Dialog>
      </div>

      <Separator />

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="border-primary/20 hover:border-primary/50 transition-colors">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Workouts</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">128</div>
            <p className="text-xs text-muted-foreground">+5 from last month</p>
          </CardContent>
        </Card>
        <Card className="border-primary/20 hover:border-primary/50 transition-colors">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Time</CardTitle>
            <Timer className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">96h 30m</div>
            <p className="text-xs text-muted-foreground">+12h from last month</p>
          </CardContent>
        </Card>
        <Card className="border-primary/20 hover:border-primary/50 transition-colors">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Calories Burned</CardTitle>
            <Flame className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">25,430</div>
            <p className="text-xs text-muted-foreground">+2,100 from last month</p>
          </CardContent>
        </Card>
        <Card className="border-primary/20 hover:border-primary/50 transition-colors">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Achievements</CardTitle>
            <Trophy className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">15</div>
            <p className="text-xs text-muted-foreground">2 new this month</p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 gap-8">
        <div>
           <Card className="border-primary/20">
                <CardHeader>
                    <CardTitle className="text-primary">Recent Activity</CardTitle>
                    <CardDescription>Your latest training sessions</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                {recentWorkouts.map((workout) => (
                    <div key={workout.exercise} className="flex items-center justify-between">
                        <div>
                        <p className="font-semibold">{workout.exercise}</p>
                        <p className="text-sm text-muted-foreground">{workout.date}</p>
                        </div>
                        <div className="text-right">
                        <p className="text-sm font-medium">{workout.duration}</p>
                        <Badge variant={intensityVariant[workout.intensity as keyof typeof intensityVariant]} className="mt-1">
                            {workout.intensity}
                        </Badge>
                        </div>
                    </div>
                    ))}
                </CardContent>
            </Card>
        </div>
      </div>
      
      {/* Personal Feed */}
      <div className="space-y-6">
          <h2 className="text-2xl font-bold tracking-tight text-primary">Your Feed</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
             {userPosts.length > 0 ? userPosts.map((post) => (
              <Card key={post.id} className="overflow-hidden border-2 border-primary/20 hover:border-primary/50 transition-colors">
                {post.image && (
                  <CardContent className="p-0">
                    <div className="relative aspect-square w-full">
                      <Image
                        src={post.image.imageUrl}
                        alt={post.image.description}
                        fill
                        className="object-cover"
                        data-ai-hint={post.image.imageHint}
                      />
                    </div>
                  </CardContent>
                )}
                <CardFooter className="flex items-start gap-3 p-4 bg-primary/5">
                  <Avatar>
                    <AvatarImage src={post.avatar} />
                    <AvatarFallback>{post.username.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="text-sm">
                    <p className="font-semibold text-primary">{post.username}</p>
                    <p className="text-muted-foreground">{post.caption}</p>
                  </div>
                </CardFooter>
              </Card>
            )) : (
              <p className="text-muted-foreground col-span-full text-center">You haven't posted anything yet.</p>
            )}
          </div>
      </div>
    </div>
  );
}
