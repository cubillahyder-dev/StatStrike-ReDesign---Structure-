
import type { Metadata } from 'next';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Check } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Subscription | StatStrike',
  description: 'Choose a plan that fits your needs.',
};

const tiers = [
  {
    name: 'Basic',
    price: 'Free',
    priceMonthly: null,
    description: 'Log workouts, track progress, and engage with the community.',
    features: [
      'Log workouts (rounds, drills, duration, calories, RPE)',
      'Track progress (sessions per week, total hours, calories burned)',
      'Personal profile (bio, stats, training style)',
      'Community feed (post images/videos, like, comment, follow friends)',
      'Monthly challenges',
      'Achievements & badges',
    ],
    cta: 'Get Started',
    variant: 'outline',
  },
  {
    name: 'Pro',
    price: '₱149',
    priceMonthly: '/month',
    description: 'Unlock advanced features and customization.',
    features: [
      'Custom workout templates',
      'Unlimited access to weekly leaderboards',
      'Highlight sharing of training clips with captions',
      'Gamification system with belt-level progression',
      'Extended community features',
    ],
    cta: 'Upgrade to Pro',
    variant: 'default',
  },
  {
    name: 'Premium',
    price: '₱249',
    priceMonthly: '/month',
    description: 'For the ultimate training experience.',
    features: [
      'Advanced progress insights (charts, streaks)',
      'Training programs with progress tracking',
      'Nutrition & conditioning guides',
      'Sparring log with key moment annotation',
      'Host & join fight camps',
      'Priority support and early access',
    ],
    cta: 'Go Premium',
    variant: 'outline',
  },
];

export default function SubscriptionPage() {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold tracking-tight">Select a Plan</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Choose the plan that's right for your training.
        </p>
      </div>
      <div className="grid max-w-5xl grid-cols-1 gap-8 mx-auto md:grid-cols-3">
        {tiers.map((tier) => (
          <Card key={tier.name} className={`flex flex-col ${tier.name === 'Pro' ? 'border-primary' : ''}`}>
            <CardHeader>
              <CardTitle>{tier.name}</CardTitle>
              <CardDescription>{tier.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 space-y-6">
                <div className="text-4xl font-bold">
                    {tier.price}
                    {tier.priceMonthly && <span className="text-sm font-normal text-muted-foreground">{tier.priceMonthly}</span>}
                </div>
                <ul className="space-y-3">
                    {tier.features.map((feature) => (
                        <li key={feature} className="flex items-start">
                            <Check className="w-4 h-4 mr-2 text-primary flex-shrink-0 mt-1" />
                            <span className="text-muted-foreground">{feature}</span>
                        </li>
                    ))}
                </ul>
            </CardContent>
            <CardFooter>
              <Button className="w-full" variant={tier.variant as any}>
                {tier.cta}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
