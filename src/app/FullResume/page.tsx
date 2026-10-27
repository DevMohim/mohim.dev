import type { Metadata } from 'next';
import FullResume from '@/components/FullResume';

export const metadata: Metadata = {
  title: 'Resume — Muhammad Mohiuddin Biswas | Full-Stack Developer',
  description:
    'Professional resume of Muhammad Mohiuddin Biswas, a full-stack software engineer specializing in Next.js, React 19, TypeScript, Node.js, and modern UI/UX architecture.',
};

export default function FullResumePage() {
  return <FullResume />;
}
