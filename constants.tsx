import React from 'react';
import { CMSData } from './types';

// Fix: Completed the INITIAL_CMS_DATA object to satisfy the CMSData type requirements, 
// ensuring all TeamMember objects have image and linkedin properties, and adding the required settings and pages objects.
export const INITIAL_CMS_DATA: CMSData = {
  team: [
    {
      id: 't1',
      name: 'SEOYEON LEE',
      role: { en: 'The Visionary', ko: '비저너리' },
      bio: { en: 'Visionary leader driving the future of autonomous space systems and orbital structural integrity.', ko: '자율 우주 시스템과 궤도 구조 건전성의 미래를 이끄는 선구적인 리더입니다.' },
      image: 'https://upper-aquamarine-ocnzuicy4c-6oueizhzk8.edgeone.app/SEOYEON%20LEE.jpeg',
      linkedin: '#'
    },
    {
      id: 't2',
      name: 'DONG-EON KIM',
      role: { en: 'The Engineer', ko: '엔지니어' },
      bio: { en: 'Pioneer in energy-harvesting mesh protocols and radiation-hardened firmware architectures.', ko: '에너지 하베스팅 메시 프로토콜과 방사선 내성 펌웨어 아키텍처의 개척자입니다.' },
      image: 'https://parallel-magenta-s0dlrqofkx-71xkiyut0y.edgeone.app/DONG-EON%20KIM.jpg',
      linkedin: '#'
    },
    {
      id: 't3',
      name: 'SEAN GO',
      role: { en: 'The Strategist', ko: '전략가' },
      bio: { en: 'Strategic leader focused on orbital logistics, regulatory compliance, and mission-critical deployment strategies.', ko: '궤도 물류, 규제 준수 및 미션 크리티컬 배포 전략에 중점을 둔 전략 리더입니다.' },
      image: 'https://i.ibb.co/wZksx89T/SEAN-GO.png',
      linkedin: '#'
    }
  ],
  settings: {
    logo: 'AERIS-Grid',
    primaryColor: '#06b6d4',
    accentColor: '#10b981',
    footerText: {
      en: 'Lighter, safer, smarter space assets.',
      ko: '더 가볍고, 안전하며, 스마트한 우주 자산.'
    },
    socialLinks: {
      linkedin: '#',
      twitter: '#',
      github: '#',
      youtube: '#'
    }
  },
  pages: {
    home: {
      heroTitle: {
        en: 'Wireless Structural Intelligence for the Final Frontier.',
        ko: '최후의 개척지를 위한 무선 구조 지능.'
      },
      heroSub: {
        en: 'AERIS-Grid delivers battery-free, self-healing mesh sensor networks designed for satellites, space stations, and extravehicular suits.',
        ko: 'AERIS-Grid는 인공위성, 우주 정거장 및 선외 활동용 우주복을 위해 설계된 무배터리 자가 치유 메시 센서 네트워크를 제공합니다.'
      }
    },
    innovation: {
      heroTitle: {
        en: 'Self-Powered Wireless Structural Health Monitoring',
        ko: '자가 전력 무선 구조 건전성 모니터링'
      },
      heroSub: {
        en: 'Replacing heavy wiring with intelligent, self-powered sensor networks.',
        ko: '지능형 자가 전력 센서 네트워크로 무거운 배선을 대체합니다.'
      },
      problemImage: 'https://i.ibb.co/r28PXBgG/Chat-GPT-Image-Dec-30-2025-12-18-01-PM-Copy.png',
      solutionImage: 'https://i.ibb.co/hRg24fG0/Chat-GPT-Image-Dec-30-2025-12-18-01-PM.jpg',
      posterImage: 'https://i.ibb.co/TMpPBmPg/25-7.png'
    },
    technology: {
      heroTitle: {
        en: 'Core Architecture',
        ko: '핵심 아키텍처'
      },
      heroSub: {
        en: 'The physics behind AERIS-Grid: Converting raw orbital thermodynamics into persistent structural intelligence.',
        ko: 'AERIS-Grid의 물리학: 원시 궤도 열역학을 지속적인 구조 지능으로 변환합니다.'
      },
      heroImage: 'https://i.ibb.co/hRCF5Rxq/Artichtecture.png'
    }
  }
};