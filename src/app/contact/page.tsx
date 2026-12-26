import type { Metadata } from 'next';
import { ContactPage } from '@/views/ContactPage';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Reach Tsemex Business Group head office in Lideta, Addis Ababa, Ethiopia.',
};

export default function Page() {
  return <ContactPage />;
}
