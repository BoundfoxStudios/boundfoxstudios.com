import { Component } from '@angular/core';

import { ArrowLink } from '../../ui/arrow-link/arrow-link';
import { Badge } from '../../ui/badge/badge';
import { SectionHead } from '../../ui/section-head/section-head';

interface Highlight {
  readonly title: string;
  readonly text: string;
}

interface Step {
  readonly title: string;
  readonly text: string;
  readonly highlighted: boolean;
}

interface Video {
  readonly title: string;
  readonly href: string;
  readonly ariaLabel: string;
  readonly thumbnail: string;
}

interface Milestone {
  readonly date: string;
  readonly title: string;
  readonly text: string;
  readonly badge: string | null;
}

interface PlannedFeature {
  readonly term: string;
  readonly description: string;
}

const HIGHLIGHTS: readonly Highlight[] = [
  {
    title: 'Your program is the gameplay',
    text: 'Every robot runs a program you wire together from nodes such as walk, pick up, cut, cook and serve. Better programs serve more guests and earn more money.',
  },
  {
    title: 'Cozy until something breaks',
    text: 'While every program runs smoothly, the game is cozy and you can simply watch. When something goes wrong, you are under pressure to fix your program and get the restaurant running again.',
  },
  {
    title: 'A real restaurant around it',
    text: 'Guests order, eat, pay and tip, and they lose patience when they wait too long. Dirty plates pile up until a robot washes them. You also manage the money and decide what to buy next.',
  },
];

const STEPS: readonly Step[] = [
  {
    title: 'Program',
    text: 'Wire robot programs from nodes and subprograms.',
    highlighted: false,
  },
  {
    title: 'Open up',
    text: 'Guests walk in from the street, sit down and order.',
    highlighted: false,
  },
  {
    title: 'Watch',
    text: 'Robots cook, serve and clear tables. You can follow a running program node by node.',
    highlighted: false,
  },
  {
    title: 'Debug',
    text: 'When a robot is stuck or guests lose patience, find the bottleneck and fix the program.',
    highlighted: true,
  },
  {
    title: 'Grow',
    text: 'Spend coins on tables, new dishes, more robots and upgrades.',
    highlighted: false,
  },
];

const PROGRAMMING_FEATURES: readonly string[] = [
  'Subprograms with parameters that you build once and reuse in other programs',
  'If branches and error outputs',
  'A live trace that follows a robot into any subprogram',
  'Example programs for solo, waiter and cook robots',
  'Upgrades: a second arm, more memory for bigger programs and a faster processor',
];

const VIDEOS: readonly Video[] = [
  {
    title: 'One day at the restaurant',
    href: 'https://www.youtube.com/watch?v=ZMvyWATRX2c',
    ariaLabel: 'Watch “One day at the restaurant” on YouTube',
    thumbnail: 'motion',
  },
  {
    title: 'Program a robot',
    href: 'https://www.youtube.com/watch?v=BeKPQlyGlTU',
    ariaLabel: 'Watch “Program a robot” on YouTube',
    thumbnail: 'programming',
  },
];

const BUILD_STATUS: readonly string[] = [
  '3 upgrades per robot: second arm, more memory, faster processor',
  '7 dishes, including salad, burgers, cake, tea and lemonade',
  'Windows, macOS and Linux builds on Steam, backed by TeamCity CI',
  'Guided tutorial, demo restaurant and photo mode',
  'Guests who order, eat, pay and tip',
  'Ticket printer and ticket rail for the cooks',
  'Shop, goals with rewards and a day summary',
  'Dish cycle: dirty plates and pans, sink, dishwasher robot',
  'A city corner with traffic and passers-by',
  'Sound effects, ambience and music',
  'Save games and automated tests',
];

const MILESTONES: readonly Milestone[] = [
  {
    date: 'Dec 2026',
    title: 'Pitch build',
    text: 'Playable on Steam with the core loop, 7 dishes and a tutorial.',
    badge: 'Now',
  },
  {
    date: 'Mar 2027',
    title: 'Fellowship starts',
    text: 'Art production with external artists begins.',
    badge: null,
  },
  {
    date: 'Mar 2028',
    title: 'Early Access',
    text: 'Already polished at launch, so Early Access is for player feedback and fine-tuning.',
    badge: null,
  },
  {
    date: 'Sep 2028',
    title: '1.0 release',
    text: 'A “Farm” DLC could follow, where players grow their own ingredients with the same node mechanic.',
    badge: null,
  },
];

const PLANNED_FEATURES: readonly PlannedFeature[] = [
  { term: 'Campaign', description: 'Structured progression through the game.' },
  {
    term: 'Renovation',
    description: 'Move to a bigger restaurant and draw your own walls and rooms.',
  },
  { term: 'Decoration', description: 'Decor that influences your guests.' },
  { term: 'Guests', description: 'Different tastes and patience levels, plus VIP guests.' },
  {
    term: 'Own art',
    description:
      'Robots, guests and kitchen in one consistent style. The pitch build still runs on stock character packs and dev art by Kay Lousberg.',
  },
];

@Component({
  selector: 'bfs-robo-kitchen-page',
  imports: [ArrowLink, Badge, SectionHead],
  templateUrl: './robo-kitchen.html',
})
export class RoboKitchen {
  protected readonly highlights = HIGHLIGHTS;
  protected readonly steps = STEPS;
  protected readonly programmingFeatures = PROGRAMMING_FEATURES;
  protected readonly videos = VIDEOS;
  protected readonly buildStatus = BUILD_STATUS;
  protected readonly milestones = MILESTONES;
  protected readonly plannedFeatures = PLANNED_FEATURES;
}
