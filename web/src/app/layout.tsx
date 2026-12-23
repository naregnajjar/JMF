import { config } from '@fortawesome/fontawesome-svg-core';
import localFont from 'next/font/local';

import '@fortawesome/fontawesome-svg-core/styles.css';
import 'bootstrap/dist/css/bootstrap.min.css';

import './globals.css';
import './rich-text.css';

import { Footer } from '@/components/Footer/Footer';
import { Header } from '@/components/Header/Header';

import type { ReactNode } from 'react';

config.autoAddCss = false;

const caveat = localFont({
  src: '../../public/fonts/Caveat/Caveat-VariableFont_wght.ttf',
  variable: '--font-caveat',
  weight: '400 700',
  display: 'swap',
  preload: false,
});

const nunito = localFont({
  src: [
    {
      path: '../../public/fonts/Nunito/Nunito-VariableFont_wght.ttf',
      weight: '200 1000',
      style: 'normal',
    },
    {
      path: '../../public/fonts/Nunito/Nunito-Italic-VariableFont_wght.ttf',
      weight: '200 1000',
      style: 'italic',
    },
  ],
  variable: '--font-nunito',
  display: 'swap',
});

const nunitoSans = localFont({
  src: [
    {
      path: '../../public/fonts/Nunito_Sans/NunitoSans-VariableFont_YTLC,opsz,wdth,wght.ttf',
      weight: '200 1000',
      style: 'normal',
    },
    {
      path: '../../public/fonts/Nunito_Sans/NunitoSans-Italic-VariableFont_YTLC,opsz,wdth,wght.ttf',
      weight: '200 1000',
      style: 'italic',
    },
  ],
  variable: '--font-nunito-sans',
  display: 'swap',
});

interface LayoutProps {
  /**
   * Page content rendered inside the root layout.
   * */
  children: ReactNode;
}

const Layout = async ({ children }: LayoutProps) => {
  return (
    <html lang={'en'} className={`${caveat.variable} ${nunito.variable} ${nunitoSans.variable}`}>
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
};

export default Layout;
