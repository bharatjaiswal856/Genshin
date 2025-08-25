import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const BossCard = ({ bossName }) => {
  const [bossData, setBossData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchBossData = async () => {
      try {
        const response = await fetch(`https://genshin.jmp.blue/boss/weekly-boss${bossName}`);
        const data = await response.json();
        setBossData(data);
      } catch (error) {
        console.error("Failed to fetch boss data:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchBossData();
  }, [bossName]);


  if (isLoading) {
    return (
      <div className="card h-100" style={{ minHeight: '380px' }}>
        <div className="d-flex justify-content-center align-items-center h-100">
          <div className="spinner-border" role="status"><span className="visually-hidden">Loading...</span></div>
        </div>
      </div>
    );
  }

  if (!bossData) {
    return null;
  }
  
  const placeholderImage = 'https://via.placeholder.com/128x128.png?text=No+Image';

  return (

    <Link to={`/bosses/${bossName.toLowerCase()}`} className="text-decoration-none text-dark h-100"> 
      <div className="card h-100 shadow-sm"
        style={{  borderRadius: 20, border: 'solid 2px', }}
      >
        <div className="text-center bg-light p-3 my-2" 
          style={{  borderRadius: 20,  }}
        >
          <img
            src={`https://genshin.jmp.blue/boss/weekly-boss/${bossName.toLowerCase()}/portrait`}
            style={{ width: '128px', height: '128px', objectFit: 'contain' }} 
            alt={bossData.name}
  
            onError={(e) => {
                e.target.onerror = null; 
                e.target.src = placeholderImage;
            }}
          />
        </div>
        <div className="card-body d-flex flex-column">
          
          <div className="mt-auto">
            <p className="card-text mb-0">
              <strong>Name:</strong> {`${bossName.toUpperCase()}`}
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default BossCard;