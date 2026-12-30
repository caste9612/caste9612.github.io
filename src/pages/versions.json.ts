import type { APIRoute } from 'astro';
import { projects } from '../data/projects';
import { repo } from '../lib/github';

// The versions the site is showing. The deploy workflow compares them every hour with those on GitHub
// (scripts/fetch-github.mjs --news) and builds the site again when one is newer.
export const GET: APIRoute = () => Response.json(Object.fromEntries(projects.map((p) => [p.slug, repo(p.slug).latest?.tag ?? null])));
