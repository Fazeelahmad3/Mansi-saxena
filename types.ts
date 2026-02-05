
import React from 'react';

export interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export interface ProjectCardProps {
  id: number;
  title: string;
  category: string;
  image: string;
  description: string;
}

export interface SkillItem {
  name: string;
  level: number;
  icon?: string;
}