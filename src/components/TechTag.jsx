/* eslint-disable react-refresh/only-export-components */
import { getSkillIcon } from './SkillIcons';

/*
 * Free-text tech tag (e.g. "RDS PostgreSQL", "IAM / OIDC") -> icon key.
 * First match wins, so specific rules come before broad ones
 * ("rds" before "postgres", "react native" before "react", "javascript" before "java").
 * Brand keys resolve to official logos; the rest to concept tiles (see SkillIcons).
 */
const TAG_RULES = [
  // AWS services get their own service icons; anything else AWS gets the AWS mark
  [/fargate|\becs\b/, 'awsfargate'],
  [/\brds\b/, 'awsrds'],
  [/\balb\b|\belb\b|load balancer/, 'awselb'],
  [/\biam\b|oidc/, 'awsiam'],
  [/secrets manager/, 'awssecrets'],
  [/cloudwatch/, 'awscloudwatch'],
  [/\b(aws|amazon|ecr)\b|cloud map/, 'aws'],

  [/next/, 'nextjs'],
  [/nestjs/, 'nestjs'],
  [/typescript|^ts$/, 'typescript'],
  [/^redis$/, 'redis'],
  [/prisma/, 'prisma'],
  [/bullmq/, 'queue'],
  [/whatsapp/, 'whatsapp'],
  [/pgvector|vector/, 'vector'],
  [/\brag\b/, 'rag'],
  [/semantic/, 'search'],
  [/commerce/, 'commerce'],
  [/vercel/, 'vercel'],
  [/^render$|render\.com/, 'render'],
  [/^neon$|neon db/, 'neon'],
  [/github actions/, 'githubactions'],
  [/ci\/cd/, 'cicd'],
  [/terraform/, 'terraform'],
  [/jest/, 'jest'],
  [/playwright/, 'playwright'],
  [/react native/, 'reactnative'],
  [/react/, 'react'],
  [/expo/, 'expo'],
  [/python/, 'python'],
  [/node/, 'nodejs'],
  [/javascript|^js$/, 'javascript'],
  [/html/, 'html5'],
  [/css/, 'css3'],
  [/php/, 'php'],
  [/postgres/, 'postgresql'],
  [/mysql/, 'mysql'],
  [/mongodb/, 'mongodb'],
  [/firebase/, 'firebase'],
  [/java/, 'java'],
  [/tensorflow/, 'tensorflow'],
  [/vite/, 'vite'],
  [/bootstrap/, 'bootstrap'],
  [/tailwind/, 'tailwindcss'],
  [/docker/, 'docker'],
  [/fastapi/, 'fastapi'],

  // Models and concepts
  [/llama/, 'meta'],
  [/bart|nlp/, 'nlp'],
  [/\bai\b|learning/, 'llm'],
  [/mobile/, 'mobile'],
  [/bioinformatics/, 'bioinformatics'],
  [/algorithm/, 'algorithms'],
  [/business/, 'business'],
  [/weather/, 'weather'],
  [/\boop\b/, 'oop'],
  [/design/, 'design'],
  [/express|api|sql/, 'api'],
];

/** Maps a free-text tech tag to its icon element, or null. */
export function getTagIcon(tag) {
  const t = tag.toLowerCase();
  const rule = TAG_RULES.find(([pattern]) => pattern.test(t));
  return rule ? getSkillIcon(rule[1]) : null;
}

export default function TechTag({ label }) {
  const icon = getTagIcon(label);
  return (
    <li className="tech-tag">
      {icon && <span className="tech-tag__icon" aria-hidden="true">{icon}</span>}
      {label}
    </li>
  );
}
