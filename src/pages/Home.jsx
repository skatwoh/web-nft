import React from 'react';
import Hero from '../components/Hero';
import LiveAuctions from '../components/LiveAuctions';
import TopSeller from '../components/TopSeller';
import TodaysPicks from '../components/TodaysPicks';
import Collections from '../components/Collections';

const Home = () => {
  return (
    <>
      <Hero />
      <LiveAuctions />
      <TopSeller />
      <Collections />
      <TodaysPicks />
    </>
  );
};

export default Home;
