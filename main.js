// Event Listener

// Listens for when the search button is press and then runs the searchClicked function when it is.
document.getElementById('search').addEventListener('click', searchClicked);

// Data


// This is the data for all characters.
const characters = {
  'po':              { name: 'Po',             img: 'img/po.png',      quote: 'Buddy, I am the Chud.' },
  'dragon warrior':  { name: 'Po',             img: 'img/po.png',      quote: 'Buddy, I am the Chud.' },
  'tigress':         { name: 'Master Tigress', img: 'img/tigress.png', quote: 'That was pretty hardcore!' },
  'master tigress':  { name: 'Master Tigress', img: 'img/tigress.png', quote: 'That was pretty hardcore!' },
  'mantis':          { name: 'Master Mantis',  img: 'img/mantis.png',  quote: 'Fear the bug!' },
  'master mantis':   { name: 'Master Mantis',  img: 'img/mantis.png',  quote: 'Fear the bug!' },
  'monkey':          { name: 'Master Monkey',  img: 'img/monkey.png',  quote: 'We should hang out.' },
  'master monkey':   { name: 'Master Monkey',  img: 'img/monkey.png',  quote: 'We should hang out.' },
  'crane':           { name: 'Master Crane',   img: 'img/crane.png',   quote: 'You can chain my body, but you will never chain my warrior spirit!' },
  'master crane':    { name: 'Master Crane',   img: 'img/crane.png',   quote: 'You can chain my body, but you will never chain my warrior spirit!' },
  'viper':           { name: 'Master Viper',   img: 'img/viper.png',   quote: "I don't need to bite to fight!" },
  'master viper':    { name: 'Master Viper',   img: 'img/viper.png',   quote: "I don't need to bite to fight!" },
  'shifu':           { name: 'Master Shifu',   img: 'img/shifu.png',   quote: 'There is now a Level Zero.' },
  'master shifu':    { name: 'Master Shifu',   img: 'img/shifu.png',   quote: 'There is now a Level Zero.' },
  'ping':            { name: 'Mr. Ping',       img: 'img/mr-ping.png', quote: 'We are noodle folk, broth runs through our veins!' },
  'mr. ping':        { name: 'Mr. Ping',       img: 'img/mr-ping.png', quote: 'We are noodle folk, broth runs through our veins!' },
  'tai lung':       { name: 'Tai Lung',        img: 'img/tai-lung.png', quote: 'Finally, a worthy opponent! Our battle will be legendary!' },
  'tai':            { name: 'Tai Lung',        img: 'img/tai-lung.png', quote: 'Finally, a worthy opponent! Our battle will be legendary!' },
  'oogway':         { name: 'Master Oogway',   img: 'img/oogway.png',   quote: 'There are no accidents.' },
  'master oogway':  { name: 'Master Oogway',   img: 'img/oogway.png',   quote: 'There are no accidents.' },
  'croc':            { name: 'Master Croc',            img: 'img/croc.png',     quote: 'The only hero in this town is a dead one!' },
  'master croc':     { name: 'Master Croc',            img: 'img/croc.png',     quote: 'The only hero in this town is a dead one!' },
  'kai':             { name: 'General Kai',                   img: 'img/kai.png',      quote: 'Kai has RETURNED!' },
  'general kai':     { name: 'General Kai',                   img: 'img/kai.png',      quote: 'Kai has RETURNED!' },
  'shen':            { name: 'Lord Shen',                    img: 'img/shen.png',     quote: 'Nothing stands in my way.' },
  'lord shen':       { name: 'Lord Shen',                    img: 'img/shen.png',     quote: 'Nothing stands in my way.' },
  'wolf':            { name: 'Wolf Boss',                    img: 'img/boss-wolf.png',     quote: 'Chew on that, tubby!' },
  'wolf boss':       { name: 'Wolf Boss',                    img: 'img/boss-wolf.png',     quote: 'Chew on that, tubby!' },
  'ox':              { name: 'Storming Ox',                      img: 'img/storming-ox.png',       quote: "It's time to surrender, panda. Kung fu is dead!" },
  'storming ox':     { name: 'Storming Ox',                      img: 'img/storming-ox.png',       quote: "It's time to surrender, panda. Kung fu is dead!" },
  'soothsayer':       { name: 'Soothsayer',                      img: 'img/soothsayer.png', quote: "The most important time is now." },
  'freddy':           { name: 'Freddy',                           img: 'img/freddy.png',   quote: "Are you ready for Freddy?" },
  'fazbear':          { name: 'Fazbear',                          img: 'img/freddy.png',  quote: "Are you ready for Freddy?" },
  'gordon':           { name: 'Gordon Freeman',                           img: 'img/gordon.png',   quote: "..." },
  'gordon freeman':   { name: 'Gordon Freeman',                           img: 'img/gordon.png',   quote: "..." },
  'poo':             { name: 'Poo',                            img: 'img/poo.png',     quote: "I am the poo." },
};

// This is the stuff for when the user put in a name that isnt in the list.
const INVALID_CHAR = {
  name: '????',
  img: 'img/question-mark.png',
  quote: 'Put in a real Kung Fu Panda character, chuddy.',
};


// Functions

// Looks up the character in the characters object and returns the associated data, or the NOT_FOUND data if the character is not found.
// If the input is not found in the characters object, it returns the NOT_FOUND object. The ?? operator is used to return the value on the right (NOT_FOUND) if the value on the left (characters[input.toLowerCase()]) is undefined.
// Also makes the input lowercase so that it is not case sensitive.
function getCharacter(input) {
  return characters[input.toLowerCase()] ?? INVALID_CHAR;
}

// This is the function that is called when the search button is clicked. It takes the input from the user, looks up the character, and then updates the page with the character's data.
function updatePage({ name, img, quote }) {
  document.getElementById('character-name').innerHTML = name;
  document.getElementById('main-img').src = img;
  document.getElementById('quote').innerHTML = quote;
}

// Runs when the search button is clicked and updates the page.
function searchClicked() {
  const input = document.getElementById('input-name').value;
  updatePage(getCharacter(input));
}



