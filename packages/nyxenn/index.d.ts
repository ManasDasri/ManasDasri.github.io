import type { ReactElement, ReactNode } from 'react';

export type IconName = 'github' | 'x-logo' | 'linkedin' | 'leetcode' | 'reddit' | 'file' | 'calendar' | 'mail' | 'bulb' | 'moon' | 'search' | 'stack' | 'folder' | 'merge' | 'pen' | 'book' | 'bookmark' | 'briefcase' | 'receipt' | 'toggle' | 'download' | 'music' | 'sound' | 'plane';
export type Metal = 'blue' | 'steel' | 'gold' | 'sea';
export const names: IconName[];
export type Creature = 'starfish' | 'crab' | 'seahorse' | 'clownfish' | 'shell' | 'octopus' | 'turtle' | 'pearl';
export interface Day { date: string; count: number }
export type Find = string | { text: string; creature: Creature; label?: string };
export function TidePool(props: { user?: string; days?: Day[]; finds?: Record<string, Find>; unit?: string; note?: ReactNode; children?: ReactNode; className?: string }): ReactElement;
export function Surge(props: { children: ReactNode }): ReactElement;
export function Glass(props: { name: IconName; size?: number; tone?: Metal; className?: string }): ReactElement;
