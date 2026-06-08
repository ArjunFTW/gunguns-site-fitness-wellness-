import React from 'react';
import Hero from './components/Hero';
import ProgressTimeline from './components/ProgressTimeline';
import Philosophy from './components/Philosophy';
import Showcase from './components/Showcase';
import Story from './components/Story';
import Testimonials from './components/Testimonials';
import Cta from './components/Cta';
import PizzaProgress from './components/PizzaProgress';

function App() {
  return (
    <>
      <main>
        <Hero />
        <ProgressTimeline />
        <Philosophy />
        <Showcase />
        <Story />
        <Testimonials />
        <Cta />
      </main>
      <PizzaProgress />
    </>
  );
}

export default App;
