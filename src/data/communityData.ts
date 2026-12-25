export interface TribeMember {
  name: string;
  photo: string;
  descriptor: string;
  instagram?: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  /** What they do, in their own words or from their own profile. */
  role?: string;
  photo: string | null;
  /** Portrait crop (4:5). Square when false. */
  tall?: boolean;
  program: string;
}

export interface CommunityPerk {
  title: string;
  description: string;
  icon: string;
}

export interface CommunityStat {
  number: number;
  suffix: string;
  label: string;
}

export const tribeMembers: TribeMember[] = [
  { name: 'Chetan Choudhary', photo: '/images/alumni/chetan.png', descriptor: 'Independent Filmmaker', instagram: 'https://instagram.com/chetan' },
  { name: 'Devansh', photo: '/images/alumni/devansh.jpg', descriptor: 'Product Manager & Creator', instagram: 'https://instagram.com/devansh' },
  { name: 'Kiruba Shankar', photo: '/images/alumni/kiruba.jpg', descriptor: 'Content Creator', instagram: 'https://instagram.com/kiruba' },
  { name: 'Vishal Paul', photo: '/images/alumni/vishal.jpg', descriptor: 'Writer & Author', instagram: 'https://instagram.com/vishal' },
  { name: 'Karmal', photo: '/images/alumni/karmal.png', descriptor: 'Freelance Writer', instagram: 'https://instagram.com/karmal' },
  { name: 'Taj Mola', photo: '/images/people/person-1.png', descriptor: 'Filmmaker & Storyteller', instagram: 'https://instagram.com/tajmola' },
  { name: 'Shoaib', photo: '/images/people/person-2.png', descriptor: 'Science on Beats', instagram: 'https://instagram.com/shoaib' },
  { name: 'Anurag', photo: '/images/people/person-3.png', descriptor: 'Independent Filmmaker', instagram: 'https://instagram.com/anurag' },
  { name: 'Aanchal Chaturvedi', photo: '/images/people/person-4.png', descriptor: 'Content Creator', instagram: 'https://instagram.com/aanchal' },
  { name: 'Ashwin Venkatesh', photo: '/images/people/person-5.png', descriptor: 'Account Manager', instagram: 'https://instagram.com/ashwin' },
  { name: 'Freddy George', photo: '/images/people/person-6.png', descriptor: 'Podcaster', instagram: 'https://instagram.com/freddy' },
  { name: 'Ananya Ramprasad', photo: '/images/people/person-7.png', descriptor: 'Actor & Writer', instagram: 'https://instagram.com/ananya' },
  { name: 'Priya Sharma', photo: '/images/people/person-8.png', descriptor: 'Documentary Filmmaker', instagram: 'https://instagram.com/priya' },
  { name: 'Rohit Menon', photo: '/images/people/person-9.png', descriptor: 'Screenwriter', instagram: 'https://instagram.com/rohit' },
  { name: 'Nisha Kapoor', photo: '/images/people/person-1.png', descriptor: 'Brand Strategist', instagram: 'https://instagram.com/nisha' },
  { name: 'Arjun Das', photo: '/images/people/person-2.png', descriptor: 'Photographer', instagram: 'https://instagram.com/arjun' },
  { name: 'Meera Iyer', photo: '/images/people/person-3.png', descriptor: 'Creative Director', instagram: 'https://instagram.com/meera' },
  { name: 'Siddharth Rao', photo: '/images/people/person-4.png', descriptor: 'Founder & CEO', instagram: 'https://instagram.com/siddharth' },
  { name: 'Kavya Nair', photo: '/images/people/person-5.png', descriptor: 'Poet & Author', instagram: 'https://instagram.com/kavya' },
  { name: 'Vikram Joshi', photo: '/images/people/person-6.png', descriptor: 'Music Producer', instagram: 'https://instagram.com/vikram' },
];

// Real words from the "Wall of Love" feedback forms. Everyone here ticked the marketing consent box.
export const testimonials: Testimonial[] = [
  {
    quote: "The good news is that I made my first short film from beginning to end, the quality of which surprised everyone including me.",
    name: "Swati Jain",
    photo: "/images/testimonials/swati.jpg",
    tall: true,
    program: "Forge Filmmaking, Goa",
  },
  {
    quote: "The mentors were fantastic and constantly pushed us to step out of our comfort zones while always being open to answering questions and guiding us whenever needed.",
    name: "Sambit Bose",
    role: "Content creator",
    photo: "/images/testimonials/sambit.jpg",
    program: "Forge Creators, Goa",
  },
  {
    quote: "It gave me the space to mute the outside noise, collect my thoughts and break my inertia.",
    name: "Shweta Keshri",
    role: "Deputy Editor, India International Centre",
    photo: "/images/testimonials/shweta.jpg",
    tall: true,
    program: "Forge Writing, Sri Lanka",
  },
  {
    quote: "What I loved most was the community of builders who openly shared ideas, challenged each other, and celebrated every small win.",
    name: "Smitesh Panchal",
    role: "Director of Global Implementation",
    photo: "/images/testimonials/smitesh.jpg",
    tall: true,
    program: "AI Residency",
  },
  {
    quote: "If I ever get the chance, I would happily go back and relive it all again with those same 24 people.",
    name: "Honey Bharati",
    role: "UX designer",
    photo: "/images/testimonials/honey.jpg",
    program: "Forge Creators, Goa",
  },
  {
    quote: "From the batchmates we've made friends with, to the learnings we've acquired, it's all going to stay and add value to our lives till the end of time.",
    name: "Dushyant Chogle",
    role: "Senior Art Director, Leo Burnett",
    photo: "/images/testimonials/dushyant.jpg",
    program: "Forge Filmmaking, Goa",
  },
  {
    quote: "Six days, fresh perspectives, and memories to cherish for decades.",
    name: "Tushar Chatterji",
    photo: "/images/testimonials/tushar.jpg",
    tall: true,
    program: "Forge Writing, Sri Lanka",
  },
  {
    quote: "Thank you for introducing the filmmaker in me to myself. I shall forever cherish my time at the bootcamp!",
    name: "Chetana Priyanka Somavarapu",
    role: "Business owner",
    photo: "/images/testimonials/chetana.jpg",
    program: "Forge Filmmaking, Goa",
  },
  {
    quote: "The seven days I spent in the program were memorable and helped me gain clarity and confidence in creating content.",
    name: "Raghul Ravi",
    role: "Chef and cloud kitchen founder",
    photo: "/images/testimonials/raghul.jpg",
    tall: true,
    program: "Forge Creators, Goa",
  },
  {
    quote: "I was in two minds if a 6-day writer’s retreat was something I’d be able to survive but by the end, I wished it extended for 2 more days!",
    name: "Henna Shah",
    role: "Program marketer",
    photo: "/images/testimonials/henna.jpg",
    tall: true,
    program: "Forge Writing, Sri Lanka",
  },
  {
    quote: "I have walked back with more gratitude for life, love for stories of and as people, and a renewed vigor towards cinema.",
    name: "Asambhava Shubha",
    role: "Leads strategy at an academic institute",
    photo: "/images/testimonials/asambhava.jpg",
    tall: true,
    program: "Forge Filmmaking, Jaipur",
  },
  {
    quote: "It is a life changing experience, made me so much of self sufficient and productive in my work.",
    name: "Vinita Tanwani",
    role: "Entrepreneur, coach and author",
    photo: "/images/testimonials/vinita.jpg",
    program: "AI Residency",
  },
  {
    quote: "I loved the people I met and the stories got to experience from each one.",
    name: "Saranya Manivannan",
    role: "Builds products in healthcare",
    photo: "/images/testimonials/saranya.jpg",
    program: "Forge Writing, Sri Lanka",
  },
  {
    quote: "Forge gave me exactly what I was missing: clarity, direction, and the confidence to just start.",
    name: "Sagar Malik",
    role: "Senior business manager",
    photo: "/images/testimonials/sagar.jpg",
    program: "Forge Creators, Goa",
  },
  {
    quote: "Today just because of the Forge program I can say I am a film maker.",
    name: "Gagandeep Singh Bhatia",
    role: "HR manager",
    photo: "/images/testimonials/gagandeep.jpg",
    tall: true,
    program: "Forge Filmmaking, Jaipur",
  },
  {
    quote: "What I didn’t imagine happened. I managed to write synopsis for an entire web series of ten episodes, with well developed characters.",
    name: "Sudhir Narayana",
    photo: null,
    program: "Forge Writing, Shillong",
  },
  {
    quote: "I started the course as a Finance coach who was unsure of creating content and came out of the 7 days at Goa with a deep understanding of story telling, hooks and scripting for insta.",
    name: "Prashant Saraf",
    role: "Financial coach",
    photo: "/images/testimonials/prashant.jpg",
    tall: true,
    program: "Forge Creators, Goa",
  },
  {
    quote: "It honestly helped boost my confidence. I feel a lot freer when it comes to experimenting and exploring.",
    name: "Prachy Singh",
    photo: "/images/testimonials/prachy.jpg",
    tall: true,
    program: "Forge Filmmaking, Jaipur",
  },
  {
    quote: "Somewhere between reels and realisations, I found more clarity, more confidence, and a stronger creator voice.",
    name: "Sathimaa",
    photo: "/images/testimonials/sathimaa.jpg",
    tall: true,
    program: "Forge Creators, Goa",
  },
  {
    quote: "Fantastic experience I got my direction of life on what I want to become and that’s a Film Director.",
    name: "Dhruv Bhawsar",
    role: "Content creator",
    photo: "/images/testimonials/dhruv.jpg",
    program: "Forge Filmmaking, Jaipur",
  },
  {
    quote: "This cohort is like Hogwarts for writers! The location was enchanting, the mentors are like visionary sages!",
    name: "Abhinav Bainslay",
    role: "Building an ecommerce platform, writing a film",
    photo: "/images/testimonials/abhinav.jpg",
    program: "Forge Writing, Goa",
  },
  {
    quote: "As a full-time filmmaker, I must commend Forge for successfully condensing the intricate process of filmmaking, from ideation to final output, into just seven days.",
    name: "Dhanvignesh Aamuri",
    role: "Filmmaker",
    photo: "/images/testimonials/dhanvignesh.jpg",
    program: "Forge Filmmaking, Jaipur",
  },
  {
    quote: "I would love to be part of more and more retreats.",
    name: "Subhash",
    role: "Development Director",
    photo: "/images/testimonials/subhash.jpg",
    program: "Forge Writing, Goa",
  },
];

export const communityPerks: CommunityPerk[] = [
  {
    title: 'City & Edition-Based Groups',
    description: 'Stay connected with your batch through private groups that keep the conversations, collaborations, and friendships alive.',
    icon: 'users',
  },
  {
    title: 'City Meetups',
    description: 'Regular meetups in Mumbai, Delhi, Bangalore, and more. Because the best ideas happen over chai and conversation.',
    icon: 'map-pin',
  },
  {
    title: 'Weekly Community Workshops',
    description: 'Online sessions every week with fellow Forge alumni and mentors. Keep learning, keep creating, keep growing.',
    icon: 'video',
  },
  {
    title: 'Alumni Perks from Brand Partners',
    description: 'Exclusive discounts and early access from our partners. Gear, software, experiences, and more.',
    icon: 'gift',
  },
  {
    title: 'Collaborative Projects',
    description: 'Find your next co-creator from the Forge network. Films, podcasts, books. The best work happens together.',
    icon: 'sparkles',
  },
];

export const communityStats: CommunityStat[] = [
  { number: 800, suffix: '+', label: 'Community Members' },
  { number: 12, suffix: '', label: 'Countries Represented' },
  { number: 85, suffix: '+', label: 'Projects Launched' },
  { number: 48, suffix: '+', label: 'Editions Completed' },
];
