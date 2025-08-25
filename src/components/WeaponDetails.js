import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

const WeaponDetail= () =>{
  const { weaponName } = useParams();
  const [weapon, setWeapon] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchWeaponDetails = async () => {
      setIsLoading(true);
      try {
        const response = await fetch(`https://genshin.jmp.blue/weapons/${weaponName}`);
        const data = await response.json();
        setWeapon(data);
      } catch (error) {
        console.error("Failed to fetch weapon details:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchWeaponDetails();
  }, [weaponName]);

  if (isLoading) {
    return (
      <div className="container text-center mt-5"><div className="spinner-border" role="status"><span className="visually-hidden">Loading details...</span></div></div>
    );
  }
  if (!weapon) {
    return <p className="container mt-5">Weapon details could not be loaded.</p>;
  }

  const renderRarity = (rarity) => {
    let stars = '';
    for (let i = 0; i < rarity; i++) {
      stars += '⭐';
    }
    return stars;
  }

  return (
    <div className="container my-4">

      <Link to="/weapons" className="btn btn-secondary mb-4">← Back to All Weapons</Link>
      
      <div className="card bg-light p-4" 
        style={{  borderRadius: 20, border: 'solid 2px', }}
      >
        <div className="row g-4 align-items-center">
          <div className="col-md-4 text-center"> 
            <img 
              src={`https://genshin.jmp.blue/weapons/${weapon.id}/icon`} 
              className="img-fluid rounded-start bg-dark p-2" 
              alt={weapon.name} 
              style={{ maxWidth: '256px', }} 
            />
          </div>
          <div className="col-md-8">
            <h1 className="display-5">{weapon.name}</h1>
            <p className="h3" title={`Rarity: ${weapon.rarity}`}>{renderRarity(weapon.rarity)}</p>
            <hr />
            <p><strong>Type:</strong> {weapon.type}</p>
            <p><strong>Base Attack:</strong> {weapon.baseAttack}</p>
            <p><strong>Sub-Stat:</strong> {weapon.subStat}</p>
            <p><strong>Location:</strong> {weapon.location}</p>
            <hr/>
            <h5>{weapon.passiveName}</h5>
            <p className="fst-italic">"{weapon.passiveDesc}"</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeaponDetail;