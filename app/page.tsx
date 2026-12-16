import React from 'react';
import PageFrame from '@/components/layout/PageFrame';
import HomeContent from '@/components/home/HomeSections';

export default function HomePage() {
  return (
    <PageFrame home>
      <HomeContent />
    </PageFrame>
  );
}
