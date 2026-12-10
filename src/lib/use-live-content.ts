'use client';

import { useEffect, useState } from 'react';
import type { LiveMenuItem } from '@/data/dining/live-menu';
import type { BlogPostIndexItem, SocialLinksMap } from '@/lib/cms-overrides';
import type { Property } from '@/types/content';

export interface LiveContentPayload {
  properties: Property[];
  menuItems: LiveMenuItem[];
  blogPosts: BlogPostIndexItem[];
  socialLinks: SocialLinksMap;
}

let inFlightPromise: Promise<LiveContentPayload | null> | null = null;

async function fetchLiveContent(): Promise<LiveContentPayload | null> {
  if (typeof window === 'undefined' || typeof fetch !== 'function') return null;
  if (!inFlightPromise) {
    inFlightPromise = fetch('/api/content/live', { cache: 'no-store' })
      .then(async (res) => {
        if (!res.ok) return null;
        const json = (await res.json().catch(() => null)) as
          | ({ ok?: boolean } & Partial<LiveContentPayload>)
          | null;
        if (!json?.ok || !json.properties || !json.menuItems || !json.blogPosts || !json.socialLinks) {
          return null;
        }
        return {
          properties: json.properties,
          menuItems: json.menuItems,
          blogPosts: json.blogPosts,
          socialLinks: json.socialLinks,
        };
      })
      .catch(() => null)
      .finally(() => {
        window.setTimeout(() => {
          inFlightPromise = null;
        }, 2000);
      });
  }
  return inFlightPromise;
}

export function useLiveContent(): LiveContentPayload | null {
  const [data, setData] = useState<LiveContentPayload | null>(null);

  useEffect(() => {
    let active = true;
    void fetchLiveContent().then((payload) => {
      if (active && payload) {
        setData(payload);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  return data;
}
