import React from 'react';

interface AuthCardProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

export default function AuthCard({
  title,
  subtitle,
  children,
  footer,
}: AuthCardProps) {
  return (
    <div className='container'>
      <div className='card'>
        <div className='auth-card-content'>
          <div className='auth-header'>
            <h1 className='heading-primary'>{title}</h1>
            <p className='heading-secondary'>{subtitle}</p>
          </div>
          <div className='divider' />
          {children}
          {footer && (
            <>
              <div className='divider' />
              {footer}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
