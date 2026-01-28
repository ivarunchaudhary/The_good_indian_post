import { Article, Category } from './types';

export const INITIAL_ARTICLES: Article[] = [
  // --- FEATURED & CULTURE ---
  {
    id: '1',
    title: 'The Renaissance of Indian Textiles on the Global Stage',
    subtitle: 'How traditional weavers are finding new markets in Paris and Milan.',
    category: Category.CULTURE,
    author: 'Ananya Rao',
    date: 'Oct 24, 2023',
    imageUrl: 'https://images.unsplash.com/photo-1610189012906-4783382c591d?q=80&w=900&auto=format&fit=crop', // Saree/Textile
    excerpt: 'Indian textiles have long been admired for their craftsmanship, but a new wave of designers is bringing them to high fashion.',
    content: `
      <p>The rhythmic clacking of looms has echoed through the villages of India for centuries. Today, that sound is resonating in the high-fashion corridors of Paris and Milan. A quiet revolution is underway as traditional Indian textiles—from the intricate Jamdani of Bengal to the robust Kanjeevaram of Tamil Nadu—find themselves reimagined for a global audience.</p>
      <p>Designers are no longer just exporting fabric; they are exporting a philosophy of sustainability and slow fashion that the world is desperate for. "It's not just about the cloth," says designer Ritu Kumar. "It's about the hands that made it."</p>
      <h3>Sustainability Meets Luxury</h3>
      <p>The global appreciation for handmade luxury is at an all-time high, and Indian artisans are uniquely positioned to meet this demand. Brands like <em>Raw Mango</em> and <em>Good Earth</em> are bridging the gap between ancient techniques and modern aesthetics, proving that heritage can be contemporary.</p>
    `,
    featured: true,
  },
  
  // --- STARTUPS (Based on Reference 1) ---
  {
    id: '19',
    title: 'Infinity Learn’s AI-powered mentor is teaching India’s next-gen learners',
    category: Category.STARTUP,
    author: 'Tech Desk',
    date: 'Jan 28, 2024',
    imageUrl: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=800&auto=format&fit=crop', // Coding/AI
    excerpt: 'As AI redefines the future of learning, Infinity Learn’s AI mentor AINA is emerging as a powerful tool in K-12 education.',
    content: '<p>The edtech landscape is shifting from video lectures to interactive AI mentorship. We explore how AINA is personalizing homework help for millions of students.</p>',
    featured: false,
  },
  {
    id: '20',
    title: 'Startup Meetup Bangalore 2026: Where Big Ideas Meet Big Capital',
    category: Category.STARTUP,
    author: 'Nucleus_AI',
    date: 'Jan 26, 2024',
    imageUrl: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?q=80&w=800&auto=format&fit=crop', // Conference
    excerpt: 'The biggest networking event of the year saw founders pitching everything from deep-tech drones to D2C skincare.',
    content: '<p>Over 5,000 attendees, 200 VCs, and one goal: finding the next unicorn. Bangalore continues to prove why it is the startup capital of Asia.</p>',
    featured: false,
  },
  {
    id: '21',
    title: 'What the Union Budget is likely and unlikely to offer gig workers',
    category: Category.STARTUP,
    author: 'Shivani Verma',
    date: 'Jan 25, 2024',
    imageUrl: 'https://images.unsplash.com/photo-1556740758-90de374c12ad?q=80&w=800&auto=format&fit=crop', // Finance/Work
    excerpt: 'As India’s gig workforce is projected to reach 23.5 million by 2030, pressure is mounting on the Centre to move beyond announcements.',
    content: '<p>Social security, insurance, and minimum wage definitions are on the wishlist. But will the fiscal deficit allow for populism?</p>',
    featured: false,
  },

  // --- SUSTAINABILITY (Based on Reference 2) ---
  {
    id: '22',
    title: 'Told to ‘Get a Proper Job’, This Manipur Woman Turned Flower Waste Into Business',
    category: Category.SUSTAINABILITY,
    author: 'Hemlata Chongtham',
    date: 'Jan 27, 2024',
    imageUrl: 'https://images.unsplash.com/photo-1463936575829-25148e1db1b8?q=80&w=800&auto=format&fit=crop', // Flowers/Nature
    excerpt: 'Chokhone Krichena from Mao, Manipur, is leading Dianthe to bridge the gap between rural floriculture farmers and urban markets.',
    content: '<p>Instead of letting unsold blooms rot, Chokhone processes them into organic dyes, fragrances, and compost, creating a circular economy in the hills.</p>',
    featured: false,
  },
  {
    id: '23',
    title: 'How Winter Gardening Can Teach Children Water Conservation',
    category: Category.SUSTAINABILITY,
    author: 'Ria Das',
    date: 'Jan 20, 2024',
    imageUrl: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?q=80&w=800&auto=format&fit=crop', // Gardening
    excerpt: 'A simple winter guide to growing healthy cabbage at home while learning about the water cycle.',
    content: '<p>Gardening is not just about food; it is about patience and resource management. Here is how to get your kids involved this season.</p>',
    featured: false,
  },
  
  // --- GOOD INDIANS ---
  {
    id: '2',
    title: 'The "Toy Man" Who Recycles Waste into Smiles',
    subtitle: 'One man’s trash is literally another kid’s treasure in this heartwarming tale.',
    category: Category.GOOD_INDIANS,
    author: 'Vikram Seth',
    date: 'Oct 26, 2023',
    imageUrl: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=800&auto=format&fit=crop', // Child smiling/Charity
    excerpt: 'Meet Arvind Gupta, the inventor turning everyday trash into science toys for underprivileged children across India.',
    content: `
      <p>In a small workshop in Pune, Arvind Gupta picks up a used matchstick and a piece of cycle valve tube. Two minutes later, he has created a working pump.</p>
    `,
    featured: false,
  },

  // --- TRAVEL & FOOD ---
  {
    id: '24',
    title: '8 Travel Spots That Answer the Questions Kids Keep Asking',
    category: Category.TRAVEL,
    author: 'Niharika Dabral',
    date: 'Jan 25, 2024',
    imageUrl: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=800&auto=format&fit=crop', // Travel scenic
    excerpt: 'From the physics of gravity hills to the history of ancient forts, these destinations are living classrooms.',
    content: '<p>Why is the sky blue? How do forts stand for centuries? Take them to these 8 spots in India and let the destination answer.</p>',
    featured: false,
  },
  {
    id: '25',
    title: 'From Kashmir’s Harisa to Varanasi’s Malaiyo: Winter Delicacies',
    category: Category.FOOD,
    author: 'Foodie Team',
    date: 'Jan 29, 2024',
    imageUrl: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?q=80&w=800&auto=format&fit=crop', // Indian Food
    excerpt: 'A culinary journey through the winter staples that keep India warm and satiated.',
    content: '<p>Winter in India is incomplete without the slow-cooked Harisa of the north and the frothy, saffron-infused Malaiyo of the holy city.</p>',
    featured: false,
  },

  // --- FILM REVIEWS (Reference 3) ---
  {
    id: '26',
    title: 'Review: "Border 2" - Whose Line Is It Anyway?',
    category: Category.FILM,
    author: 'Rahul Desai',
    date: 'Jan 26, 2024',
    imageUrl: 'https://images.unsplash.com/photo-1533488765986-dfa2a9939acd?q=80&w=800&auto=format&fit=crop', // War movie/Cinema
    excerpt: 'A nostalgic action comedy that tries too hard to recreate the magic of the original but finds its own footing.',
    content: '<p>Suniel Shetty returns, but this time the tone is different. Is it a tribute or a parody? The audience seems divided.</p>',
    featured: false,
  },
  {
    id: '27',
    title: 'The 15 Best Indian Films of 2025 (So Far)',
    category: Category.FILM,
    author: 'Team THR India',
    date: 'Jan 15, 2024',
    imageUrl: 'https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?q=80&w=800&auto=format&fit=crop', // Movie collage
    excerpt: 'Lovers, losers, vampires, serial killers... Indian cinema was a bag of thrills in the first quarter.',
    content: '<p>From the gritty streets of Mumbai noir to the lush landscapes of Malayalam drama, here is our definitive list.</p>',
    featured: false,
  },
  {
    id: '28',
    title: 'Sobhita Dhulipala On ‘Cheekati’ And Enjoying Working in Telugu Cinema',
    category: Category.FILM,
    author: 'Sruthi Ganapathy',
    date: 'Jan 21, 2024',
    imageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=800&auto=format&fit=crop', // Actress portrait
    excerpt: 'The actor will be returning to Telugu cinema with ‘Cheekati’, a Prime Video title produced by Suresh Productions.',
    content: '<p>She talks about breaking the mold, choosing scripts that challenge her, and why language is no barrier for good art.</p>',
    featured: false,
  },

  // --- EDUCATION & HISTORY ---
  {
    id: '29',
    title: 'How Indian Cities Are Using AI to Make Classrooms Smarter',
    category: Category.EDUCATION,
    author: 'Krystelle Dsouza',
    date: 'Jan 12, 2024',
    imageUrl: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=800&auto=format&fit=crop', // Classroom
    excerpt: 'From remote villages to smart cities, technology is bridging the gap in quality education.',
    content: '<p>We visit a school in Indore that uses facial recognition for attendance and AI for personalized curriculum delivery.</p>',
    featured: false,
  },
  {
    id: '30',
    title: 'Chandni Chowk to Dal Lake: A Walk Through India’s Iconic ‘Chor’ Bazaars',
    category: Category.HISTORY,
    author: 'History Buff',
    date: 'Jan 10, 2024',
    imageUrl: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?q=80&w=800&auto=format&fit=crop', // Old India
    excerpt: 'These markets are not just about stolen goods; they are repositories of antique history and forgotten tales.',
    content: '<p>The flea markets of India hold secrets of the Raj, the Mughals, and the post-independence era, if you know where to look.</p>',
    featured: false,
  },
  
  // --- EXISTING ARTICLES (Keeping a few for variety) ---
  {
    id: '3',
    title: 'Community Kitchen Feeds Thousands During Floods',
    category: Category.GOOD_INDIANS,
    author: 'Staff Writer',
    date: 'Oct 20, 2023',
    imageUrl: 'https://images.unsplash.com/photo-1593113598345-d7a57c9ea239?q=80&w=800&auto=format&fit=crop',
    excerpt: 'Ordinary citizens stepping up to become heroes in times of crisis.',
    content: '<p>When the waters rose in Chennai...</p>',
    featured: false,
  },
  {
    id: '4',
    title: 'Tech CEO Appointed to Lead Major Silicon Valley Firm',
    category: Category.GLOBAL_INDIANS,
    author: 'Rohan Jay',
    date: 'Oct 23, 2023',
    imageUrl: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=800&auto=format&fit=crop',
    excerpt: 'Another feather in the cap for the Indian diaspora as leadership roles expand globally.',
    content: '<p>In a move that surprises few industry watchers...</p>',
    featured: false,
  },
   {
    id: '12',
    title: 'Green Energy Revolution: Solar Parks Transforming Rajasthan',
    category: Category.NEWS,
    author: 'Priya Gupta',
    date: 'Oct 27, 2023',
    imageUrl: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=800&auto=format&fit=crop',
    excerpt: 'The desert state is becoming the battery of the nation with massive solar investments.',
    content: '<p>Acres of shimmering blue panels now cover the Thar desert...</p>',
    featured: false,
  },
  {
    id: '13',
    title: 'Economic Policy Shift Expected Next Quarter',
    category: Category.NEWS,
    author: 'Financial Bureau',
    date: 'Oct 19, 2023',
    imageUrl: 'https://images.unsplash.com/photo-1611974765218-badac447304b?q=80&w=800&auto=format&fit=crop',
    excerpt: 'Markets react cautiously to rumors of new trade regulations.',
    content: '<p>The Finance Ministry has hinted at a shift...</p>',
    featured: false,
  },
  {
    id: '15',
    title: 'New Literary Festival Announced for Jaipur',
    category: Category.LITERATURE,
    author: 'Meera Nair',
    date: 'Oct 22, 2023',
    imageUrl: 'https://images.unsplash.com/photo-1481627834827-b1a801903450?q=80&w=800&auto=format&fit=crop',
    excerpt: 'Book lovers rejoice as a new winter festival is added to the calendar.',
    content: '<p>Jaipur, already known as the Pink City...</p>',
    featured: false,
  }
];