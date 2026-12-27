import type { CSSProperties, ReactElement, ReactNode } from 'react';

export type IconName = 'github' | 'x-logo' | 'linkedin' | 'leetcode' | 'reddit' | 'file' | 'calendar' | 'mail' | 'bulb' | 'moon' | 'search' | 'stack' | 'folder' | 'merge' | 'pen' | 'book' | 'bookmark' | 'briefcase' | 'receipt' | 'toggle' | 'download' | 'music' | 'sound' | 'plane';
export type Metal = 'blue' | 'steel' | 'gold' | 'sea';
export const names: IconName[];
export function Signature(props: { ink: string; weight?: number; speed?: number; still?: boolean; box?: string; className?: string; style?: CSSProperties }): ReactElement;
export function Surge(props: { children: ReactNode }): ReactElement;
export function Glass(props: { name: IconName; size?: number; tone?: Metal; className?: string }): ReactElement;
