// ============================================================
//  ✏️  EDIT EVERYTHING PERSONAL IN THIS ONE FILE
//  Nothing else needs to be touched to personalize the site.
// ============================================================

export const site = {
  title: 'A Little World Made for You ❤️',
  tagline: 'Two little foxes. One beautiful story. Forever together.',

  // ----- Your names -----
  herName: 'Chella Kutty', // her name / nickname shown across the site
  yourName: 'Your Fox', // your name, shown in the letter signature

  // ----- Music -----
  // Drop a romantic instrumental MP3 into the public/ folder at the project root
  // and change this filename (e.g. 'our-song.mp3').
  musicFile: '96 Songs _ Thaabangale Video Song _ Vijay Sethupathi, Trisha _ Govind Vasantha _ C. Prem Kumar.mp3',

  // ----- Final proposal -----
  proposalTitle: 'Will You Be My Forever Valentine? ❤️',
  proposalText:
    'I may not promise a perfect story, but I promise to fill our story with love, laughter, little surprises and beautiful memories.',
};

// ----- The first love letter -----
export const loveLetter = {
  greeting: 'Dear My Chella Kutty,',
  paragraphs: [
    "I don't know where to begin because there are so many little things I want to tell you.",
    'Your smile, your silly talks, your cute expressions and even our little fights make my days special.',
    'Sometimes, the smallest moments become the biggest memories.',
    'So I created this little world just for you.',
    'Every corner of this website has a little piece of my heart.',
    "Come on, let's explore our story together. ❤️",
  ],
  signature: 'Forever yours,',
  signatureName: 'Your Fox 🦊',
};

// ----- Photo gallery -----
// Add your real photos into src/assets/images/ and import them here,
// or simply paste public image URLs. Replace the placeholder URLs below.
export const memories = [
  {
    src: '/images/memory1.jpg.jpeg',
    caption: 'My favourite smile ❤️',
    date: 'The day it all began',
  },
  {
    src: '/images/memory2.jpg.jpeg',
    caption: 'One of my happiest moments.',
    date: 'A golden afternoon',
  },
  {
    src: '/images/memory3.jpg.jpeg',
    caption: 'Every moment with you is special.',
    date: 'Somewhere in between',
  },
  {
    src: '/images/memory4.jpg.jpeg',
    caption: 'My favourite person, always.',
    date: 'No reason, just us',
  },
  {
    src: '/images/memory5.jpg.jpeg',
    caption: 'Memories I wish I could relive.',
    date: 'That one evening',
  },
  {
    src: '/images/memory6.jpg.jpeg',
    caption: 'Just us being silly.',
    date: 'Every single day',
  },
];

// ----- Love timeline -----
export const timeline = [
  {
    date: 'Once upon a time',
    title: 'The Day We Met',
    text: 'One ordinary day became the beginning of something extraordinary.',
    src: '/images/timeline1.jpg.jpeg',
  },
  {
    date: 'Soon after',
    title: 'Our First Conversation',
    text: 'I never expected a simple conversation to become such a beautiful memory.',
    src: '/images/timeline2.jpg.jpeg',
  },
  {
    date: 'A little later',
    title: 'Our First Special Memory',
    text: 'A moment that will always stay close to my heart.',
    src: '/images/timeline3.jpg.jpeg',
  },
  {
    date: 'Ever since',
    title: 'Our Cute and Crazy Moments',
    text: 'All our teasing, laughing, silly fights and endless conversations.',
    src: '/images/timeline4.jpg.jpeg',
  },
  {
    date: 'Today & forever',
    title: 'Today and Forever',
    text: 'Our story is still being written, and I want to experience every chapter with you.',
    src: '/images/timeline5.jpg.jpeg',
  },
];

// ----- The special love message -----
export const loveMessage = {
  hook: 'Do you know something?',
  paragraphs: [
    'Even on my busiest days, you somehow find a way to make me smile.',
    'You are my favourite notification, my sweetest distraction and my happiest little thought.',
    'I don’t need a perfect world.',
    'I just want a world where I can keep making memories with you.',
  ],
};

// ----- Fox quiz -----
// Each question shows both fox characters and the user picks one.
// `reactions.boy` / `reactions.girl` shown after picking the respective fox.
export const quiz = [
  {
    q: 'Who is the bigger drama queen?',
    id: 'drama',
    reactions: {
      boy: "Excuse me?! I am a very calm and dignified fox. *(dramatically faints)* 🎭",
      girl: 'Correct. I once cried because he ate the last piece of cake. 💅',
    },
  },
  {
    q: 'Who teases the other more?',
    id: 'tease',
    reactions: {
      boy: 'Objectively false. I only tease for scientific research purposes. 🔬',
      girl: 'Guilty as charged. His face when I say "nothing" is priceless. 😏',
    },
  },
  {
    q: 'Who is more romantic?',
    id: 'romantic',
    reactions: {
      boy: 'Hey, I made this whole website. That has to count for something! 🥺',
      girl: 'Obviously. But shhh, he tries really hard and it is adorable. 💗',
    },
  },
];


export const secrets = {
  // Click the tiny star on the intro screen to reveal this.
  hiddenMessage: 'P.S. — I fall for you a little more every single day. 🤍',
  randomWhispers: [
    'You make ordinary days feel magical ✨',
    'My favourite place is next to you 🦊',
    'Your laugh is my favourite sound 💗',
    'Home is wherever you are 🏡',
    'Still my favourite person. Always. 💗',
  ],
};
