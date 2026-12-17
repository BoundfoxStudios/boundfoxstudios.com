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

interface Level {
  readonly slug: string;
  readonly name: string;
  readonly hasEvent: boolean;
  readonly tagline: string;
  readonly description: string;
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
    title: 'Events during a run',
    text: 'Six of the twelve levels have an event. In Thrill Park, you grind the roller coaster track and then ride the coaster.',
  },
  {
    title: 'Short runs',
    text: 'Three minutes and five goals per level, so a run fits into any short break.',
  },
  {
    title: 'Arcade controls',
    text: 'Simple on gamepad, keyboard and touch. Tricks are easy to land and chain into combos.',
  },
];

const STEPS: readonly Step[] = [
  {
    title: 'Drop in',
    text: 'Pick a level and your skater, then the clock starts.',
    highlighted: false,
  },
  {
    title: 'Skate',
    text: 'Do tricks and chain them into combos. If you fall, the combo is lost.',
    highlighted: false,
  },
  {
    title: 'Catch the event',
    text: 'In some levels an event starts during the run. Reach it in time for bonus points and 30 extra seconds.',
    highlighted: true,
  },
  {
    title: 'Hit goals',
    text: 'Score, combo, collectibles, grind time or a set trick. Each goal is a star.',
    highlighted: false,
  },
  {
    title: 'Unlock',
    text: 'With enough stars you unlock the next level.',
    highlighted: false,
  },
];

const LEVELS: readonly Level[] = [
  {
    slug: 'plaza',
    name: 'Kenney Plaza',
    hasEvent: false,
    tagline: 'The starter park',
    description: 'Sunny concrete, shiny rails and a parked car that is just begging to be ollied.',
  },
  {
    slug: 'bowl',
    name: 'Bowl-a-rama',
    hasEvent: false,
    tagline: 'Bowls and transitions',
    description: 'Deep bowls and smooth coping with enough vert to high-five the clouds.',
  },
  {
    slug: 'timber',
    name: 'Timber Yard',
    hasEvent: true,
    tagline: 'The log train',
    description:
      'Hop between stacked timber platforms and grind the high rails without catching a splinter.',
  },
  {
    slug: 'scrapyard',
    name: 'Scrap Yard',
    hasEvent: true,
    tagline: 'The press',
    description:
      'Rusty cars, stacked crates and steel ramps. Grind the junk before it gets crushed.',
  },
  {
    slug: 'forest',
    name: 'Pine Hollow',
    hasEvent: false,
    tagline: 'Soft ground that keeps your tracks',
    description: 'Fallen logs, mossy rocks and a tree house deck deep in the pines.',
  },
  {
    slug: 'rooftops',
    name: 'Rooftop Run',
    hasEvent: false,
    tagline: 'Tailwind gusts',
    description: 'Gap the rooftops at sunset. Miss a landing and it is a long way down.',
  },
  {
    slug: 'graveyard',
    name: 'Graveyard Shift',
    hasEvent: true,
    tagline: 'Midnight',
    description: 'Grind the crypts by lantern light. The locals are dead quiet, mostly.',
  },
  {
    slug: 'themepark',
    name: 'Thrill Park',
    hasEvent: true,
    tagline: 'Jackpot coaster',
    description: 'Grind the queue rails, ride the monorail and skip every line in the park.',
  },
  {
    slug: 'village',
    name: 'Snowbound Village',
    hasEvent: false,
    tagline: 'Ice patches',
    description:
      'Log fences, snow banks and sleds parked everywhere. Keep your wheels out of the drifts.',
  },
  {
    slug: 'factory',
    name: 'Assembly Line',
    hasEvent: true,
    tagline: 'Shift change',
    description:
      'Grind the conveyors, ride the catwalks and dodge the robot arms. No clocking out.',
  },
  {
    slug: 'station',
    name: 'Orbital Deck',
    hasEvent: false,
    tagline: 'A skate park in orbit',
    description:
      'Rails and a hangar half pipe high above the planet. Whatever you do, do not look down.',
  },
  {
    slug: 'harbour',
    name: 'Harbour Lights',
    hasEvent: true,
    tagline: 'Cargo boom',
    description:
      'Skate the docks by lamplight. When the cargo boom swings down, grind your way aboard.',
  },
];

const BUILD_STATUS: readonly string[] = [
  '12 levels with five goals each, six of them with a live event',
  '8 languages: English, German, French, Italian, Spanish, Brazilian Portuguese, Polish, Turkish',
  'Windows, macOS and Linux on Steam, iOS and Android in testing',
  'Flips, grabs, grinds and manuals that chain into combos',
  'Timed runs and a Practice mode',
  'Skaters, boards and accessories to choose from',
  'Gamepad, keyboard and touch controls',
  'Music, sound effects and level ambience',
  'TeamCity builds for every platform on every change, uploaded to Steam, TestFlight and Google Play',
  'Automated tests for game rules and level data',
];

const MILESTONES: readonly Milestone[] = [
  {
    date: 'Jan 2027',
    title: 'Playtest',
    text: 'The first external players try the game.',
    badge: 'Next',
  },
  {
    date: 'Mar 2027',
    title: 'Fellowship starts',
    text: 'Art production for new levels begins.',
    badge: null,
  },
  {
    date: 'Oct 2027',
    title: 'Early Access',
    text: 'Early Access launch.',
    badge: null,
  },
  {
    date: 'Mar 2028',
    title: '1.0 release',
    text: 'On PC and mobile.',
    badge: null,
  },
];

const PLANNED_FEATURES: readonly PlannedFeature[] = [
  {
    term: 'Downhill',
    description: 'A new level type: long runs down a hill with no turning back.',
  },
  {
    term: 'Online leaderboards',
    description: 'Compare your score in each level with other players.',
  },
  { term: 'Achievements', description: 'Long-term goals on Steam and mobile.' },
];

@Component({
  selector: 'bfs-mini-skate-page',
  imports: [ArrowLink, Badge, SectionHead],
  templateUrl: './mini-skate.html',
})
export class MiniSkate {
  protected readonly highlights = HIGHLIGHTS;
  protected readonly steps = STEPS;
  protected readonly levels = LEVELS;
  protected readonly buildStatus = BUILD_STATUS;
  protected readonly milestones = MILESTONES;
  protected readonly plannedFeatures = PLANNED_FEATURES;
}
