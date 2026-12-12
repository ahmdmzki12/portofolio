import { DM_Serif_Display, DM_Sans } from 'next/font/google'

export const serif = DM_Serif_Display({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  variable: '--font-serif-var',
  display: 'swap',
})

export const sans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-sans-var',
  display: 'swap',
})
