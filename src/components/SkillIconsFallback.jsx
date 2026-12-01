import { 
  SiTypescript, SiExpo, SiAngular, SiFastapi, SiJsonwebtokens, SiPytorch, 
  SiTensorflow, SiDocker, SiPostman, SiGithubactions, SiSpacex,
  SiNestjs, SiRedis, SiPrisma, SiNextdotjs, SiPython,
  SiReact, SiNodedotjs, SiMysql, SiPostgresql, SiMongodb, SiFirebase,
  SiPhp, SiHtml5, SiCss, SiBootstrap, SiJavascript, SiGit, SiGithub,
  SiFlutter, SiKubernetes, SiVercel, SiVite, SiTailwindcss,
  SiGraphql, SiRedux, SiWebpack, SiJest, SiLinux, SiNpm,
  SiRender, SiUpstash, SiTerraform, SiPytest, SiCypress, SiK6, SiScikitlearn
} from 'react-icons/si';
import { 
  FaJava, FaNetworkWired, FaDatabase, 
  FaRobot, FaMobileAlt, FaCodeBranch, FaEye, FaCogs, FaMagic, FaChartLine,
  FaServer, FaBrain, FaMicrochip, FaVial, FaAws, FaLanguage, FaShieldAlt
} from 'react-icons/fa';
import { VscVscode } from 'react-icons/vsc';

export const fallbackIcons = {
  // Languages
  typescript:    <SiTypescript color="#3178C6" size="1em" />,
  javascript:    <SiJavascript color="#F7DF1E" size="24" />,
  python:        <SiPython color="#3776AB" size="24" />,
  java:          <FaJava color="#007396" size="24" />,
  php:           <SiPhp color="#777BB4" size="24" />,

  // Frontend
  react:         <SiReact color="#61DAFB" size="24" />,
  nextjs:        <SiNextdotjs color="var(--text-primary)" size="24" />,
  vite:          <SiVite color="#646CFF" size="24" />,
  tailwind:      <SiTailwindcss color="#06B6D4" size="24" />,
  html5:         <SiHtml5 color="#E34F26" size="24" />,
  css3:          <SiCss color="#1572B6" size="24" />,
  css:           <SiCss color="#1572B6" size="24" />,
  bootstrap:     <SiBootstrap color="#7952B3" size="24" />,
  redux:         <SiRedux color="#764ABC" size="24" />,
  graphql:       <SiGraphql color="#E10098" size="24" />,

  // Backend
  nestjs:        <SiNestjs color="#E0234E" size="24" />,
  node:          <SiNodedotjs color="#339933" size="24" />,
  fastapi:       <SiFastapi color="#009688" size="24" />,
  prisma:        <SiPrisma color="currentColor" size="24" />,
  redis:         <SiRedis color="#DC382D" size="24" />,
  bullmq:        <FaServer color="#C5364F" size="24" />,
  jwt:           <SiJsonwebtokens color="var(--text-primary)" size="24" />,
  api:           <FaNetworkWired color="#6BA539" size="24" />,

  // Databases
  postgresql:    <SiPostgresql color="#4169E1" size="24" />,
  mysql:         <SiMysql color="#4479A1" size="24" />,
  mongodb:       <SiMongodb color="#47A248" size="24" />,
  sql:           <FaDatabase color="#0ea5e9" size="24" />,
  firebase:      <SiFirebase color="#FFCA28" size="24" />,

  // Mobile
  reactnative:   <SiReact color="#61DAFB" size="24" />,
  expo:          <SiExpo color="var(--text-primary)" size="24" />,
  flutter:       <SiFlutter color="#02569B" size="24" />,
  llmapp:        <FaMobileAlt color="#48BB78" size="24" />,

  // Hosting & DevOps
  render:        <SiRender color="#46E3B7" size="24" />,
  upstash:       <SiUpstash color="#00E9A3" size="24" />,
  neon:          <FaDatabase color="#12fff7" size="24" />,

  // DevOps & Tools
  docker:        <SiDocker color="#2496ED" size="24" />,
  git:           <SiGit color="#F05032" size="24" />,
  github:        <SiGithub color="var(--text-primary)" size="24" />,
  postman:       <SiPostman color="#FF6C37" size="24" />,
  linux:         <SiLinux color="#FCC624" size="24" />,
  cicd:          <SiGithubactions color="#2088FF" size="24" />,
  vscode:        <VscVscode color="#007ACC" size="24" />,
  playwright:    <FaVial color="#2EAD33" size="24" />,
  vercel:        <SiVercel color="var(--text-primary)" size="24" />,
  aws:           <FaAws color="#FF9900" size="24" />,
  terraform:     <SiTerraform color="#7B42BC" size="24" />,
  pytest:        <SiPytest color="#0A9EDC" size="24" />,
  cypress:       <SiCypress color="#69D3A7" size="24" />,
  k6:            <SiK6 color="#7D64FF" size="24" />,
  githubactions: <SiGithubactions color="#2088FF" size="24" />,
  kubernetes:    <SiKubernetes color="#326CE5" size="24" />,
  jest:          <SiJest color="#C21325" size="24" />,
  webpack:       <SiWebpack color="#8DD6F9" size="24" />,
  npm:           <SiNpm color="#CB3837" size="24" />,

  // AI & ML
  tensorflow:    <SiTensorflow color="#FF6F00" size="24" />,
  pytorch:       <SiPytorch color="#EE4C2C" size="24" />,
  deeplearning:  <FaBrain color="#FF6F00" size="24" />,
  rag:           <FaDatabase color="#5A67D8" size="24" />,
  vector:        <FaDatabase color="#ED8936" size="24" />,
  llm:           <FaRobot color="#4299E1" size="24" />,
  embeddings:    <FaCodeBranch color="#9F7AEA" size="24" />,
  vision:        <FaEye color="#F56565" size="24" />,
  workflows:     <FaCogs color="#A0AEC0" size="24" />,
  genai:         <FaMagic color="#ED64A6" size="24" />,
  optimization:  <FaChartLine color="#38B2AC" size="24" />,
  nlp:           <FaLanguage color="#4FD1C5" size="24" />,
  guardrails:    <FaShieldAlt color="#68D391" size="24" />,
  scikitlearn:   <SiScikitlearn color="#F7931E" size="24" />,

  // Misc
  angular:       <SiAngular color="#DD0031" size="24" />,
  antigravity:   <SiSpacex color="#005288" size="24" />,
  microfrontend: <FaMicrochip color="#805AD5" size="24" />,
};
