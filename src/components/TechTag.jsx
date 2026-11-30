/* eslint-disable react-refresh/only-export-components */
import { Brain, Smartphone, Database, Zap, FlaskConical, Network, ShoppingCart, Briefcase, CloudSun, Boxes, LayoutTemplate, Braces } from 'lucide-react';
import { getSkillIcon } from './SkillIcons';

/**
 * Maps a free-text tech tag (e.g. "Next.js", "WhatsApp API") to an icon.
 * Order matters: specific matches come before broad substring matches
 * (e.g. "react native" before "react", "javascript" before "java").
 */
export function getTagIcon(tag) {
  const t = tag.toLowerCase();

  if (t.includes('next')) return getSkillIcon('nextjs');
  if (t.includes('nestjs')) return getSkillIcon('nestjs');
  if (t.includes('typescript') || t === 'ts') return getSkillIcon('typescript');
  if (t === 'redis') return getSkillIcon('redis');
  if (t.includes('prisma')) return getSkillIcon('prisma');
  if (t.includes('bullmq')) return <Zap size={14} color="#C5364F" />;
  if (t.includes('whatsapp')) return <Network size={14} color="#25D366" />;
  if (t.includes('rag') || t.includes('vector')) return <Database size={14} color="#5A67D8" />;
  if (t.includes('commerce')) return <ShoppingCart size={14} color="#7f54b3" />;
  if (t.includes('vercel')) return getSkillIcon('vercel');
  if (t === 'render' || t.includes('render.com')) return getSkillIcon('render');
  if (t === 'neon' || t.includes('neon db')) return getSkillIcon('neon');
  if (t.includes('github actions')) return getSkillIcon('githubactions');
  if (t.includes('ci/cd')) return getSkillIcon('cicd');
  if (t.includes('terraform')) return getSkillIcon('terraform');
  // AWS and its services (ECS Fargate, RDS, ECR, ALB, CloudWatch, IAM/OIDC) share the AWS mark
  if (/\b(aws|amazon|ecs|fargate|rds|ecr|alb|cloudwatch|iam)\b/.test(t)) return getSkillIcon('aws');
  if (t.includes('jest')) return getSkillIcon('jest');
  if (t.includes('playwright')) return getSkillIcon('playwright');
  if (t.includes('react native')) return getSkillIcon('reactnative');
  if (t.includes('react')) return getSkillIcon('react');
  if (t.includes('python')) return getSkillIcon('python');
  if (t.includes('node')) return getSkillIcon('node');
  if (t.includes('javascript') || t === 'js') return getSkillIcon('javascript');
  if (t.includes('html')) return getSkillIcon('html5');
  if (t.includes('css')) return getSkillIcon('css3');
  if (t.includes('php')) return getSkillIcon('php');
  if (t.includes('postgres')) return getSkillIcon('postgresql');
  if (t.includes('mysql')) return getSkillIcon('mysql');
  if (t.includes('mongodb')) return getSkillIcon('mongodb');
  if (t.includes('firebase')) return getSkillIcon('firebase');
  if (t.includes('java')) return getSkillIcon('java');
  if (t.includes('tensorflow')) return getSkillIcon('tensorflow');
  if (t.includes('vite')) return getSkillIcon('vite');
  if (t.includes('bootstrap')) return getSkillIcon('bootstrap');
  if (t.includes('tailwind')) return getSkillIcon('tailwind');
  if (t.includes('docker')) return getSkillIcon('docker');
  if (t.includes('fastapi')) return getSkillIcon('fastapi');
  if (t.includes('express')) return <Braces size={14} color="#94a3b8" />;

  // Conceptual tags
  if (t.includes('llama') || t.includes('bart') || t.includes('semantic') || t.includes('ai') || t.includes('learning')) return <Brain size={14} color="#8b5cf6" />;
  if (t.includes('mobile')) return <Smartphone size={14} color="#f43f5e" />;
  if (t.includes('bioinformatics')) return <FlaskConical size={14} color="#14b8a6" />;
  if (t.includes('algorithm')) return <Network size={14} color="#f59e0b" />;
  if (t.includes('business')) return <Briefcase size={14} color="#64748b" />;
  if (t.includes('weather')) return <CloudSun size={14} color="#eab308" />;
  if (t.includes('oop')) return <Boxes size={14} color="#ef4444" />;
  if (t.includes('design')) return <LayoutTemplate size={14} color="#d946ef" />;
  if (t.includes('api') || t.includes('sql')) return <Braces size={14} color="#06b6d4" />;
  return null;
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
