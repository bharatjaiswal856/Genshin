import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

const BossDetail = () => {
  const { bossName } = useParams();
  const [boss, setBoss] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchBossDetails = async () => {
      setIsLoading(true);
      try {
        const response = await fetch(`https://genshin.jmp.blue/boss/weekly-boss/${bossName}`);
        const data = await response.json();
        setBoss(data);
      } catch (error) {
        console.error("Failed to fetch boss details:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchBossDetails();
  }, [bossName]);

  if (isLoading) return <div className="container text-center mt-5"><div className="spinner-border" /></div>;
  if (!boss) return <p className="container mt-5">Boss details could not be loaded.</p>;

  return (
    <div className="container my-4">
      <Link to="/bosses" className="btn btn-secondary mb-4"
      >← Back to All Bosses</Link>

      <div className="row g-4 align-items-center mt-2"
        style={{  borderRadius: 20, border: 'solid 2px', }}
      >

      <div className="text-center bg-light p-3">
        <img
          src={`https://genshin.jmp.blue/boss/weekly-boss/${bossName.toLowerCase()}/portrait`}
          style={{ width: '128px', height: '128px', objectFit: 'contain' }}
          alt={bossName}
        />
      </div>


      <div className="card bg-light p-4"
      style={{  borderRadius: 20, }}
      >
        <h1 className="display-5">{boss.name}</h1>
        <hr />
        <p>{boss.description}</p>

        {boss.drops && (
          <div className="mt-4">
            <h4>Drops</h4>
            <ul className="list-group">
              {boss.drops.map(drop => (
                <li key={drop.name} className="list-group-item">
                  {drop.name} (Rarity: {drop.rarity})
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
    </div>
  );
};

export default BossDetail;