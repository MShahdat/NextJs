import Link from 'next/link';
import React from 'react';

export default function AboutLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className=''>
      <ul className='flex gap-6 pb-7'>
        <li><Link href={'/about/mission'}>Mission</Link></li>
        <li><Link href={'/about/vision'}>Vision</Link></li>
      </ul>
      {children}
    </div>
  );
};

