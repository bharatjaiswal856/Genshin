import React from 'react';
import BossCard from './BossCard';

const Bosses = () => {

  const weeklyBossNames = [
    "all-devouring-narwhal",
    "azhdaha",
    "childe",
    "everlasting-lord-of-arcane-wisdom",
    "guardian-of-apep-s-oasis",
    "la-signora",
    "lupus-boreas",
    "magatsu-mitake-narukami-no-mikoto",
    "stormterror",
    "the-knave" // Arlecchino
  ];

  return (
    <div className="container mt-4">
      <h2 className="mb-4 text-center">Weekly Bosses</h2>

      <div className="row justify-content-center gy-4">
        {weeklyBossNames.map((bossName) => (
          <div className="col-lg-3 col-md-4 col-sm-6" key={bossName}>

            <BossCard bossName={bossName} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Bosses;