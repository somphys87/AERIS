
import React, { createContext, useContext, useState, useEffect } from 'react';
import { CMSData, Language } from '../types';
import { INITIAL_CMS_DATA } from '../constants';
// Import translations directly to avoid using 'require' in a non-node environment
import { translations } from '../translations';

interface CMSContextType {
  data: CMSData;
  language: Language;
  setLanguage: (lang: Language) => void;
  updateData: (newData: CMSData) => void;
  t: (key: string) => string;
}

const CMSContext = createContext<CMSContextType | undefined>(undefined);

export const CMSProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [data, setData] = useState<CMSData>(() => {
    const saved = localStorage.getItem('aeris_cms_data');
    return saved ? JSON.parse(saved) : INITIAL_CMS_DATA;
  });

  const [language, setLanguageState] = useState<Language>(() => {
    return (localStorage.getItem('aeris_lang') as Language) || 'en';
  });

  useEffect(() => {
    localStorage.setItem('aeris_cms_data', JSON.stringify(data));
  }, [data]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('aeris_lang', lang);
  };

  const updateData = (newData: CMSData) => setData(newData);

  // Updated t function to use the imported translations object
  const t = (path: string) => {
    const keys = path.split('.');
    let current: any = (translations as any)[language];
    for (const key of keys) {
      if (!current || current[key] === undefined) return path;
      current = current[key];
    }
    return current;
  };

  return (
    <CMSContext.Provider value={{ data, language, setLanguage, updateData, t }}>
      {children}
    </CMSContext.Provider>
  );
};

export const useCMS = () => {
  const context = useContext(CMSContext);
  if (!context) throw new Error('useCMS must be used within CMSProvider');
  return context;
};
