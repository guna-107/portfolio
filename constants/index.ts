import React from "react";
import { CgWorkAlt } from "react-icons/cg";
import { FaReact } from "react-icons/fa";
import { LuGraduationCap } from "react-icons/lu";
import { SiNextdotjs } from "react-icons/si";

import carhubImg from "@/public/carhub.png";
import realtorImg from "@/public/realtor.png";
import ecommerceImg from "@/public/ecommerce.png";
import healthmateImg from "@/public/image.png";

// Navigation links
export const LINKS = [
  {
    name: "Home",
    hash: "#home",
  },
  {
    name: "About",
    hash: "#about",
  },
  {
    name: "Projects",
    hash: "#projects",
  },
  {
    name: "Skills",
    hash: "#skills",
  },
  {
    name: "Experience",
    hash: "#experience",
  },
  {
    name: "Contact",
    hash: "#contact",
  },
] as const;

// External links
export const EXTRA_LINKS = {
  linkedin: "https://www.linkedin.com/in/gunapal",
  github: "https://github.com/guna-107",
  resume: "/resume.pdf",
  source_code: "https://github.com/guna-107/portfolio",
  email: "gunapal2002@gmail.com",
} as const;

// Data for work experience
export const EXPERIENCES_DATA = [
  {
    title: "In-Process Quality Assurance Trainee/Executive",
    description:
      "Performed in-process checks and monitored compliance with SOPs and GMP. Conducted IPQA checks including line clearance, sampling, yield reconciliation, and process monitoring. Prepared and reviewed Batch Manufacturing Records (BMR) and controlled documents. Reported deviations and assisted during regulatory and internal audits, ensuring readiness and compliance.",
    icon: React.createElement(CgWorkAlt),
    date: "2024 - 2025"
  },
  {
    title: "AWS re/Start Program - Cloud Computing & DevOps",
    description:
      "Completed intensive AWS re/Start program gaining hands-on experience with core AWS services including EC2, S3, RDS, IAM, VPC, Lambda, CloudWatch, Route 53, CloudFormation, Load Balancing, and DynamoDb. Developed proficiency in cloud computing fundamentals and DevOps practices.",
    icon: React.createElement(CgWorkAlt),
    date: "2025"
  },
  {
    title: "Artificial Intelligence Programmer",
    description:
      "Completed comprehensive AI programming training covering Python, NumPy, Pandas, Scikit-learn, TensorFlow, PyTorch, Keras, Matplotlib, and Seaborn. Gained expertise in machine learning algorithms including linear/logistic regression, feature engineering, model tuning, regularization, and deep learning (ANN, CNN, RNN, LSTM, Transfer Learning).",
    icon: React.createElement(FaReact),
    date: "2025"
  },
  {
    title: "B.Tech, Pharmaceutical Technology",
    description:
      "Graduated from University College Of Engineering, Trichy with a CGPA of 7.25. Developed strong foundation in pharmaceutical sciences, quality assurance principles, and regulatory compliance. Published research on 'Syringic Acid Loaded Nanofiber Film Formed By Electrospinning Method And Its Evaluation'.",
    icon: React.createElement(LuGraduationCap),
    date: "2020 - 2024",
  },
] as const;

// Data for projects
export const PROJECTS_DATA = [
  {
    title: "AI HealthMate",
    description:
      "An intelligent healthcare assistant powered by AI and machine learning. Leverages AWS cloud infrastructure to deploy intelligent models for healthcare and life sciences applications. Features data analysis workflows and predictive modeling for healthcare optimization.",
    tags: ["Python", "TensorFlow", "AWS", "Machine Learning", "Healthcare AI", "Data Science"],
    imageUrl: healthmateImg,
    projectUrl: "https://github.com/guna-107/ai-healthmate",
  },
  {
    title: "Syringic Acid Nanofiber Research",
    description:
      "Published research on 'Syringic Acid Loaded Nanofiber Film Formed By Electrospinning Method And Its Evaluation'. Demonstrates expertise in pharmaceutical technology, nanomaterial characterization, and scientific research methodology.",
    tags: ["Pharmaceutical Technology", "Nanomaterials", "Electrospinning", "Research", "Materials Science"],
    imageUrl: healthmateImg,
    projectUrl: "http://doi.one/10.1729/Journal.38091",
  },
] as const;

// Data for skills
export const SKILLS_DATA = [
  "AWS Cloud Services",
  "EC2",
  "S3",
  "RDS", 
  "IAM",
  "VPC",
  "Lambda",
  "CloudWatch",
  "Route 53",
  "CloudFormation",
  "Load Balancing",
  "DynamoDB",
  "Windows Server",
  "Linux",
  "Python",
  "NumPy",
  "Pandas",
  "Scikit-learn",
  "TensorFlow",
  "PyTorch",
  "Keras",
  "Matplotlib",
  "Seaborn",
  "Machine Learning",
  "Deep Learning",
  "Linear Regression",
  "Logistic Regression",
  "Feature Engineering",
  "Model Tuning",
  "Regularization",
  "Artificial Neural Networks",
  "CNN",
  "RNN",
  "LSTM",
  "Transfer Learning",
  "Quality Assurance",
  "GMP Compliance",
  "Regulatory Compliance",
  "Data Analysis",
] as const;

// Owner name
export const OWNER_NAME = "Gunapal G";
