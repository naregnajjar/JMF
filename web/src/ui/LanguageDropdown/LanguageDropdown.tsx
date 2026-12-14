'use client';

import { useState } from 'react';
import Dropdown from 'react-bootstrap/Dropdown';

import type { FC } from 'react';

import styles from './LanguageDropdown.module.css';

const LANGUAGES = [
  { value: 'en', label: 'English' },
  { value: 'hy', label: 'Armenian' },
] as const;

type Language = (typeof LANGUAGES)[number]['value'];

const LanguageDropdown: FC = () => {
  const [language, setLanguage] = useState<Language>('en');

  const selectedLanguageLabel = language === 'en' ? 'English' : 'Armenian';

  const handleSelect = (eventKey: string | null) => {
    const selected = LANGUAGES.find((item) => item.value === eventKey);

    if (selected) {
      setLanguage(selected.value);
    }
  };

  return (
    <Dropdown className={styles.languageDropdown} onSelect={handleSelect}>
      <Dropdown.Toggle
        aria-label='Select language'
        className={styles.languageToggle}
        id='jmf-language-dropdown'
        variant='link'
      >
        {selectedLanguageLabel}
        <span aria-hidden='true' className={styles.languageChevron} />
      </Dropdown.Toggle>
      <Dropdown.Menu
        className={styles.languageMenu}
        popperConfig={{
          modifiers: [
            {
              name: 'offset',
              options: {
                offset: [0, 0],
              },
            },
          ],
        }}
      >
        {LANGUAGES.map(({ value, label }) => (
          <Dropdown.Item active={language === value} as='button' eventKey={value} key={value}>
            {label}
          </Dropdown.Item>
        ))}
      </Dropdown.Menu>
    </Dropdown>
  );
};

export default LanguageDropdown;
