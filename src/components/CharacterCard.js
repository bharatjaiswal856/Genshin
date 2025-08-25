import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const CharacterCard = ({ characterName }) => {
  const [characterData, setCharacterData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchCharacterData = async () => {
      try {
        const response = await fetch(`https://genshin.jmp.blue/characters/${characterName}`);
        const data = await response.json();
        setCharacterData(data);
      } catch (error) {
        console.error("Failed to fetch character data:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchCharacterData();
  }, [characterName]);

  if (isLoading) {
    return (
      <div className="card h-100" style={{ minHeight: '380px' , }}>
        <div className="d-flex justify-content-center align-items-center h-100">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </div>
    );
  }

  if (!characterData) {
    return null; 
  }
  
  return (
    <Link to={`/character/${characterName.toLowerCase()}`} className="text-decoration-none text-dark h-100">
      <div className="card h-100 shadow-sm"
        style={{  borderRadius: 20, border: 'solid 2px'}}
      > 
        <img 
          src={`https://genshin.jmp.blue/characters/${characterName.toLowerCase()}/card`} 
          className="card-img-top" 
          style={{  borderRadius: '20px 20px 0 0'}}
          alt={characterData.name} 
        />
        <div className="card-body d-flex flex-column">
          <h5 className="card-title">{characterData.name}</h5>
          <div className="mt-auto">
              <p className="card-text mb-0"> 
                <strong>Vision:</strong> {characterData.vision}
                <br />
                <strong>Weapon:</strong> {characterData.weapon}
              </p>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default CharacterCard;