import React from 'react';

interface FormSectionProps {
  title: string;
  children: React.ReactNode;
  className?: string;
}

export default function FormSection({
  title,
  children,
  className,
}: FormSectionProps) {
  return (
    <section className={`profile-section ${className ?? ''}`}>
      <h2 className='profile-section-title'>{title}</h2>
      {children}
    </section>
  );
}
