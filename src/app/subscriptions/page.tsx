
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
    name: 'Free',
    price: '$0',
    description: 'For individuals starting their fitness journey.',
    features: [
      'Track up to 5 workouts per month',
      'Basic workout statistics',
      'Community access',
    ],
    cta: 'Get Started',
    variant: 'outline',
  },
  {
    name: 'Pro',
    price: '$9.99',
    description: 'For dedicated athletes who want more.',
    features: [
      'Unlimited workout logging',
      'Advanced performance analytics',
      'AI Personalized workout plans',
      'Priority support',
    ],
    cta: 'Upgrade to Pro',
    variant: 'default',
  },
  {
    name: 'Team',
    price: 'Contact Us',
    description: 'For coaches and teams to train together.',
    features: [
      'All Pro features',
      'Team management dashboard',
      'Shared workout plans',
      'Group analytics',
    ],
    cta: 'Contact Sales',
    variant: 'outline',
  },
];

export default function SubscriptionPage() {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold tracking-tight">Subscription Tiers</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Find the perfect plan to unlock your potential.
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
                    {tier.name !== 'Team' && tier.price !== '$0' && <span className="text-sm font-normal text-muted-foreground">/month</span>}
                </div>
                <ul className="space-y-3">
                    {tier.features.map((feature) => (
                        <li key={feature} className="flex items-center">
                            <Check className="w-4 h-4 mr-2 text-primary" />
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
