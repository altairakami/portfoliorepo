"use client";
import dynamic from 'next/dynamic';
const Arrow = dynamic(() => import('@/components/arrow'), {
  ssr: false, // This prevents SSR for the Three.js component
  loading: () => <div>Loading 3D Arrow...</div>
});

export default function Home() {
return(
  <Arrow/>

);
}