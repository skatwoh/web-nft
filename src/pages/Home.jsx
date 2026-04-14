import React from 'react';
import Hero from '../components/Hero';
import LiveAuctions from '../components/LiveAuctions';
import TopSeller from '../components/TopSeller';
import TodaysPicks from '../components/TodaysPicks';

const Home = () => {
  return (
    <>
      <Hero />
      <LiveAuctions />
      <TopSeller />
      <TodaysPicks />
    </>
  );
};

export default Home;
