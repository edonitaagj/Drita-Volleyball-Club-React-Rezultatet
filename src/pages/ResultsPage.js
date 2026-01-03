import React from 'react';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import LeagueTable from '../components/LeagueTable';
import MatchCards from '../components/MatchCards';
import Footer from '../components/Footer';

const ResultsPage = () => {
  return (
    <div>
      <Header />
      <HeroSection />
      <LeagueTable />
      <MatchCards />
      <Footer />
    </div>
  );
};

export default ResultsPage;