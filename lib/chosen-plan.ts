'use client';

import { useSyncExternalStore } from 'react';
import { MAX_USERS, MIN_USERS } from '@/lib/content/pricing';

/** The user count picked on the pricing page, kept for this tab so the contact form can send it. The plan follows from it. */
const KEY = 'ab_plan_users';
const CHANGED = 'ab-plan-changed';

function read(): number | null {
  try {
    const n = Number(sessionStorage.getItem(KEY));
    return Number.isInteger(n) && n >= MIN_USERS && n <= MAX_USERS ? n : null;
  } catch {
    return null; // storage blocked
  }
}

export function choosePlanUsers(users: number | null) {
  try {
    if (users === null) sessionStorage.removeItem(KEY);
    else sessionStorage.setItem(KEY, String(users));
  } catch {
    // storage blocked: the form simply has no plan
  }
  window.dispatchEvent(new Event(CHANGED));
}

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGED, onChange);
  return () => window.removeEventListener(CHANGED, onChange);
}

/** Null until the visitor picks a plan (and while rendering on the server). */
export const useChosenPlanUsers = () => useSyncExternalStore(subscribe, read, () => null);
