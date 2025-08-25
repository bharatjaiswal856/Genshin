import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const WeaponCard = ({ weaponName }) => {
  const [weaponData, setWeaponData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {

    const fetchWeaponData = async () => {
      try {
        const response = await fetch(`https://genshin.jmp.blue/weapons/${weaponName}`);
        const data = await response.json();
        setWeaponData(data);
      } catch (error) {
        console.error("Failed to fetch weapon data:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchWeaponData();
  }, [weaponName]);

  const renderRarity = (rarity) => {
    let stars = '';
    for(let i = 0; i < rarity; i++) {
        stars += '⭐';
    }
    return stars;
  }

  if (isLoading) {
    return (
      <div className="card h-100" style={{ minHeight: '380px', }}>
        <div className="d-flex justify-content-center align-items-center h-100">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </div>
    );
  }

  if (!weaponData) {
    return null;
  }

  return (

    <Link to={`/weapons/${weaponName.toLowerCase()}`} className="text-decoration-none text-dark h-100"> 
      <div className="card h-100 shadow-sm" 
       style={{  borderRadius: 20, border: 'solid 2px', }}
      >

        <div className="text-center bg-light p-3"
        style={{  borderRadius: 20,}}
        >
          <img
            src={`https://genshin.jmp.blue/weapons/${weaponName.toLowerCase()}/icon`}
            style={{ width: '128px', height: '128px' }} 
            alt={weaponData.name}
          />
        </div>
        <div className="card-body d-flex flex-column">
          <h5 className="card-title">{weaponData.name}</h5>
          <p className="card-text">{renderRarity(weaponData.rarity)}</p>

          <div className="mt-auto">
            <p className="card-text mb-0">
              <strong>Type:</strong> {weaponData.type}
              <br />
              <strong>Base Attack:</strong> {weaponData.baseAttack}
              <br/>
              <strong>SubStat:</strong> {weaponData.subStat}
              <br/>
              <strong>Location:</strong> {weaponData.location}
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default WeaponCard;