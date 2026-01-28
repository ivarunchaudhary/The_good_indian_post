import { Article, Category } from './types';

export const INITIAL_ARTICLES: Article[] = [
  {
    id: '1',
    title: 'The Renaissance of Indian Textiles on the Global Stage',
    subtitle: 'How traditional weavers are finding new markets in Paris and Milan.',
    category: Category.CULTURE,
    author: 'Ananya Rao',
    date: 'Oct 24, 2023',
    imageUrl: 'https://picsum.photos/800/600?random=1',
    excerpt: 'Indian textiles have long been admired for their craftsmanship, but a new wave of designers is bringing them to high fashion.',
    content: `
      <p>The rhythmic clacking of looms has echoed through the villages of India for centuries. Today, that sound is resonating in the high-fashion corridors of Paris and Milan. A quiet revolution is underway as traditional Indian textiles—from the intricate Jamdani of Bengal to the robust Kanjeevaram of Tamil Nadu—find themselves reimagined for a global audience.</p>
      <p>Designers are no longer just exporting fabric; they are exporting a philosophy of sustainability and slow fashion that the world is desperate for. "It's not just about the cloth," says designer Ritu Kumar. "It's about the hands that made it."</p>
      <p>The global appreciation for handmade luxury is at an all-time high, and Indian artisans are uniquely positioned to meet this demand. However, challenges remain. Supply chain logistics and fair wages are critical issues that need addressing to ensure this renaissance benefits the weavers as much as the brands.</p>
    `,
    featured: true,
  },
  {
    id: '2',
    title: 'Tech CEO Appointed to Lead Major Silicon Valley Firm',
    category: Category.GLOBAL_INDIANS,
    author: 'Vikram Seth',
    date: 'Oct 23, 2023',
    imageUrl: 'https://picsum.photos/800/600?random=2',
    excerpt: 'Another feather in the cap for the Indian diaspora as leadership roles expand.',
    content: 'In a move that surprises few industry watchers, yet another major technology firm has appointed an Indian-origin CEO. This trend highlights the significant impact of the Indian education system and the adaptability of its diaspora.',
    featured: false,
  },
  {
    id: '3',
    title: 'New Literary Festival Announced for Jaipur',
    category: Category.LITERATURE,
    author: 'Meera Nair',
    date: 'Oct 22, 2023',
    imageUrl: 'https://picsum.photos/800/600?random=3',
    excerpt: 'Book lovers rejoice as a new winter festival is added to the calendar.',
    content: 'Jaipur, already known as the Pink City and a hub for literature, is adding another festival to its roster. Focusing specifically on vernacular literature, this event aims to bridge the gap between regional storytellers and international publishers.',
    featured: false,
  },
  {
    id: '4',
    title: 'Independent Film "Village Rockstars" Wins Hearts',
    category: Category.FILM,
    author: 'Rahul Desai',
    date: 'Oct 21, 2023',
    imageUrl: 'https://picsum.photos/800/600?random=4',
    excerpt: 'A touching story of dreams and music in rural Assam.',
    content: 'Cinema in India is often equated with Bollywood, but regional cinema continues to break boundaries. "Village Rockstars" is a testament to the power of storytelling over budget.',
    featured: false,
  },
  {
    id: '5',
    title: 'Community Kitchen Feeds Thousands During Floods',
    category: Category.GOOD_INDIANS,
    author: 'Staff Writer',
    date: 'Oct 20, 2023',
    imageUrl: 'https://picsum.photos/800/600?random=5',
    excerpt: 'Ordinary citizens stepping up to become heroes in times of crisis.',
    content: 'When the waters rose, so did the spirit of the city. A group of college students organized a makeshift kitchen that has now served over 10,000 meals to displaced families.',
    featured: true,
  },
  {
    id: '6',
    title: 'Economic Policy Shift Expected Next Quarter',
    category: Category.NEWS,
    author: 'Priya Gupta',
    date: 'Oct 19, 2023',
    imageUrl: 'https://picsum.photos/800/600?random=6',
    excerpt: 'Markets react cautiously to rumors of new trade regulations.',
    content: 'The Finance Ministry has hinted at a shift in import regulations aimed at boosting domestic manufacturing. Market analysts suggest this could have short-term volatility but long-term gains.',
    featured: false,
  }
];
