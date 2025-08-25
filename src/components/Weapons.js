import React, { useState, useEffect, useCallback } from 'react';
import WeaponCard from './WeaponCard'; 

const Weapons = () => {
  const [allWeapons, setAllWeapons] = useState([]);
  const [displayedWeapons, setDisplayedWeapons] = useState([]);
  const [displayCount, setDisplayCount] = useState(15); 
  const [isLoading, setIsLoading] = useState(false);

 
  useEffect(() => {
    const fetchAllWeaponNames = async () => {
      try {
        const response = await fetch("https://genshin.jmp.blue/weapons");
        const data = await response.json();
        setAllWeapons(data);
        setDisplayedWeapons(data.slice(0, displayCount));
      } catch (error) {
        console.error("Failed to fetch weapon list:", error);
      }
    };

    fetchAllWeaponNames();
  }, [displayCount]); 
  const loadMoreWeapons = useCallback(() => {
    if (isLoading) return;
    
    setIsLoading(true);
    setTimeout(() => { 
      const newCount = displayCount + 10; 
      setDisplayedWeapons(allWeapons.slice(0, newCount));
      setDisplayCount(newCount);
      setIsLoading(false);
    }, 500);
  }, [displayCount, allWeapons, isLoading]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.innerHeight + document.documentElement.scrollTop >= document.documentElement.offsetHeight - 500) {
        if(displayCount < allWeapons.length){
           loadMoreWeapons();
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [loadMoreWeapons, allWeapons.length, displayCount]);

  return (
    <div className="container mt-4">
      <div className="row justify-content-center gy-4">
        {displayedWeapons.map((weaponName) => (
          <div className="col-lg-3 col-md-4 col-sm-6" key={weaponName}>
            <WeaponCard weaponName={weaponName} />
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

      {displayCount >= allWeapons.length && allWeapons.length > 0 &&(
         <p className="text-center text-muted p-4">You've reached the end!</p>
      )}
    </div>
  );
};

export default Weapons;