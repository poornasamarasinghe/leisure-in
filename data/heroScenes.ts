import type { ImageSpaceTone } from '@/components/ui/ImageSpace';

export type HeroScene = {
  name: string;
  subtitle: string;
  slotLabel: string;
  image: string;
  tone: ImageSpaceTone;
  tag: string;
};

export const HERO_SCENES: HeroScene[] = [
  {
    name: 'Sigiriya & Culture',
    subtitle: 'Ancient rock fortresses, royal cities & warm village lunches',
    slotLabel: 'Hero Scene 01 · Sigiriya Sunrise Fortress',
    image: '/pidurangala.webp',
    tone: 'emerald',
    tag: 'Cultural Triangle',
  },
  {
    name: 'Tea Country & Ella',
    subtitle: 'Misty emerald estates, waterfalls & iconic highland rail',
    slotLabel: 'Hero Scene 02 · Ella Nine Arch & Tea Hills',
    image: '/nuwaraeliya.webp',
    tone: 'forest',
    tag: 'Central Highlands',
  },
  {
    name: 'Yala Safari',
    subtitle: 'Dawn 4×4 wildlife tracks, elephant herds & coastal lagoons',
    slotLabel: 'Hero Scene 03 · Yala National Park Herd',
    image: '/yala safari.webp',
    tone: 'sun',
    tag: 'Wildlife & Nature',
  },
  {
    name: 'Galle & South Coast',
    subtitle: 'UNESCO fort ramparts, turquoise bays & golden sunsets',
    slotLabel: 'Hero Scene 04 · Galle Fort & Palm Bay',
    image: '/mirissa3.webp',
    tone: 'ocean',
    tag: 'Beach & Coast',
  },
];
