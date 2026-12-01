import {
  Bot, Boxes, Braces, BrainCircuit, Briefcase, CloudSun, Database, Dna, FileSearch,
  GitMerge, Languages, LayoutTemplate, Network, ScanEye, Search, ShieldCheck,
  ShoppingCart, Smartphone, Sparkles, TrendingUp, Waypoints, Workflow, Zap,
} from 'lucide-react';
import { fallbackIcons } from './SkillIconsFallback';
import { ConceptTile, TechLogo } from './TechIcon';

/*
 * Skill and technology icons.
 *
 * Brand logos are the official full-colour SVGs, bundled locally from the
 * Iconify "logos" set (gilbarbara/logos, CC0) and the Devicon set (MIT) for
 * scikit-learn. They are rendered with <img>, so their internal gradient ids
 * never clash and no script inside an SVG could ever run. Logos that are
 * black or near-black ship a "-dark" variant (the brand's own white version),
 * which the stylesheet swaps in when the dark theme is active.
 *
 * Concepts without a logo (RAG, NLP, ...) use a gradient tile in the same
 * visual weight as the brand marks.
 */

const files = import.meta.glob('../assets/tech/*.svg', { eager: true, query: '?url', import: 'default' });
const logoUrl = (name) => files[`../assets/tech/${name}.svg`];

// Different keys used across the data and the project tags
const ALIASES = { node: 'nodejs', tailwind: 'tailwindcss', reactnative: 'react' };

const CONCEPTS = {
  sql:          { icon: Database,     from: '#3B82F6', to: '#1D4ED8' },
  llm:          { icon: Bot,          from: '#6366F1', to: '#4338CA' },
  genai:        { icon: Sparkles,     from: '#EC4899', to: '#A21CAF' },
  rag:          { icon: FileSearch,   from: '#8B5CF6', to: '#6D28D9' },
  vector:       { icon: Waypoints,    from: '#F59E0B', to: '#C2410C' },
  workflows:    { icon: Workflow,     from: '#0EA5E9', to: '#0369A1' },
  guardrails:   { icon: ShieldCheck,  from: '#22C55E', to: '#15803D' },
  nlp:          { icon: Languages,    from: '#14B8A6', to: '#0F766E' },
  deeplearning: { icon: BrainCircuit, from: '#F97316', to: '#C2410C' },
  vision:       { icon: ScanEye,      from: '#F43F5E', to: '#BE123C' },
  optimization: { icon: TrendingUp,   from: '#06B6D4', to: '#0E7490' },
  cicd:         { icon: GitMerge,     from: '#64748B', to: '#334155' },
  // Project-tag concepts
  search:         { icon: Search,         from: '#8B5CF6', to: '#5B21B6' },
  queue:          { icon: Zap,            from: '#E11D48', to: '#9F1239' },
  commerce:       { icon: ShoppingCart,   from: '#A855F7', to: '#7E22CE' },
  mobile:         { icon: Smartphone,     from: '#F43F5E', to: '#BE123C' },
  bioinformatics: { icon: Dna,            from: '#14B8A6', to: '#0F766E' },
  algorithms:     { icon: Network,        from: '#F59E0B', to: '#B45309' },
  business:       { icon: Briefcase,      from: '#64748B', to: '#334155' },
  weather:        { icon: CloudSun,       from: '#EAB308', to: '#CA8A04' },
  oop:            { icon: Boxes,          from: '#EF4444', to: '#B91C1C' },
  design:         { icon: LayoutTemplate, from: '#D946EF', to: '#A21CAF' },
  api:            { icon: Braces,         from: '#06B6D4', to: '#0E7490' },
};

/** Returns the icon element for a skill/technology key, or null if there is none. */
export function getSkillIcon(iconKey) {
  if (!iconKey) return null;
  const key = ALIASES[iconKey] || iconKey;
  if (logoUrl(key)) return <TechLogo light={logoUrl(key)} dark={logoUrl(`${key}-dark`)} />;
  if (CONCEPTS[key]) return <ConceptTile {...CONCEPTS[key]} />;
  return fallbackIcons[key] || null;
}
