import type { CSSProperties, ReactElement, ReactNode } from 'react';

export type IconName = 'github' | 'x-logo' | 'linkedin' | 'leetcode' | 'reddit' | 'file' | 'calendar' | 'mail' | 'bulb' | 'moon' | 'search' | 'stack' | 'folder' | 'merge' | 'pen' | 'book' | 'bookmark' | 'briefcase' | 'receipt' | 'toggle' | 'download' | 'music' | 'sound' | 'plane';
export type Metal = 'blue' | 'steel' | 'gold' | 'sea';
export const names: IconName[];
export type BranchTone = 'indigo' | 'plum' | 'ink' | 'gold';
export const tones: BranchTone[];
export function Branch(props: { seed?: number; tone?: BranchTone; time?: number; flip?: boolean; className?: string; style?: CSSProperties }): ReactElement;
export function Surge(props: { children: ReactNode }): ReactElement;
export function Glass(props: { name: IconName; size?: number; tone?: Metal; className?: string }): ReactElement;
