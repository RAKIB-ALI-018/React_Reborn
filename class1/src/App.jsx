import React from 'react';
import Card from './Components/Card';


const App = () => {
const avatar = (seed, bg) =>
  `https://api.dicebear.com/9.x/adventurer/svg?seed=${encodeURIComponent(seed)}&backgroundColor=${bg}`;

const heroes = [
  { id: 1, name: "Iron Man", realName: "Tony Stark", strength: "Genius billionaire inventor with powerful armored suits, flight systems, and AI.", image: avatar("Iron Man", "ffb703") },
  { id: 2, name: "Captain America", realName: "Steve Rogers", strength: "Superhuman strength, speed, stamina, and a vibranium shield.", image: avatar("Captain America", "8ecae6") },
  { id: 3, name: "Thor", realName: "Thor Odinson", strength: "Asgardian god with lightning control and immense durability.", image: avatar("Thor", "bde0fe") },
  { id: 4, name: "Hulk", realName: "Bruce Banner", strength: "Incredible strength that grows with anger, plus regeneration.", image: avatar("Hulk", "b7e4c7") },
  { id: 5, name: "Black Widow", realName: "Natasha Romanoff", strength: "Elite spy and martial artist, expert in espionage and weapons.", image: avatar("Black Widow", "f4a6a6") },
  { id: 6, name: "Hawkeye", realName: "Clint Barton", strength: "Master archer with perfect accuracy and specialized arrows.", image: avatar("Hawkeye", "d0bfff") },
  { id: 7, name: "Spider-Man", realName: "Peter Parker", strength: "Superhuman agility, spider-sense, wall-crawling, and webs.", image: avatar("Spider-Man", "ffadad") },
  { id: 8, name: "Doctor Strange", realName: "Stephen Strange", strength: "Sorcerer Supreme who bends dimensions and time.", image: avatar("Doctor Strange", "cdb4db") },
  { id: 9, name: "Black Panther", realName: "T'Challa", strength: "Enhanced abilities, sharp intellect, and vibranium tech.", image: avatar("Black Panther", "adb5bd") },
  { id: 10, name: "Scarlet Witch", realName: "Wanda Maximoff", strength: "Reality-warping chaos magic with mind and energy control.", image: avatar("Scarlet Witch", "ff8fab") },
  { id: 11, name: "Vision", realName: "Vision", strength: "Superhuman intelligence, density control, flight, and energy beams.", image: avatar("Vision", "ffd6a5") },
  { id: 12, name: "Ant-Man", realName: "Scott Lang", strength: "Shrinks to microscopic size or grows to giant scale.", image: avatar("Ant-Man", "caffbf") },
  { id: 13, name: "Wasp", realName: "Hope van Dyne", strength: "Shrinks, flies, and fires bio-electric blasts.", image: avatar("Wasp", "fdffb6") },
  { id: 14, name: "Falcon", realName: "Sam Wilson", strength: "Mechanical wings for flight and aerial combat.", image: avatar("Falcon", "9bf6ff") },
  { id: 15, name: "Winter Soldier", realName: "Bucky Barnes", strength: "Enhanced strength, combat expertise, and a cybernetic arm.", image: avatar("Winter Soldier", "ced4da") },
  { id: 16, name: "War Machine", realName: "James Rhodes", strength: "Heavily armed armor with advanced weapons and flight.", image: avatar("War Machine", "a0c4ff") },
  { id: 17, name: "Captain Marvel", realName: "Carol Danvers", strength: "Immense strength, energy projection, and flight.", image: avatar("Captain Marvel", "ffc6ff") },
  { id: 18, name: "Star-Lord", realName: "Peter Quill", strength: "Expert pilot and tactician with alien tech and weapons.", image: avatar("Star-Lord", "ffd166") },
  { id: 19, name: "Gamora", realName: "Gamora", strength: "One of the deadliest warriors in the galaxy, master swordswoman.", image: avatar("Gamora", "95d5b2") },
  { id: 20, name: "Rocket Raccoon", realName: "Rocket", strength: "Brilliant engineer and weapons expert.", image: avatar("Rocket Raccoon", "e9c46a") },
  { id: 21, name: "Groot", realName: "Groot", strength: "Regenerates, grows branches, and controls plant structures.", image: avatar("Groot", "b5e48c") },
  { id: 22, name: "Nebula", realName: "Nebula", strength: "Cybernetically enhanced warrior with superhuman skills.", image: avatar("Nebula", "a2d2ff") },
  { id: 23, name: "Drax", realName: "Drax the Destroyer", strength: "Immense strength, durability, and hand-to-hand combat.", image: avatar("Drax", "f1faee") },
  { id: 24, name: "Mantis", realName: "Mantis", strength: "Senses and influences the emotions of others by touch.", image: avatar("Mantis", "d8f3dc") },
  { id: 25, name: "Loki", realName: "Loki Laufeyson", strength: "Master of illusions, shapeshifting, and magic.", image: avatar("Loki", "90be6d") },
  { id: 26, name: "Shang-Chi", realName: "Shang-Chi", strength: "Master martial artist wielding the Ten Rings.", image: avatar("Shang-Chi", "ffafcc") },
  { id: 27, name: "Shuri", realName: "Shuri", strength: "Scientific genius behind advanced Wakandan technology.", image: avatar("Shuri", "bdb2ff") },
  { id: 28, name: "Okoye", realName: "Okoye", strength: "Elite Wakandan warrior and master of spear combat.", image: avatar("Okoye", "fec5bb") },
  { id: 29, name: "Valkyrie", realName: "Brunnhilde", strength: "Asgardian warrior with great strength and swordsmanship.", image: avatar("Valkyrie", "c8b6ff") },
  { id: 30, name: "She-Hulk", realName: "Jennifer Walters", strength: "Immense strength and durability while keeping her intelligence.", image: avatar("She-Hulk", "99d98c") }
];


  
  return (
    <div>
      <h1>Hello World!</h1>
      <h5>Its time to burn the ships.</h5>
      <Card data = {heroes}/>

    </div>
  );
}

export default App;

