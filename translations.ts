
import { Language } from './types';

export const translations: Record<Language, any> = {
  en: {
    nav: {
      innovation: 'Innovation',
      technology: 'Technology',
      useCases: 'Use Cases',
      demo: 'Demo',
      team: 'Team',
      contact: 'Contact',
      pilot: 'Request Pilot',
    },
    hero: {
      badge1: 'Battery-free',
      badge2: 'Mesh redundancy',
      badge3: 'API to avionics',
      ctaPrimary: 'Request a pilot',
      ctaSecondary: 'Watch the 5-min demo',
      fullForm: 'Autonomous Energy-harvesting Resilient Integrity Sensor Grid',
    },
    home: {
      problemTitle: 'The Wiring Burden',
      problemText: 'Wiring adds 5–10% total mass and creates single points of failure. Large structures need dense sensing without cabling penalties; EVA suits need a redundant lifeline.',
      solutionTitle: 'Wireless SHM Solution',
      solutionText: 'Adhesive patches with thermoelectrics + supercapacitor. Short burst telemetry over a self-healing mesh; gateway exports to avionics.',
      metricsTitle: 'Mission Metrics',
      metric1: 'Uptime during induced faults',
      metric2: 'Batteries required',
      metric3: 'Harness mass addressed',
    },
    footer: {
      tagline: 'Lighter, safer, smarter space assets.',
      quickLinks: 'Quick Links',
      contact: 'Get in Touch',
      legal: 'Legal',
      privacy: 'Privacy Policy',
      terms: 'Terms of Service',
      accessibility: 'Accessibility Statement',
    },
    common: {
      readMore: 'Read More',
      back: 'Back',
      submit: 'Submit',
      loading: 'Loading...',
    }
  },
  ko: {
    nav: {
      innovation: '혁신',
      technology: '기술',
      useCases: '활용 사례',
      demo: '데모',
      team: '팀',
      contact: '문의하기',
      pilot: '파일럿 요청',
    },
    hero: {
      badge1: '무배터리',
      badge2: '메시 중복성',
      badge3: '항공 전자 API',
      ctaPrimary: '파일럿 요청하기',
      ctaSecondary: '5분 데모 보기',
      fullForm: '자율 에너지 하베스팅 탄력적 통합 센서 그리드',
    },
    home: {
      problemTitle: '배선 문제',
      problemText: '배선은 총 질량의 5-10%를 차지하며 단일 고장 지점을 만듭니다. 대형 구조물은 케이블링 없이 고밀도 감지가 필요하며, EVA 우주복은 중복 생명선이 필요합니다.',
      solutionTitle: '무선 SHM 솔루션',
      solutionText: '열전 소자 + 슈퍼커패시터가 포함된 접착 패치. 자가 치유 메시를 통한 단기 버스트 원격 측정; 게이트웨이는 데이터를 항공 전자 시스템으로 전송합니다.',
      metricsTitle: '미션 지표',
      metric1: '유도 결함 시 가동 시간',
      metric2: '필요한 배터리 수',
      metric3: '해결된 하네스 질량',
    },
    footer: {
      tagline: '더 가볍고, 안전하며, 스마트한 우주 자산.',
      quickLinks: '빠른 링크',
      contact: '문의하기',
      legal: '법적 고지',
      privacy: '개인정보 처리방침',
      terms: '이용 약관',
      accessibility: '웹 접근성 선언',
    },
    common: {
      readMore: '더 보기',
      back: '뒤로',
      submit: '제출',
      loading: '로딩 중...',
    }
  }
};
