import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
const CharacterDetail = () => {
  const { characterName } = useParams();
  const [character, setCharacter] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    const fetchCharacterDetails = async () => {
      setIsLoading(true);
      try {
        const response = await fetch(`https://genshin.jmp.blue/characters/${characterName}`);
        const data = await response.json();
        setCharacter(data);
      } catch (error) {
        console.error("Failed to fetch character details:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchCharacterDetails();
  }, [characterName]);
  if (isLoading) {
    return (
      <div className="container text-center mt-5">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading details...</span>
        </div>
      </div>
    );
  }
  if (!character) {
    return <p className="container mt-5">Character details could not be loaded.</p>;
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

      <Link to="/" className="btn btn-secondary mb-4">← Back to All Characters</Link>

      <div className="card bg-light p-4" 
        style={{  borderRadius: 20, border: 'solid 2px', }}
      >
        {/* Header Section */}
        <div className="row g-4 align-items-center" >
          <div className="col-md-4">
            <img src={`https://genshin.jmp.blue/characters/${character.id}/portrait`} className="img-fluid rounded-start" alt={character.name} />
          </div>
          <div className="col-md-8">
            <h1 className="display-4">{character.name}</h1>
            <p className="lead">{character.title}</p>
            <p className="h3" title={`Rarity: ${character.rarity}`}>{renderRarity(character.rarity)}</p>
            <hr />
            <p><strong>Vision:</strong> {character.vision}</p>
            <p><strong>Weapon:</strong> {character.weapon}</p>
            <p><strong>Nation:</strong> {character.nation}</p>
            <p><strong>Affiliation:</strong> {character.affiliation}</p>
            <p className="fst-italic">"{character.description}"</p>
          </div>
        </div>

        {/* Talents Section */}
        <div className="mt-5">
          <h2>Skill Talents</h2>
          {character.skillTalents.map(talent => (
            <div className="card my-3" key={talent.name}>
              <div className="card-header">
                <strong>{talent.name}</strong> <span className="badge bg-primary ms-2">{talent.unlock}</span>
              </div>
              <div className="card-body">
                <p style={{ whiteSpace: 'pre-wrap' }}>{talent.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Constellations Section */}
        <div className="mt-5">
          <h2>Constellations</h2>
          {character.constellations.map(constellation => (
            <div className="card my-3" key={constellation.name}>
              <div className="card-header">
                <strong>{constellation.name}</strong> <span className="badge bg-success ms-2">{constellation.unlock}</span>
              </div>
              <div className="card-body">
                <p>{constellation.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CharacterDetail;