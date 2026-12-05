import { notFound } from 'next/navigation';

// The root layout lives inside the (pages) route group, so unmatched URLs
// never reach a group-level not-found.tsx on their own. This catch-all
// claims every unknown path and hands it to the not-found boundary, which
// renders our branded 404 inside the site chrome.
export default function NotFoundCatchAll() {
  notFound();
}
