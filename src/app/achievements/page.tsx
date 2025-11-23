'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Award,
  Swords,
  Sparkles,
  Wind,
  Trophy,
  TrendingUp,
  Star,
  Flame,
  Zap,
  Shield,
  Dumbbell,
  HeartPulse,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const recentVictories = [
  {
    icon: Swords,
    title: 'Weekly Warrior',
    rarity: 'Rare',
    description: 'Complete 6 workouts in a week',
    xp: 200,
    time: '2 hours ago',
    rarityClass: 'bg-blue-500/20 text-blue-500 border-blue-500/50',
  },
  {
    icon: Sparkles,
    title: 'Perfect Form',
    rarity: 'Epic',
    description: 'Maintain 95%+ technique score for 10 sessions',
    xp: 350,
    time: '1 day ago',
    rarityClass: 'bg-purple-500/20 text-purple-500 border-purple-500/50',
  },
  {
    icon: Wind,
    title: 'Speed Demon',
    rarity: 'Rare',
    description: 'Complete a workout in under 20 minutes',
    xp: 150,
    time: '3 days ago',
    rarityClass: 'bg-blue-500/20 text-blue-500 border-blue-500/50',
  },
];

const rankings = [
  {
    rank: 1,
    name: "Mike 'Thunder' Johnson",
    xp: '25,400 XP',
    icon: <Trophy className="h-5 w-5 text-yellow-500" />,
    avatar: 'https://picsum.photos/seed/rank1/40/40',
  },
  {
    rank: 2,
    name: "Sarah 'Lightning' Chen",
    xp: '23,100 XP',
    icon: <Trophy className="h-5 w-5 text-gray-400" />,
    avatar: 'https://picsum.photos/seed/rank2/40/40',
  },
  {
    rank: 3,
    name: "Alex 'Crusher' Rodriguez",
    xp: '21,800 XP',
    icon: <Trophy className="h-5 w-5 text-orange-600" />,
    avatar: 'https://picsum.photos/seed/rank3/40/40',
  },
  {
    rank: 4,
    name: "Jordan 'Steel' Kim",
    xp: '19,500 XP',
    icon: <Zap className="h-5 w-5 text-yellow-400" />,
    avatar: 'https://picsum.photos/seed/rank4/40/40',
  },
  {
    rank: 5,
    name: 'You (John Doe)',
    xp: '15,750 XP',
    icon: <Flame className="h-5 w-5 text-primary" />,
    isCurrentUser: true,
    avatar: 'https://picsum.photos/seed/user-avatar/40/40',
  },
  {
    rank: 6,
    name: "Riley 'Storm' Taylor",
    xp: '14,200 XP',
    icon: <Zap className="h-5 w-5 text-yellow-400" />,
    avatar: 'https://picsum.photos/seed/rank6/40/40',
  },
];

const achievementCategories = [
  {
    id: 1,
    name: 'Combat Mastery',
    progress: 8,
    total: 12,
    icon: Swords,
    image: PlaceHolderImages.find(img => img.id === 'achievement-combat'),
  },
  {
    id: 2,
    name: 'Strength & Power',
    progress: 5,
    total: 10,
    icon: Dumbbell,
    image: PlaceHolderImages.find(img => img.id === 'achievement-strength'),
  },
  {
    id: 3,
    name: 'Endurance',
    progress: 10,
    total: 15,
    icon: HeartPulse,
    image: PlaceHolderImages.find(img => img.id === 'achievement-endurance'),
  },
];

export default function AchievementsPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Trophy className="h-10 w-10 text-primary" />
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-primary">
              Hall of Fame
            </h1>
            <p className="text-muted-foreground">
              Your legendary journey awaits
            </p>
          </div>
        </div>
        <Card className="flex-shrink-0 border-primary/20">
          <CardContent className="flex items-center gap-6 p-4">
            <div className="text-center">
              <p className="text-2xl font-bold">18</p>
              <p className="text-sm text-muted-foreground">Unlocked</p>
            </div>
            <div className="w-32">
              <div className="flex justify-between text-sm">
                <span>Progress</span>
                <span>18/45</span>
              </div>
              <Progress value={(18 / 45) * 100} className="h-2" />
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-primary">#5</p>
              <p className="text-sm text-muted-foreground">Rank</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Recent Victories */}
        <div className="space-y-6 lg:col-span-2">
          <Card className="border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-primary">
                <Award className="h-5 w-5" />
                Recent Victories
              </CardTitle>
              <CardDescription>Latest achievements unlocked</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentVictories.map(victory => (
                <Card
                  key={victory.title}
                  className="flex items-center gap-4 p-4 transition-all bg-primary/5 hover:bg-primary/10 border border-primary/10 hover:border-primary/30"
                >
                  <victory.icon className="h-8 w-8 text-primary" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold">{victory.title}</h3>
                      <Badge
                        variant="outline"
                        className={victory.rarityClass}
                      >
                        {victory.rarity}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {victory.description}
                    </p>
                    <div className="mt-1 flex items-center gap-2 text-sm text-yellow-500">
                      <Star className="h-4 w-4" />
                      <span>
                        +{victory.xp} XP &bull; {victory.time}
                      </span>
                    </div>
                  </div>
                </Card>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Fighter Rankings */}
        <div className="space-y-6">
          <Card className="border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-primary">
                <TrendingUp className="h-5 w-5" />
                Fighter Rankings
              </CardTitle>
              <CardDescription>Top fighters in your region</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              {rankings.map(fighter => (
                <div
                  key={fighter.rank}
                  className={`flex items-center gap-4 rounded-lg p-3 ${
                    fighter.isCurrentUser
                      ? 'bg-primary/10 ring-1 ring-inset ring-primary/20'
                      : 'hover:bg-muted/50'
                  }`}
                >
                  <div className="flex h-8 w-8 items-center justify-center">
                    {fighter.icon}
                  </div>
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={fighter.avatar} />
                    <AvatarFallback>
                      {fighter.name
                        .split(' ')
                        .map(n => n[0])
                        .join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p
                      className={`font-semibold ${
                        fighter.isCurrentUser ? 'text-primary' : ''
                      }`}
                    >
                      {fighter.name}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Rank #{fighter.rank}
                    </p>
                  </div>
                  <p className="text-sm font-medium text-muted-foreground">
                    {fighter.xp}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
      <div className="space-y-4">
        <h2 className="text-2xl font-bold tracking-tight text-primary">
          Achievement Categories
        </h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {achievementCategories.map(category => (
            <Card key={category.id} className="group relative overflow-hidden border border-primary/20 hover:border-primary/50 transition-colors">
              {category.image && (
                <Image
                  src={category.image.imageUrl}
                  alt={category.image.description}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  data-ai-hint={category.image.imageHint}
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              <div className="relative flex h-full flex-col justify-end p-6 text-white">
                <category.icon className="mb-2 h-8 w-8 text-primary" />
                <h3 className="text-xl font-bold">{category.name}</h3>
                <div className="mt-2 space-y-1">
                  <Progress
                    value={(category.progress / category.total) * 100}
                    className="h-2 [&>div]:bg-primary"
                  />
                  <p className="text-sm text-white/80">
                    {category.progress}/{category.total} completed
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
