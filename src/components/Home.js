import React, { useState, useEffect, useCallback } from 'react';
import CharacterCard from './CharacterCard';

const Home = () => {
  const [allCharacters, setAllCharacters] = useState([]);
  const [displayedCharacters, setDisplayedCharacters] = useState([]);
  const [displayCount, setDisplayCount] = useState(12);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchAllCharacterNames = async () => {
      try {
        const response = await fetch("https://genshin.jmp.blue/characters");
        const data = await response.json();
        setAllCharacters(data);
        setDisplayedCharacters(data.slice(0, displayCount));
      } catch (error) {
        console.error("Failed to fetch character list:", error);
      }
    };
    fetchAllCharacterNames();
  }, [displayCount]);

  const loadMoreCharacters = useCallback(() => {
    if (isLoading) return;
    setIsLoading(true);
    setTimeout(() => {
      const newCount = displayCount + 8;
      setDisplayedCharacters(allCharacters.slice(0, newCount));
      setDisplayCount(newCount);
      setIsLoading(false);
    }, 500);
  }, [displayCount, allCharacters, isLoading]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.innerHeight + document.documentElement.scrollTop >= document.documentElement.offsetHeight - 500) {
        if(displayCount < allCharacters.length){
           loadMoreCharacters();
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [loadMoreCharacters, allCharacters.length, displayCount]);

  return (
    <div className="container mt-4">
      <div className="row justify-content-center gy-4">
        {displayedCharacters.map((charName) => (
          <div className="col-lg-3 col-md-4 col-sm-6" key={charName}>
            <CharacterCard characterName={charName} />
          </div>
        ))}
      </div>

      {isLoading && (
        <div className="text-center p-4">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      )}
      
      {displayCount >= allCharacters.length && allCharacters.length > 0 &&(
        <p className="text-center text-muted p-4">You've reached the end!</p>
      )}
    </div>
  );
};

export default Home;