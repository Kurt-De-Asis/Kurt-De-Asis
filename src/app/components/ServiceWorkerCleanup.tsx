'use client';

import { useEffect } from 'react';

export default function ServiceWorkerCleanup() {
  useEffect(() => {
    if (!('serviceWorker' in navigator)) return;

    navigator.serviceWorker
      .getRegistrations()
      .then((registrations) => {
        registrations.forEach((registration) => registration.unregister());
      })
      .catch(() => {});

    if ('caches' in window) {
      caches
        .keys()
        .then((keys) => {
          keys
            .filter((key) => key.startsWith('portfolio-'))
            .forEach((key) => caches.delete(key));
        })
        .catch(() => {});
    }
  }, []);

  return null;
}
