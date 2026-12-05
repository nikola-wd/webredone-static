import type { MDXRemoteProps } from 'next-mdx-remote/rsc';

/**
 * Options for every <MDXRemote> in the app.
 *
 * next-mdx-remote 6 (needed for CVE-2026-0969) strips JS expressions from MDX
 * by default. Our MDX lives in this repo (trusted) and its components take
 * expression props — `code={`…`}`, `width={1032}` — so JS is allowed, while
 * `blockDangerousJS` (default true) still blocks eval/Function/process/require.
 */
export const MDX_OPTIONS: MDXRemoteProps['options'] = {
  blockJS: false,
};
