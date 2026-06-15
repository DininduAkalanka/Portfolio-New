import { 
  SiTypescript, SiExpo, SiAngular, SiFastapi, SiJsonwebtokens, SiPytorch, 
  SiTensorflow, SiDocker, SiPostman, SiGithubactions, SiSpacex
} from 'react-icons/si';
import { 
  FaJava, FaNetworkWired, FaGitAlt, FaGithub, FaLinux, FaDatabase, 
  FaRobot, FaMobileAlt, FaCodeBranch, FaEye, FaCogs, FaMagic, FaChartLine 
} from 'react-icons/fa';
import { VscVscode } from 'react-icons/vsc';

export const fallbackIcons = {
  typescript: <SiTypescript color="#3178C6" size="24" />,
  java: <FaJava color="#007396" size="24" />,
  expo: <SiExpo color="var(--text-primary)" size="24" />,
  angular: <SiAngular color="#DD0031" size="24" />,
  fastapi: <SiFastapi color="#009688" size="24" />,
  api: <FaNetworkWired color="#6BA539" size="24" />,
  jwt: <SiJsonwebtokens color="#000000" size="24" />,
  pytorch: <SiPytorch color="#EE4C2C" size="24" />,
  deeplearning: <SiTensorflow color="#FF6F00" size="24" />,
  tensorflow: <SiTensorflow color="#FF6F00" size="24" />,
  docker: <SiDocker color="#2496ED" size="24" />,
  git: <FaGitAlt color="#F05032" size="24" />,
  github: <FaGithub color="var(--text-primary)" size="24" />,
  postman: <SiPostman color="#FF6C37" size="24" />,
  linux: <FaLinux color="#FCC624" size="24" />,
  cicd: <SiGithubactions color="#2088FF" size="24" />,
  vscode: <VscVscode color="#007ACC" size="24" />,
  rag: <FaDatabase color="#5A67D8" size="24" />,
  vector: <FaDatabase color="#ED8936" size="24" />,
  llm: <FaRobot color="#4299E1" size="24" />,
  llmapp: <FaMobileAlt color="#48BB78" size="24" />,
  embeddings: <FaCodeBranch color="#9F7AEA" size="24" />,
  vision: <FaEye color="#F56565" size="24" />,
  workflows: <FaCogs color="#A0AEC0" size="24" />,
  genai: <FaMagic color="#ED64A6" size="24" />,
  optimization: <FaChartLine color="#38B2AC" size="24" />,
  antigravity: <SiSpacex color="#005288" size="24" />
};
