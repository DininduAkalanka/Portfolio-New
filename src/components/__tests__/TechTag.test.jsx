import { render } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { getTagIcon } from '../TechTag';
import { getSkillIcon } from '../SkillIcons';
import { portfolioData } from '../../data/defaultData';

const allTags = [...new Set(portfolioData.projects.flatMap((p) => p.tags || []))];

const iconKind = (element) => {
  const { container } = render(<span>{element}</span>);
  if (container.querySelector('img')) return container.querySelector('img').getAttribute('src');
  if (container.querySelector('.tech-concept')) return 'tile';
  return container.querySelector('svg') ? 'svg' : null;
};

describe('Tech icons', () => {
  it.each(allTags)('project tag "%s" has an icon', (tag) => {
    expect(iconKind(getTagIcon(tag))).toBeTruthy();
  });

  it.each(portfolioData.skills.map((s) => [s.name, s.iconKey]))('skill "%s" has an icon', (_, key) => {
    expect(iconKind(getSkillIcon(key))).toBeTruthy();
  });

  it('uses AWS service icons for AWS services, not just the AWS mark', () => {
    const tag = (label) => iconKind(getTagIcon(label));
    const skill = (key) => iconKind(getSkillIcon(key));
    expect(tag('ECS Fargate')).toBe(skill('awsfargate'));
    expect(tag('RDS PostgreSQL')).toBe(skill('awsrds'));
    expect(tag('IAM / OIDC')).toBe(skill('awsiam'));
    expect(tag('ECS Fargate')).not.toBe(skill('aws'));
    // order-sensitive cases
    expect(tag('React Native')).toBe(skill('react'));
    expect(tag('JavaScript')).toBe(skill('javascript'));
    expect(tag('Java')).toBe(skill('java'));
  });
});
