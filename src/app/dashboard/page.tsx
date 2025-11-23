
import type { Metadata } from 'next';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

export const metadata: Metadata = {
  title: 'Community | StatStrike',
  description: 'Share your progress and motivate others.',
};

const communityPosts = [
  {
    id: 1,
    username: 'FitnessFanatic',
    avatar: 'https://picsum.photos/seed/avatar2/40/40',
    caption: 'Crushed my personal best on deadlifts today! Feeling strong. 💪 #gains',
    image: PlaceHolderImages.find(img => img.id === 'community-post-1'),
  },
  {
    id: 2,
    username: 'HealthyEats',
    avatar: 'https://picsum.photos/seed/avatar3/40/40',
    caption: 'Meal prep Sunday is my favorite day of the week. Fueling for success!',
    image: PlaceHolderImages.find(img => img.id === 'community-post-2'),
  },
  {
    id: 3,
    username: 'RunnerDood',
    avatar: 'https://picsum.photos/seed/avatar4/40/40',
    caption: 'Nothing beats a sunrise run to start the day.',
    image: PlaceHolderImages.find(img => img.id === 'community-post-3'),
  },
  {
    id: 4,
    username: 'YogaLife',
    avatar: 'https://picsum.photos/seed/avatar5/40/40',
    caption: 'Finding my balance and peace. Great session with the crew.',
    image: PlaceHolderImages.find(img => img.id === 'community-post-4'),
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight text-primary">Community Feed</h1>
          <p className="text-muted-foreground">
            Get inspired and share your journey.
          </p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Upload
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Upload to Community</DialogTitle>
              <DialogDescription>
                Share an image or video of your progress.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="caption">Caption</Label>
                <Textarea
                  id="caption"
                  placeholder="Write a caption for your post..."
                />
              </div>
              <div className="grid gap-2">
                <Label>Photo/Video</Label>
                <div className="grid h-48 w-full cursor-pointer place-items-center rounded-lg border-2 border-dashed border-muted-foreground/50 bg-muted/20">
                  <p className="text-muted-foreground">Click or drag to upload</p>
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button type="submit">Share Post</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {communityPosts.map((post) => (
          <Card key={post.id} className="overflow-hidden bg-orange-50/50 dark:bg-orange-900/10 rounded-lg shadow-orange-glow transition-all hover:shadow-orange-glow-lg border-0 p-1 bg-gradient-to-br from-primary/20 to-transparent">
            <div className="bg-card h-full w-full rounded-md">
                {post.image && (
                <CardContent className="p-0">
                    <div className="relative aspect-square w-full">
                    <Image
                        src={post.image.imageUrl}
                        alt={post.image.description}
                        fill
                        className="object-cover rounded-t-md"
                        data-ai-hint={post.image.imageHint}
                    />
                    </div>
                </CardContent>
                )}
                <CardFooter className="flex items-start gap-3 p-4">
                <Avatar>
                    <AvatarImage src={post.avatar} />
                    <AvatarFallback>{post.username.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="text-sm">
                    <p className="font-semibold text-primary">{post.username}</p>
                    <p className="text-muted-foreground">{post.caption}</p>
                </div>
                </CardFooter>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
