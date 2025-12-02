import { ReactNode } from 'react';

interface SectionProps {
  children: ReactNode;
  className?: string;
}

const Section = ({ children, className = '' }: SectionProps) => {
  return (
    <section className={`container mx-auto px-4 py-8 ${className}`}>
      {children}
    </section>
  );
};

export default Section;
