
export const rotatingTitles = [
  "Web Developer",
  "System Design",
  "Software Engineer",
  "Traveller",
  "Curious To Cogitate",
];
export interface Quote {
  text: string;
  author: string;
  category:
    | "discipline"
    | "grit"
    | "hard-work"
    | "success"
    | "consistency"
    | "procrastination"
    | "perseverance"
    | "motivation"
    | "focus"
    | "failure"
    | "growth";
}

export const quotes: Quote[] = [
  // ---------- DISCIPLINE ----------
  { text: "Discipline is the bridge between goals and accomplishment.", author: "Jim Rohn", category: "discipline" },
  { text: "We must all suffer one of two things: the pain of discipline or the pain of regret.", author: "Jim Rohn", category: "discipline" },
  { text: "Discipline is the refining fire by which talent becomes ability.", author: "Roy L. Smith", category: "discipline" },
  { text: "The successful warrior is the average man with laser-like focus.", author: "Bruce Lee", category: "discipline" },
  { text: "Self-discipline is the magic power that makes you virtually unstoppable.", author: "Dan Kennedy", category: "discipline" },
  { text: "It is discipline, not desire, that determines your destiny.", author: "John C. Maxwell", category: "discipline" },
  { text: "Through discipline comes freedom.", author: "Aristotle", category: "discipline" },
  { text: "No man is free who is not master of himself.", author: "Epictetus", category: "discipline" },
  { text: "The first and best victory is to conquer self.", author: "Plato", category: "discipline" },
  { text: "Discipline is choosing between what you want now and what you want most.", author: "Unknown", category: "discipline" },
  { text: "The pain of discipline weighs ounces, the pain of regret weighs tons.", author: "Jim Rohn", category: "discipline" },
  { text: "A disciplined mind brings happiness.", author: "Buddha", category: "discipline" },
  { text: "Order and simplification are the first steps toward mastery of a subject.", author: "Thomas Mann", category: "discipline" },
  { text: "You don't have to be great to start, but you have to start to be great.", author: "Zig Ziglar", category: "discipline" },
  { text: "Discipline equals freedom.", author: "Jocko Willink", category: "discipline" },
  { text: "The price of discipline is always less than the price of regret.", author: "Unknown", category: "discipline" },
  { text: "Willpower is like a muscle. The more you use it, the stronger it gets.", author: "Kelly McGonigal", category: "discipline" },
  { text: "He who conquers himself is the mightiest warrior.", author: "Confucius", category: "discipline" },
  { text: "Discipline is doing what needs to be done, even if you don't want to do it.", author: "Unknown", category: "discipline" },
  { text: "Freedom is not procured by a full enjoyment of what is desired, but by controlling the desire.", author: "Epictetus", category: "discipline" },
  { text: "Motivation gets you going, but discipline keeps you growing.", author: "John C. Maxwell", category: "discipline" },

  // ---------- GRIT ----------
  { text: "Grit is passion and perseverance for very long-term goals.", author: "Angela Duckworth", category: "grit" },
  { text: "It's not that I'm so smart, it's just that I stay with problems longer.", author: "Albert Einstein", category: "grit" },
  { text: "Talent counts, but effort counts twice.", author: "Angela Duckworth", category: "grit" },
  { text: "Nothing in this world can take the place of persistence.", author: "Calvin Coolidge", category: "grit" },
  { text: "The gem cannot be polished without friction, nor man perfected without trials.", author: "Confucius", category: "grit" },
  { text: "Rock bottom became the solid foundation on which I rebuilt my life.", author: "J.K. Rowling", category: "grit" },
  { text: "Tough times never last, but tough people do.", author: "Robert H. Schuller", category: "grit" },
  { text: "Grit is sticking with your future, day in and day out.", author: "Angela Duckworth", category: "grit" },
  { text: "The oak fought the wind and was broken, the willow bent and survived.", author: "Robert Jordan", category: "grit" },
  { text: "It always seems impossible until it's done.", author: "Nelson Mandela", category: "grit" },
  { text: "Fall seven times, stand up eight.", author: "Japanese Proverb", category: "grit" },
  { text: "The struggle you're in today is developing the strength you need for tomorrow.", author: "Robert Tew", category: "grit" },
  { text: "Adversity causes some men to break; others to break records.", author: "William Arthur Ward", category: "grit" },
  { text: "Grit will out; pure heart wins in the end.", author: "Unknown", category: "grit" },
  { text: "Difficulties strengthen the mind, as labor does the body.", author: "Seneca", category: "grit" },
  { text: "It's not whether you get knocked down; it's whether you get up.", author: "Vince Lombardi", category: "grit" },
  { text: "A river cuts through rock, not because of its power, but its persistence.", author: "Jim Watkins", category: "grit" },
  { text: "The strongest people are not those who show strength in front of us, but those who win battles we know nothing about.", author: "Unknown", category: "grit" },
  { text: "Diamonds are made under pressure.", author: "Unknown", category: "grit" },
  { text: "When you feel like quitting, think about why you started.", author: "Unknown", category: "grit" },

  // ---------- HARD WORK ----------
  { text: "There is no substitute for hard work.", author: "Thomas Edison", category: "hard-work" },
  { text: "Genius is one percent inspiration and ninety-nine percent perspiration.", author: "Thomas Edison", category: "hard-work" },
  { text: "I'm a great believer in luck, and I find the harder I work, the more I have of it.", author: "Thomas Jefferson", category: "hard-work" },
  { text: "Hard work beats talent when talent doesn't work hard.", author: "Tim Notke", category: "hard-work" },
  { text: "The dictionary is the only place that success comes before work.", author: "Vince Lombardi", category: "hard-work" },
  { text: "Work hard in silence, let your success be your noise.", author: "Frank Ocean", category: "hard-work" },
  { text: "Never give up, for that is just the place and time that the tide will turn.", author: "Harriet Beecher Stowe", category: "hard-work" },
  { text: "The only place where success comes before work is in the dictionary.", author: "Vidal Sassoon", category: "hard-work" },
  { text: "There is no elevator to success. You have to take the stairs.", author: "Zig Ziglar", category: "hard-work" },
  { text: "Opportunities don't happen, you create them.", author: "Chris Grosser", category: "hard-work" },
  { text: "I never dreamed about success, I worked for it.", author: "Estée Lauder", category: "hard-work" },
  { text: "The harder the conflict, the more glorious the triumph.", author: "Thomas Paine", category: "hard-work" },
  { text: "Nothing will work unless you do.", author: "Maya Angelou", category: "hard-work" },
  { text: "Sweat is just fat crying.", author: "Unknown", category: "hard-work" },
  { text: "Work spares us from three evils: boredom, vice, and need.", author: "Voltaire", category: "hard-work" },
  { text: "There are no shortcuts to any place worth going.", author: "Beverly Sills", category: "hard-work" },
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs", category: "hard-work" },
  { text: "Don't watch the clock; do what it does. Keep going.", author: "Sam Levenson", category: "hard-work" },
  { text: "Work until your idols become your rivals.", author: "Unknown", category: "hard-work" },
  { text: "Success is the sum of small efforts repeated day in and day out.", author: "Robert Collier", category: "hard-work" },

  // ---------- SUCCESS ----------
  { text: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill", category: "success" },
  { text: "Success usually comes to those who are too busy to be looking for it.", author: "Henry David Thoreau", category: "success" },
  { text: "The road to success and the road to failure are almost exactly the same.", author: "Colin R. Davis", category: "success" },
  { text: "Success is walking from failure to failure with no loss of enthusiasm.", author: "Winston Churchill", category: "success" },
  { text: "I have not failed. I've just found 10,000 ways that won't work.", author: "Thomas Edison", category: "success" },
  { text: "Success is not the key to happiness. Happiness is the key to success.", author: "Albert Schweitzer", category: "success" },
  { text: "Success is liking yourself, liking what you do, and liking how you do it.", author: "Maya Angelou", category: "success" },
  { text: "The only place success comes before work is in a dictionary.", author: "Unknown", category: "success" },
  { text: "Success is not in what you have, but who you are.", author: "Bo Bennett", category: "success" },
  { text: "Try not to become a man of success, but rather try to become a man of value.", author: "Albert Einstein", category: "success" },
  { text: "Success seems to be connected with action. Successful people keep moving.", author: "Conrad Hilton", category: "success" },
  { text: "Don't be afraid to give up the good to go for the great.", author: "John D. Rockefeller", category: "success" },
  { text: "The way to get started is to quit talking and begin doing.", author: "Walt Disney", category: "success" },
  { text: "Success is not how high you climb, but how you make a positive difference.", author: "Roy T. Bennett", category: "success" },
  { text: "If you really look closely, most overnight successes took a long time.", author: "Steve Jobs", category: "success" },
  { text: "Success is a lousy teacher. It seduces smart people into thinking they can't lose.", author: "Bill Gates", category: "success" },
  { text: "All progress takes place outside the comfort zone.", author: "Michael John Bobak", category: "success" },
  { text: "It's not about ideas. It's about making ideas happen.", author: "Scott Belsky", category: "success" },
  { text: "Success is stumbling from failure to failure with no loss of enthusiasm.", author: "Winston Churchill", category: "success" },
  { text: "Success is not owned, it is leased, and rent is due every day.", author: "J.J. Watt", category: "success" },
  { text: "The only limit to our realization of tomorrow is our doubts of today.", author: "Franklin D. Roosevelt", category: "success" },

  // ---------- CONSISTENCY ----------
  { text: "It is not that I'm so smart, it's just that I stay with problems longer.", author: "Albert Einstein", category: "consistency" },
  { text: "We are what we repeatedly do. Excellence, then, is not an act, but a habit.", author: "Will Durant", category: "consistency" },
  { text: "Success isn't always about greatness. It's about consistency.", author: "Dwayne Johnson", category: "consistency" },
  { text: "Motivation is what gets you started. Habit is what keeps you going.", author: "Jim Ryun", category: "consistency" },
  { text: "The secret of your future is hidden in your daily routine.", author: "Mike Murdock", category: "consistency" },
  { text: "Consistency is what transforms average into excellence.", author: "Unknown", category: "consistency" },
  { text: "It's not what we do once in a while that shapes our lives, but what we do consistently.", author: "Tony Robbins", category: "consistency" },
  { text: "Small daily improvements over time lead to stunning results.", author: "Robin Sharma", category: "consistency" },
  { text: "Long-term consistency trumps short-term intensity.", author: "Bruce Lee", category: "consistency" },
  { text: "You'll never change your life until you change something you do daily.", author: "John C. Maxwell", category: "consistency" },
  { text: "Every action you take is a vote for the type of person you wish to become.", author: "James Clear", category: "consistency" },
  { text: "Habits are the compound interest of self-improvement.", author: "James Clear", category: "consistency" },
  { text: "Do something today that your future self will thank you for.", author: "Sean Patrick Flanery", category: "consistency" },
  { text: "The chains of habit are too weak to be felt until they are too strong to be broken.", author: "Samuel Johnson", category: "consistency" },
  { text: "You do not rise to the level of your goals. You fall to the level of your systems.", author: "James Clear", category: "consistency" },
  { text: "Repetition is the mother of skill.", author: "Tony Robbins", category: "consistency" },
  { text: "Little by little, one travels far.", author: "J.R.R. Tolkien", category: "consistency" },
  { text: "Excellence is not a singular act but a habit. You are what you repeatedly do.", author: "Shaquille O'Neal", category: "consistency" },
  { text: "Discipline is the soul of an army. It makes small numbers formidable.", author: "George Washington", category: "consistency" },
  { text: "The man who moves a mountain begins by carrying away small stones.", author: "Confucius", category: "consistency" },

  // ---------- PROCRASTINATION ----------
  { text: "You may delay, but time will not.", author: "Benjamin Franklin", category: "procrastination" },
  { text: "Procrastination is the thief of time.", author: "Edward Young", category: "procrastination" },
  { text: "Never put off till tomorrow what you can do today.", author: "Thomas Jefferson", category: "procrastination" },
  { text: "One of the greatest labor-saving inventions of today is tomorrow.", author: "Vincent T. Foss", category: "procrastination" },
  { text: "Procrastination makes easy things hard, hard things harder.", author: "Mason Cooley", category: "procrastination" },
  { text: "The best way to get something done is to begin.", author: "Unknown", category: "procrastination" },
  { text: "Someday is not a day of the week.", author: "Janet Dailey", category: "procrastination" },
  { text: "You can't build a reputation on what you are going to do.", author: "Henry Ford", category: "procrastination" },
  { text: "A year from now you may wish you had started today.", author: "Karen Lamb", category: "procrastination" },
  { text: "Yesterday I was clever, so I wanted to change the world. Today I am wise, so I am changing myself.", author: "Rumi", category: "procrastination" },
  { text: "If it weren't for the last minute, nothing would get done.", author: "Rita Mae Brown", category: "procrastination" },
  { text: "The habit of always putting off an experience until you can afford it, until then you find you can't.", author: "Mary Ellen Kelly", category: "procrastination" },
  { text: "By failing to prepare, you are preparing to fail.", author: "Benjamin Franklin", category: "procrastination" },
  { text: "Don't wait. The time will never be just right.", author: "Napoleon Hill", category: "procrastination" },
  { text: "The starting point of all achievement is desire, followed immediately by action.", author: "Napoleon Hill", category: "procrastination" },
  { text: "Action is the foundational key to all success.", author: "Pablo Picasso", category: "procrastination" },
  { text: "What may be done at any time will be done at no time.", author: "Scottish Proverb", category: "procrastination" },
  { text: "How soon 'not now' becomes 'never'.", author: "Martin Luther", category: "procrastination" },
  { text: "Amateurs sit and wait for inspiration, the rest of us just get up and go to work.", author: "Stephen King", category: "procrastination" },
  { text: "You don't have to see the whole staircase, just take the first step.", author: "Martin Luther King Jr.", category: "procrastination" },

  // ---------- PERSEVERANCE ----------
  { text: "Perseverance is not a long race; it is many short races one after another.", author: "Walter Elliot", category: "perseverance" },
  { text: "It does not matter how slowly you go as long as you do not stop.", author: "Confucius", category: "perseverance" },
  { text: "Energy and persistence conquer all things.", author: "Benjamin Franklin", category: "perseverance" },
  { text: "Great works are performed not by strength but by perseverance.", author: "Samuel Johnson", category: "perseverance" },
  { text: "Perseverance is failing nineteen times and succeeding the twentieth.", author: "Julie Andrews", category: "perseverance" },
  { text: "I can accept failure, everyone fails at something. But I can't accept not trying.", author: "Michael Jordan", category: "perseverance" },
  { text: "Many of life's failures are people who did not realize how close they were to success when they gave up.", author: "Thomas Edison", category: "perseverance" },
  { text: "Our greatest weakness lies in giving up. The most certain way to succeed is always to try just one more time.", author: "Thomas Edison", category: "perseverance" },
  { text: "Perseverance, secret of all triumphs.", author: "Victor Hugo", category: "perseverance" },
  { text: "The difference between a successful person and others is not a lack of strength, but a lack of will.", author: "Vince Lombardi", category: "perseverance" },
  { text: "In the middle of every difficulty lies opportunity.", author: "Albert Einstein", category: "perseverance" },
  { text: "It's not that some people have willpower and some don't. It's that some people are ready to change and others are not.", author: "James Gordon", category: "perseverance" },
  { text: "Winners are not people who never fail, but people who never quit.", author: "Unknown", category: "perseverance" },
  { text: "Never bend your head. Always hold it high. Look the world straight in the eye.", author: "Helen Keller", category: "perseverance" },
  { text: "Keep your eyes on the stars, and your feet on the ground.", author: "Theodore Roosevelt", category: "perseverance" },
  { text: "Champions keep playing until they get it right.", author: "Billie Jean King", category: "perseverance" },
  { text: "Perseverance is a great element of success. If you knock long enough at a door, someone is sure to answer.", author: "Henry Wadsworth Longfellow", category: "perseverance" },
  { text: "The world belongs to the energetic.", author: "Ralph Waldo Emerson", category: "perseverance" },
  { text: "A good half of the art of living is resilience.", author: "Alain de Botton", category: "perseverance" },
  { text: "Never confuse a single defeat with a final defeat.", author: "F. Scott Fitzgerald", category: "perseverance" },

  // ---------- MOTIVATION ----------
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs", category: "motivation" },
  { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt", category: "motivation" },
  { text: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt", category: "motivation" },
  { text: "It always seems impossible until it's done.", author: "Nelson Mandela", category: "motivation" },
  { text: "What we fear of doing most is usually what we most need to do.", author: "Tim Ferriss", category: "motivation" },
  { text: "Whether you think you can or you think you can't, you're right.", author: "Henry Ford", category: "motivation" },
  { text: "Act as if what you do makes a difference. It does.", author: "William James", category: "motivation" },
  { text: "You are never too old to set another goal or to dream a new dream.", author: "C.S. Lewis", category: "motivation" },
  { text: "The best time to plant a tree was 20 years ago. The second best time is now.", author: "Chinese Proverb", category: "motivation" },
  { text: "Start where you are. Use what you have. Do what you can.", author: "Arthur Ashe", category: "motivation" },
  { text: "Dream big and dare to fail.", author: "Norman Vaughan", category: "motivation" },
  { text: "The only limit to our realization of tomorrow will be our doubts of today.", author: "Franklin D. Roosevelt", category: "motivation" },
  { text: "Do not wait to strike till the iron is hot; but make it hot by striking.", author: "William Butler Yeats", category: "motivation" },
  { text: "You miss 100 percent of the shots you don't take.", author: "Wayne Gretzky", category: "motivation" },
  { text: "If you want to lift yourself up, lift up someone else.", author: "Booker T. Washington", category: "motivation" },
  { text: "Everything you've ever wanted is on the other side of fear.", author: "George Addair", category: "motivation" },
  { text: "It's never too late to be what you might have been.", author: "George Eliot", category: "motivation" },
  { text: "Go confidently in the direction of your dreams. Live the life you have imagined.", author: "Henry David Thoreau", category: "motivation" },
  { text: "The greatest glory in living lies not in never falling, but in rising every time we fall.", author: "Nelson Mandela", category: "motivation" },
  { text: "Aim for the moon. If you miss, you may hit a star.", author: "W. Clement Stone", category: "motivation" },

  // ---------- FOCUS ----------
  { text: "Concentrate all your thoughts upon the work at hand.", author: "Alexander Graham Bell", category: "focus" },
  { text: "Where focus goes, energy flows.", author: "Tony Robbins", category: "focus" },
  { text: "Lack of direction, not lack of time, is the problem. We all have twenty-four hour days.", author: "Zig Ziglar", category: "focus" },
  { text: "The successful warrior is the average man with laser-like focus.", author: "Bruce Lee", category: "focus" },
  { text: "You can do anything, but not everything.", author: "David Allen", category: "focus" },
  { text: "Focus on being productive instead of busy.", author: "Tim Ferriss", category: "focus" },
  { text: "It is during our darkest moments that we must focus to see the light.", author: "Aristotle", category: "focus" },
  { text: "The main thing is to keep the main thing the main thing.", author: "Stephen Covey", category: "focus" },
  { text: "Starve your distractions, feed your focus.", author: "Unknown", category: "focus" },
  { text: "Concentration is the secret of strength.", author: "Ralph Waldo Emerson", category: "focus" },
  { text: "Both good and bad days should end with productivity.", author: "Bre Pettis", category: "focus" },
  { text: "Simplicity boils down to two steps: identify the essential, eliminate the rest.", author: "Leo Babauta", category: "focus" },
  { text: "One reason so few of us achieve what we truly want is that we never direct our focus.", author: "Tony Robbins", category: "focus" },
  { text: "Deep work is the ability to focus without distraction on a cognitively demanding task.", author: "Cal Newport", category: "focus" },
  { text: "Until we can manage time, we can manage nothing else.", author: "Peter Drucker", category: "focus" },

  // ---------- FAILURE ----------
  { text: "Failure is simply the opportunity to begin again, this time more intelligently.", author: "Henry Ford", category: "failure" },
  { text: "I have not failed. I've just found 10,000 ways that won't work.", author: "Thomas Edison", category: "failure" },
  { text: "Failure is an option here. If things are not failing, you are not innovating enough.", author: "Elon Musk", category: "failure" },
  { text: "Only those who dare to fail greatly can ever achieve greatly.", author: "Robert F. Kennedy", category: "failure" },
  { text: "Success is stumbling from failure to failure with no loss of enthusiasm.", author: "Winston Churchill", category: "failure" },
  { text: "Failure is the condiment that gives success its flavor.", author: "Truman Capote", category: "failure" },
  { text: "There is no failure except in no longer trying.", author: "Elbert Hubbard", category: "failure" },
  { text: "It's fine to celebrate success but it is more important to heed the lessons of failure.", author: "Bill Gates", category: "failure" },
  { text: "Give me six hours to chop down a tree and I will spend the first four sharpening the axe.", author: "Abraham Lincoln", category: "failure" },
  { text: "The man who never made a mistake never made anything.", author: "William Connor Magee", category: "failure" },
  { text: "Every strike brings me closer to the next home run.", author: "Babe Ruth", category: "failure" },
  { text: "You build on failure. You use it as a stepping stone.", author: "Johnny Cash", category: "failure" },
  { text: "Failure is not the opposite of success; it's part of success.", author: "Arianna Huffington", category: "failure" },
  { text: "I've missed more than 9,000 shots in my career and that is why I succeed.", author: "Michael Jordan", category: "failure" },
  { text: "It is impossible to live without failing at something, unless you live so cautiously that you might as well not have lived at all.", author: "J.K. Rowling", category: "failure" },

  // ---------- GROWTH ----------
  { text: "The only way to make sense out of change is to plunge into it, move with it, and join the dance.", author: "Alan Watts", category: "growth" },
  { text: "In a growth mindset, challenges are exciting rather than threatening.", author: "Carol Dweck", category: "growth" },
  { text: "What you get by achieving your goals is not as important as what you become by achieving your goals.", author: "Zig Ziglar", category: "growth" },
  { text: "Change is the end result of all true learning.", author: "Leo Buscaglia", category: "growth" },
  { text: "The moment you doubt whether you can fly, you cease forever to be able to do it.", author: "J.M. Barrie", category: "growth" },
  { text: "Growth is painful. Change is painful. But nothing is as painful as staying stuck somewhere you don't belong.", author: "Mandy Hale", category: "growth" },
  { text: "You are always a student, never a master. You have to keep moving forward.", author: "Conrad Hall", category: "growth" },
  { text: "An investment in knowledge pays the best interest.", author: "Benjamin Franklin", category: "growth" },
  { text: "The capacity to learn is a gift; the ability to learn is a skill; the willingness to learn is a choice.", author: "Brian Herbert", category: "growth" },
  { text: "Progress, not perfection.", author: "Unknown", category: "growth" },
  { text: "Yesterday I was clever, so I wanted to change the world. Today I am wise, so I am changing myself.", author: "Rumi", category: "growth" },
  { text: "Anyone who has never made a mistake has never tried anything new.", author: "Albert Einstein", category: "growth" },
  { text: "Comfort is the enemy of achievement.", author: "Farrah Gray", category: "growth" },
  { text: "The only limit to our realization of tomorrow will be our doubts of today.", author: "Franklin D. Roosevelt", category: "growth" },
  { text: "Life is 10% what happens to us and 90% how we react to it.", author: "Charles R. Swindoll", category: "growth" },
];

export const categories = [
  "discipline",
  "grit",
  "hard-work",
  "success",
  "consistency",
  "procrastination",
  "perseverance",
  "motivation",
  "focus",
  "failure",
  "growth",
] as const;

export function getQuotesByCategory(category: string): Quote[] {
  return quotes.filter((q) => q.category === category);
}

export function getRandomQuote(): Quote {
  return quotes[Math.floor(Math.random() * quotes.length)];
}

export default quotes;