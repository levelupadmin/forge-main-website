export interface CommunityMember {
  name: string;
  designation: string;
  socialType?: 'instagram' | 'youtube';
  socialUrl?: string;
  photo: string | null;
}

// Rows mix younger and established alumni on purpose.
export const communityRow1: CommunityMember[] = [
  { name: 'Dr Gopichand Katragadda', designation: 'CEO, Myelin Foundry. Former Group CTO, Tata Sons', photo: '/images/community/gopichand-katragadda.jpg' },
  { name: 'Mohit Balchandani', designation: 'Founder and CEO, Bling Ping Motion Pictures', photo: '/images/community/mohit-balchandani.jpg' },
  { name: 'Gurmeet Sangha Rai', designation: 'Conservation architect. Founder, CRCI', photo: '/images/community/gurmeet-sangha-rai.jpg' },
  { name: 'Vedika Almal', designation: 'Director, Vedika Metals', photo: '/images/community/vedika-almal.jpg' },
  { name: 'Ruhani Duggal', designation: 'Director, Minar Group. Founder, Vilasa Luxury Travel', photo: '/images/community/ruhani-duggal.jpg' },
  { name: 'Saket Toshniwal', designation: 'Co-founder and CEO, 2care.ai', socialType: 'instagram', socialUrl: 'https://instagram.com/Growwithsaket', photo: '/images/community/saket-toshniwal.jpg' },
  { name: 'Bobby Pawar', designation: 'Former Chairman and CCO, Havas Group India', photo: '/images/community/bobby-pawar.jpg' },
  { name: 'Malaya Bakshi', designation: 'Founder, O5IVE, Gujarati music label', photo: '/images/community/malaya-bakshi.jpg' },
  { name: 'Samya Gupta', designation: 'Data and technology lawyer, American Express', socialType: 'instagram', socialUrl: 'https://instagram.com/Samya.captured.stories', photo: '/images/community/samya-gupta-new.jpg' },
  { name: 'Sameer Gupte', designation: 'Former MD and CEO, NSDL Database Management', photo: '/images/community/sameer-gupte.jpg' },
  { name: 'Maadhav Veer Singh', designation: 'Founder and CEO, Burger Brewery', photo: '/images/community/maadhav-veer-singh.jpg' },
  { name: 'Karan Sejwal', designation: 'Founder, Bread Jam Productions', photo: '/images/community/karan-sejwal.jpg' },
  { name: 'Jalpa Sonchhatra', designation: 'Partner, EY India', photo: '/images/community/jalpa-sonchhatra.jpg' },
  { name: 'Apoorav Vyas', designation: 'Ecosystem and growth, Hashed Emergent', photo: '/images/community/apoorav-vyas.jpg' },
  { name: 'Dr Anil Lamba', designation: 'Author, Romancing the Balance Sheet', photo: '/images/community/anil-lamba.jpg' },
  { name: 'Pranjal Vashisht', designation: 'Content creator', photo: '/images/community/pranjal-vashisht.jpg' },
  { name: 'Iqbal Singh Cheema', designation: 'Managing Director, Punjab Film City', socialType: 'instagram', socialUrl: 'https://instagram.com/Iqbal.cheema', photo: '/images/community/iqbal-cheema.jpg' },
  { name: 'Kanan Bahl', designation: 'Founder, Fingrowth Media', photo: '/images/community/kanan-bahl.jpg' },
  { name: 'Shreya Shetty', designation: 'Founder and CEO, Shloka Solutions', photo: '/images/community/shreya-shetty.jpg' },
  { name: 'Govind Rai', designation: 'Co-founder and CEO, Insomniacs', photo: '/images/community/govind-rai.jpg' },
  { name: 'Srikanth Kandragula', designation: 'Telugu film producer', socialType: 'instagram', socialUrl: 'https://instagram.com/Srikanthkandragula.sk', photo: '/images/community/srikanth-kandragula.png' },
  { name: 'Vijay Jacob Parakkal', designation: 'Managing Partner, East and South, VML', photo: '/images/community/vijay-jacob-parakkal.jpg' },
  { name: 'Sambit Bose', designation: 'Content creator', photo: '/images/community/sambit-bose.jpg' },
  { name: 'Kiruba Shankar', designation: 'Founder, Vaksana Farms. Author', photo: '/images/community/kiruba-shankar.jpg' },
  { name: 'Naveen Nagdaune', designation: 'YouTuber', socialType: 'youtube', socialUrl: 'https://www.youtube.com/@NaveenNagdauneVlogs', photo: '/images/community/naveen-nagdaune.jpg' },
];

export const communityRow2: CommunityMember[] = [
  { name: 'Dr Sanjay Arora', designation: 'Founder, Suburban Diagnostics', photo: '/images/community/sanjay-arora.jpg' },
  { name: 'Vyjayanti Adiga', designation: 'Director of Marketing, Paakashala', photo: '/images/community/vyjayanti-adiga.jpg' },
  { name: 'Vishal Pandya', designation: 'Co-founder, Chairman and MD, REConnect Energy', photo: '/images/community/vishal-pandya.jpg' },
  { name: 'Praveen Vats', designation: 'Founder and CEO, Presentation People', photo: '/images/community/praveen-vats.jpg' },
  { name: 'Pradeep Tyson', designation: 'Magician, Bangalore', photo: '/images/community/pradeep-tyson.jpg' },
  { name: 'Kasturi Ghosh', designation: 'Head of People Analytics and Experience, Nestlé', photo: '/images/community/kasturi-ghosh.jpg' },
  { name: 'Aravind Suresh', designation: 'Venture Capitalist', socialType: 'instagram', socialUrl: 'https://instagram.com/aravind_suresh', photo: '/images/community/aravind-suresh.jpg' },
  { name: 'Dr Swamy Kocherlakota', designation: 'Technology leader, Zscaler. Former CIO, S&P Global', photo: '/images/community/swamy-kocherlakota.jpg' },
  { name: 'Aarya Jain', designation: 'Director, Naprod Life Sciences', photo: '/images/community/aarya-jain.jpg' },
  { name: 'Pallavi Pratap', designation: 'Advocate-on-Record, Supreme Court', photo: '/images/community/pallavi-pratap.jpg' },
  { name: 'Sheikh Mairajul Haque', designation: 'Co-founder, AcreRise', photo: '/images/community/sheikh-mairajul-haque.jpg' },
  { name: 'Siddhartha Bhowmik', designation: 'Fashion Entrepreneur', socialType: 'instagram', socialUrl: 'https://www.instagram.com/sid_bhowmik', photo: '/images/community/siddhartha-bhowmik.jpg' },
  { name: 'Manish Saksena', designation: 'Business Lead, Aadyam Handwoven, Aditya Birla Group', photo: '/images/community/manish-saksena.jpg' },
  { name: 'Vanmathi Velmurugan', designation: 'Founder, Coconut Sugar Company', socialType: 'instagram', socialUrl: 'https://www.instagram.com/vanmathi_velmurugan/', photo: '/images/community/vanmathi-velmurugan.jpg' },
  { name: 'Tuhin Kalia', designation: 'Ex-Creative Head, Communications, CoinDCX', socialType: 'instagram', socialUrl: 'https://instagram.com/tuhinkalyas', photo: '/images/community/tuhin-kalia.jpg' },
  { name: 'John Giftah', designation: 'Aerospace engineer, author and speaker', photo: '/images/community/john-giftah.jpg' },
  { name: 'Harish Acharekar', designation: 'Sommelier. Founder, TrainWise', photo: '/images/community/harish-acharekar.jpg' },
  { name: 'Himanshu Tiwari', designation: 'Founder, AutoVelocity AI', photo: '/images/community/himanshu-tiwari.jpg' },
  { name: 'Vaanan Kannan', designation: 'Partner, Sri Mappillai Vinayagar', photo: '/images/community/vaanan-kannan.jpg' },
  { name: 'Nizamudheen V', designation: 'Founder and CEO, Toolyt', photo: '/images/community/nizamudheen-v.jpg' },
  { name: 'Shoaib Mustaque', designation: 'Content Creator', socialType: 'instagram', socialUrl: 'https://instagram.com/scienceonbeats', photo: '/images/community/shoaib-mustaque.jpg' },
  { name: 'Dr Lingaraj Nath', designation: 'Interventional cardiologist, Manipal Hospital, Bhubaneswar', photo: '/images/community/lingaraj-nath.jpg' },
  { name: 'Akash Deep Choudhary', designation: 'Co-founder, Enout', photo: '/images/community/akash-deep-choudhary.jpg' },
  { name: 'Lt Col Vineet Kumar', designation: 'Army veteran. Author, Mayan Routes Indian Roots', photo: '/images/community/vineet-kumar.jpg' },
  { name: 'Dhruv Bhawsar', designation: 'Content Creator', socialType: 'instagram', socialUrl: 'https://instagram.com/dhruv__bhawsar', photo: '/images/community/dhruv-bhawsar.png' },
];
