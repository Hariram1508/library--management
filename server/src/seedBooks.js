import 'dotenv/config';
import mongoose from 'mongoose';
import Book from './models/Book.js';
import { getMongoUri } from './config/env.js';

const starterBooks = [
  {
    title: 'Pride and Prejudice',
    author: 'Jane Austen',
    category: 'Classics',
    description: 'A witty classic about family, first impressions, and finding love.',
    totalCopies: 4
  },
  {
    title: 'The Adventures of Sherlock Holmes',
    author: 'Arthur Conan Doyle',
    category: 'Mystery',
    description: 'A collection of memorable investigations featuring Sherlock Holmes and Dr. Watson.',
    totalCopies: 3
  },
  {
    title: 'Frankenstein',
    author: 'Mary Shelley',
    category: 'Classics',
    description: 'A gothic novel exploring ambition, responsibility, and what it means to be human.',
    totalCopies: 3
  },
  {
    title: "Alice's Adventures in Wonderland",
    author: 'Lewis Carroll',
    category: 'Fantasy',
    description: 'A curious journey through a world of playful characters and unexpected logic.',
    totalCopies: 2
  },
  {
    title: 'The Time Machine',
    author: 'H. G. Wells',
    category: 'Science Fiction',
    description: 'A time traveller journeys far into the future and encounters a changed world.',
    totalCopies: 2
  },
  {
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    category: 'Classics',
    description: 'A portrait of ambition, wealth, and longing in the Jazz Age.',
    totalCopies: 3
  },
  {
    title: 'The Hobbit',
    author: 'J. R. R. Tolkien',
    category: 'Fantasy',
    description: 'Bilbo Baggins leaves home on an adventure with a company of dwarves.',
    totalCopies: 3
  },
  {
    title: 'The Alchemist',
    author: 'Paulo Coelho',
    category: 'Fiction',
    description: 'A young shepherd sets out on a journey in search of a long-held dream.',
    totalCopies: 2
  },
  {
    title: 'Atomic Habits',
    author: 'James Clear',
    category: 'Personal Development',
    description: 'A practical guide to building helpful routines through small, consistent changes.',
    totalCopies: 2
  },
  {
    title: 'The Psychology of Money',
    author: 'Morgan Housel',
    category: 'Finance',
    description: 'Short stories and lessons about how people think about money and financial decisions.',
    totalCopies: 2
  },
  {
    title: 'Ponniyin Selvan: Book One',
    author: 'Kalki Krishnamurthy',
    category: 'Tamil Literature',
    description: 'The opening volume of a celebrated Tamil historical adventure set in the Chola era.',
    totalCopies: 2
  },
  {
    title: 'Thirukkural',
    author: 'Thiruvalluvar',
    category: 'Tamil Literature',
    description: 'A classic collection of concise Tamil couplets on virtue, society, and love.',
    totalCopies: 4
  }
];

const additionalBooks = [
  ['தெனாலிராமனின் சாமர்த்தியமான பதில்கள்', 'Traditional Tamil Folktales', 'Tamil Comedy', 'தெனாலிராமனின் நகைச்சுவையும் புத்திசாலித்தனமும் நிறைந்த நாட்டுப்புறக் கதைகள்.'],
  ['மரியாதை ராமனின் நகைச்சுவை நீதிகள்', 'Traditional Tamil Folktales', 'Tamil Comedy', 'மரியாதை ராமன் தனது அறிவால் வேடிக்கையான வழக்குகளைத் தீர்க்கும் கதைகள்.'],
  ['அப்பாஜியின் அரசவைக் கதைகள்', 'Traditional Tamil Folktales', 'Tamil Comedy', 'அரசவையில் அப்பாஜி சொல்லும் நகைச்சுவையான புதிர்களும் பதில்களும்.'],
  ['முல்லா நஸ்ருதீனின் சிரிப்புக் கதைகள்', 'Traditional Tamil Retellings', 'Tamil Comedy', 'முல்லா நஸ்ருதீனின் கூர்மையான நகைச்சுவையை அறிமுகப்படுத்தும் கதைகள்.'],
  ['பரமார்த்த குருவின் வேடிக்கைக் கதைகள்', 'வீரமாமுனிவர்', 'Tamil Comedy', 'பரமார்த்த குருவும் அவரது சீடர்களும் செய்யும் குழப்பமான சாகசங்கள்.'],
  ['புத்திசாலி கிராமத்தான்', 'Traditional Tamil Folktales', 'Tamil Comedy', 'சிக்கலான சூழல்களை நகைச்சுவையுடன் சமாளிக்கும் ஒரு கிராமத்தானின் கதை.'],
  ['பேசும் கிளியும் பேராசைக்காரனும்', 'Traditional Tamil Folktales', 'Tamil Comedy', 'ஒரு பேசும் கிளி பேராசைக்கார வணிகருக்கு பாடம் புகட்டும் வேடிக்கைக் கதை.'],
  ['சோம்பேறி சிங்கமும் சுறுசுறுப்பான எலியும்', 'Traditional Tamil Folktales', 'Tamil Comedy', 'காட்டில் வாழும் விலங்குகளின் குறும்பும் சிரிப்பும் கலந்த கதை.'],
  ['மன்னரின் தவறான அறிவிப்பு', 'Traditional Tamil Folktales', 'Tamil Comedy', 'ஒரு தவறான அறிவிப்பு அரண்மனையில் ஏற்படுத்தும் நகைச்சுவையான குழப்பங்கள்.'],
  ['கள்ளனும் கந்தசாமியும்', 'Traditional Tamil Folktales', 'Tamil Comedy', 'ஒரு கள்ளனும் கிராமத்து மனிதரும் மாறிமாறி செய்யும் தந்திரங்களின் கதை.'],
  ['வடைக்குப் போட்டியில் வித்தகர்', 'Tamil Storytellers', 'Tamil Comedy', 'ஒரு சிறிய போட்டி ஊரையே சிரிக்க வைக்கும் நகைச்சுவைக் கதை.'],
  ['சந்தையில் நடந்த சிரிப்பு', 'Tamil Storytellers', 'Tamil Comedy', 'ஒரு பரபரப்பான சந்தையில் பல வினோதமான மனிதர்கள் சந்திக்கும் கதை.'],
  ['புத்திசாலி பாட்டியின் பதில்', 'Traditional Tamil Folktales', 'Tamil Comedy', 'தனது நகைச்சுவையான பதில்களால் அனைவரையும் வியக்க வைக்கும் பாட்டியின் கதை.'],
  ['குசும்புக்கார குமரன்', 'Tamil Storytellers', 'Tamil Comedy', 'குமரனின் குறும்புகள் நண்பர்களுக்கு மகிழ்ச்சியான குழப்பங்களை உருவாக்குகின்றன.'],
  ['கல்யாண வீட்டுக் கலாட்டா', 'Tamil Storytellers', 'Tamil Comedy', 'ஒரு திருமண வீட்டில் தொடர்ச்சியாக நடக்கும் வேடிக்கையான சம்பவங்கள்.'],
  ['காணாமல் போன குடை', 'Tamil Storytellers', 'Tamil Comedy', 'ஒரு குடையைத் தேடும் முயற்சி எதிர்பாராத நகைச்சுவைத் திருப்பங்களைத் தருகிறது.'],
  ['கிராமத்து கிசுகிசு', 'Tamil Storytellers', 'Tamil Comedy', 'ஒரு சிறிய வதந்தி கிராமம் முழுவதும் எப்படிப் பரவுகிறது என்ற நகைச்சுவைக் கதை.'],
  ['சிரிப்பூட்டும் நீதிமன்றம்', 'Traditional Tamil Folktales', 'Tamil Comedy', 'வித்தியாசமான வழக்குகளும் புத்திசாலித்தனமான தீர்ப்புகளும் நிறைந்த தொகுப்பு.'],
  ['மாமாவின் மாயத் திட்டம்', 'Tamil Storytellers', 'Tamil Comedy', 'மாமாவின் திட்டம் ஒவ்வொரு முறையும் வேடிக்கையான திருப்பத்தில் முடிகிறது.'],
  ['தந்திரக்கார தாத்தாவின் தமாஷ்கள்', 'Tamil Storytellers', 'Tamil Comedy', 'தாத்தாவின் குறும்புகளும் குடும்பத்தினரின் சிரிப்பான எதிர்வினைகளும்.'],
  ['சிரிப்பு மழை: சிறுவர் நகைச்சுவைக் கதைகள்', 'Tamil Storytellers', 'Tamil Comedy', 'குழந்தைகளுக்கான எளிய, மகிழ்ச்சியான நகைச்சுவைக் கதைகளின் தொகுப்பு.'],
  ['அரசனும் அறிவாளி அமைச்சரும்', 'Traditional Tamil Folktales', 'Tamil Comedy', 'அரசனின் வினோதமான கேள்விகளுக்கு அமைச்சர் நகைச்சுவையுடன் விடையளிக்கிறார்.'],
  ['சிலப்பதிகாரம்', 'இளங்கோ அடிகள்', 'Tamil Story', 'கண்ணகி மற்றும் கோவலனின் வாழ்வையும் நீதிக்கான கண்ணகியின் போராட்டத்தையும் கூறும் காப்பியம்.'],
  ['மணிமேகலை', 'சீத்தலைச் சாத்தனார்', 'Tamil Story', 'மணிமேகலையின் பயணத்தையும் கருணை மற்றும் அறம் குறித்த சிந்தனைகளையும் கூறும் காப்பியம்.'],
  ['சிவகாமியின் சபதம்', 'கல்கி கிருஷ்ணமூர்த்தி', 'Tamil Story', 'பல்லவர் காலப் பின்னணியில் அமைந்த வரலாற்று நாவல்.'],
  ['பார்த்திபன் கனவு', 'கல்கி கிருஷ்ணமூர்த்தி', 'Tamil Story', 'சோழ நாட்டின் எதிர்காலம் குறித்த ஒரு மன்னனின் கனவைத் தொடரும் வரலாற்றுக் கதை.'],
  ['அலை ஓசை', 'கல்கி கிருஷ்ணமூர்த்தி', 'Tamil Story', 'இந்திய விடுதலைப் போராட்டக் காலத்தில் பல குடும்பங்களின் வாழ்க்கையைப் பின்னிப் பேசும் நாவல்.'],
  ['கடல் புறா', 'சாண்டில்யன்', 'Tamil Story', 'கடல் பயணங்கள், துணிவு, காதல் ஆகியவை கலந்த வரலாற்று சாகச நாவல்.'],
  ['குறிஞ்சி மலர்', 'நா. பார்த்தசாரதி', 'Tamil Story', 'இலட்சியங்களையும் மனித உறவுகளையும் ஆராயும் சமூக நாவல்.'],
  ['ஒரு புளியமரத்தின் கதை', 'சுந்தர ராமசாமி', 'Tamil Story', 'ஒரு புளியமரத்தை மையமாகக் கொண்டு சமூக மாற்றங்களைப் பேசும் நாவல்.'],
  ['சில நேரங்களில் சில மனிதர்கள்', 'ஜெயகாந்தன்', 'Tamil Story', 'மனித உறவுகளையும் சமூகத்தின் பார்வையையும் ஆராயும் நாவல்.'],
  ['வெக்கை', 'பூமணி', 'Tamil Story', 'கிராமிய வாழ்க்கையையும் நீதிக்கான தேடலையும் பேசும் நாவல்.'],
  ['கள்ளிக்காட்டு இதிகாசம்', 'வைரமுத்து', 'Tamil Story', 'மக்களின் இடம்பெயர்வையும் கிராம வாழ்வின் நினைவுகளையும் சொல்லும் கதை.'],
  ['தண்ணீர்', 'அசோகமித்திரன்', 'Tamil Story', 'நகர வாழ்க்கையின் அன்றாடச் சிக்கல்களை நுணுக்கமாகச் சித்தரிக்கும் நாவல்.'],
  ['உடையார்: முதலாம் பாகம்', 'பாலகுமாரன்', 'Tamil Story', 'தஞ்சைப் பெரிய கோயில் உருவான காலத்தைப் பின்னணியாகக் கொண்ட வரலாற்று நாவல்.'],
  ['புதுமைப்பித்தன் சிறுகதைகள்', 'புதுமைப்பித்தன்', 'Tamil Story', 'சமூகத்தையும் மனித இயல்பையும் கூர்மையாகப் பார்க்கும் சிறுகதைகளின் தொகுப்பு.'],
  ['கி. ராஜநாராயணனின் நாட்டுப்புறக் கதைகள்', 'கி. ராஜநாராயணன்', 'Tamil Story', 'கரிசல் நில மக்களின் வாழ்வையும் வாய்மொழிக் கதைகளையும் பதிவு செய்யும் தொகுப்பு.'],
  ['அம்பையின் சிறுகதைகள்', 'அம்பை', 'Tamil Story', 'பெண்களின் அனுபவங்களையும் உறவுகளையும் மையமாகக் கொண்ட சிறுகதைகள்.'],
  ['பூமணியின் சிறுகதைகள்', 'பூமணி', 'Tamil Story', 'கிராமிய மனிதர்களின் வாழ்வையும் உணர்வுகளையும் சித்தரிக்கும் கதைகள்.'],
  ['குழந்தைகளுக்கான தென்னிந்திய நாட்டுப்புறக் கதைகள்', 'Traditional Tamil Folktales', 'Tamil Story', 'தலைமுறைகளாகச் சொல்லப்பட்ட விலங்கு, வீர, நீதிக் கதைகளின் தொகுப்பு.'],
  ['நிலாவின் கீழ் ஒரு கிராமம்', 'Tamil Storytellers', 'Tamil Story', 'ஒரு கிராமத்தில் நட்பும் துணிவும் வளர்வதைச் சொல்லும் புதிய கதை.'],
  ['காட்டுப் பாதையின் ரகசியம்', 'Tamil Storytellers', 'Tamil Story', 'இரு நண்பர்கள் காட்டுப் பயணத்தில் கண்டுபிடிக்கும் மர்மத்தின் கதை.'],
  ['புதிய பள்ளியின் முதல் நாள்', 'Tamil Storytellers', 'Tamil Story', 'புதிய பள்ளியில் நட்பையும் நம்பிக்கையையும் கண்டடையும் சிறுமியின் கதை.'],
  ['நதிக்கரையில் ஒரு நட்பு', 'Tamil Storytellers', 'Tamil Story', 'ஒரு சிறுவனும் மீனவக் குடும்பமும் பகிர்ந்து கொள்ளும் நட்பின் கதை.'],
  ['Three Men in a Boat', 'Jerome K. Jerome', 'English Comedy', 'Three friends take a boating holiday on the Thames, with comic mishaps along the way.'],
  ['The Pickwick Papers', 'Charles Dickens', 'English Comedy', 'Mr Pickwick and his friends travel through England in a series of comic adventures.'],
  ['The Importance of Being Earnest', 'Oscar Wilde', 'English Comedy', 'A witty play of mistaken identities, romance, and social manners.'],
  ['The Diary of a Nobody', 'George and Weedon Grossmith', 'English Comedy', 'A clerk records the small ambitions and comic troubles of everyday suburban life.'],
  ['Right Ho, Jeeves', 'P. G. Wodehouse', 'English Comedy', 'Bertie Wooster and Jeeves navigate a chain of comic misunderstandings.'],
  ['My Man Jeeves', 'P. G. Wodehouse', 'English Comedy', 'Early comic adventures featuring the resourceful valet Jeeves.'],
  ['Leave It to Psmith', 'P. G. Wodehouse', 'English Comedy', 'Psmith arrives at a country house and turns a quiet visit into a comic caper.'],
  ['Psmith in the City', 'P. G. Wodehouse', 'English Comedy', 'A confident young man brings humour to his first job in the City of London.'],
  ['The Code of the Woosters', 'P. G. Wodehouse', 'English Comedy', 'Bertie Wooster faces another baffling family problem, with Jeeves ready to help.'],
  ['The Inimitable Jeeves', 'P. G. Wodehouse', 'English Comedy', 'A collection of comic stories about Bertie Wooster and his brilliant valet.'],
  ['The Mating Season', 'P. G. Wodehouse', 'English Comedy', 'A country-house visit brings mistaken identities and elaborate comic schemes.'],
  ['Summer Lightning', 'P. G. Wodehouse', 'English Comedy', 'A country estate becomes the setting for a fast-moving comic mix-up.'],
  ['Carry On, Jeeves', 'P. G. Wodehouse', 'English Comedy', 'Jeeves calmly solves the romantic and social tangles of his employer and friends.'],
  ['The Small Bachelor', 'P. G. Wodehouse', 'English Comedy', 'A shy young man finds himself in a lively series of romantic complications.'],
  ['The Man with Two Left Feet', 'P. G. Wodehouse', 'English Comedy', 'Short comic stories about awkward people, unexpected romances, and lucky turns.'],
  ['The Canterville Ghost', 'Oscar Wilde', 'English Comedy', 'An American family refuses to be frightened by the ghost haunting their new home.'],
  ["The Hitchhiker's Guide to the Galaxy", 'Douglas Adams', 'English Comedy', 'Arthur Dent is swept into a wildly comic journey across the galaxy.'],
  ['Good Omens', 'Terry Pratchett and Neil Gaiman', 'English Comedy', 'An angel and a demon team up to prevent the end of the world, with comic results.'],
  ['Bossypants', 'Tina Fey', 'English Comedy', 'The actor and writer shares humorous stories about work, family, and ambition.'],
  ['Me Talk Pretty One Day', 'David Sedaris', 'English Comedy', 'Humorous personal essays about family life, travel, and learning a language.'],
  ['The 100-Year-Old Man Who Climbed Out the Window', 'Jonas Jonasson', 'English Comedy', 'A centenarian escapes his care home and stumbles into an unlikely adventure.'],
  ['The Mouse That Roared', 'Leonard Wibberley', 'English Comedy', 'A tiny country plans an absurdly bold scheme that grows beyond expectation.'],
  ['Treasure Island', 'Robert Louis Stevenson', 'English Story', 'Jim Hawkins joins a dangerous sea voyage in search of buried treasure.'],
  ['The Secret Garden', 'Frances Hodgson Burnett', 'English Story', 'A lonely girl discovers a hidden garden and helps it, and her new friends, flourish.'],
  ['The Wind in the Willows', 'Kenneth Grahame', 'English Story', 'Mole, Rat, Badger, and Toad share gentle adventures along the riverbank.'],
  ['Peter Pan', 'J. M. Barrie', 'English Story', 'Wendy and her brothers fly to Neverland and meet Peter Pan and the Lost Boys.'],
  ['Black Beauty', 'Anna Sewell', 'English Story', 'A horse recounts the changing lives and kindnesses he encounters.'],
  ['The Call of the Wild', 'Jack London', 'English Story', 'Buck is taken to the frozen north, where he learns to survive in the wild.'],
  ['White Fang', 'Jack London', 'English Story', 'A wild wolf-dog encounters hardship and gradually learns to trust people.'],
  ['The Jungle Book', 'Rudyard Kipling', 'English Story', 'Mowgli grows up among the animals of the jungle in a collection of linked tales.'],
  ['Heidi', 'Johanna Spyri', 'English Story', 'A cheerful orphan finds a home in the Alps and brings joy to those around her.'],
  ['The Swiss Family Robinson', 'Johann David Wyss', 'English Story', 'A family stranded on an island works together to build a new life.'],
  ['Around the World in Eighty Days', 'Jules Verne', 'English Story', 'Phileas Fogg races around the world, facing delays and discoveries on the way.'],
  ['Journey to the Center of the Earth', 'Jules Verne', 'English Story', 'An expedition descends into a hidden world beneath the Earth.'],
  ['Little Women', 'Louisa May Alcott', 'English Story', 'The four March sisters grow through family changes, friendship, and personal dreams.'],
  ['Anne of Green Gables', 'L. M. Montgomery', 'English Story', 'Anne Shirley brings imagination and energy to her new home on Prince Edward Island.'],
  ['The Railway Children', 'E. Nesbit', 'English Story', 'Three siblings adjust to country life and help the people they meet near the railway.'],
  ['Kidnapped', 'Robert Louis Stevenson', 'English Story', 'David Balfour is drawn into a dangerous journey across Scotland.'],
  ['The Merry Adventures of Robin Hood', 'Howard Pyle', 'English Story', 'Robin Hood and his companions outwit injustice in the forests of England.'],
  ['The Wonderful Wizard of Oz', 'L. Frank Baum', 'English Story', 'Dorothy and her friends travel through Oz in search of home and hope.'],
  ['A Little Princess', 'Frances Hodgson Burnett', 'English Story', 'Sara Crewe holds on to kindness and imagination through difficult changes.'],
  ['A Christmas Carol', 'Charles Dickens', 'English Story', 'Ebenezer Scrooge is visited by three spirits and reconsiders how he lives.'],
  ["Gulliver's Travels", 'Jonathan Swift', 'English Story', 'Lemuel Gulliver visits strange lands that offer imaginative views of society.'],
  ['The Wonderful Adventures of Nils', 'Selma Lagerlöf', 'English Story', 'Nils travels across Sweden with wild geese and learns to care for others.']
].map(([title, author, category, description]) => ({
  title,
  author,
  category,
  description,
  totalCopies: 2
}));

const books = [...starterBooks, ...additionalBooks];

async function seedBooks() {
  await mongoose.connect(getMongoUri());
  const result = await Book.bulkWrite(
    books.map(book => ({
      updateOne: {
        filter: { title: book.title, author: book.author },
        update: { $setOnInsert: { ...book, availableCopies: book.totalCopies } },
        upsert: true
      }
    }))
  );
  console.log(`Catalogue ready: ${result.upsertedCount} books added; existing books left unchanged.`);
}

try {
  await seedBooks();
} catch (error) {
  console.error('Book seeding failed:', error.message);
  process.exitCode = 1;
} finally {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
  }
}
