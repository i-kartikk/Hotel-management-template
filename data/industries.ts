import { IndustryData } from '@/lib/types';

export const referenceLinks = {
  interior: 'https://pin.it/7iCFquQEk',
  hotel: 'https://pin.it/5dJPpGJ4Y',
  salon: 'https://pin.it/5NRDMvAgI',
  realEstate: 'https://pin.it/1dhrZZbfH',
};

export const industries: Record<string, IndustryData> = {
  salon: {
    slug:'salon', brand:'LUMIÈRE', descriptor:'Luxury Beauty Studio', title:'Beauty, Reimagined.', description:'A refined beauty experience shaped by quiet luxury, tactile details and highly personal service.', cta:'Book Appointment',
    theme:{bg:'#eee7dc',ink:'#211e1a',accent:'#a98b5c',muted:'#6f675e',dark:'#171514'},
    image:'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1800&q=85', secondaryImage:'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1200&q=80',
    stats:[{label:'Private suites',value:'06'},{label:'Beauty rituals',value:'18'},{label:'Years of craft',value:'12'}],
    highlights:['Private consultation','Color atelier','Bridal studio','Wellness rituals'],
    cards:[
      {title:'Signature Cut',meta:'Styling · 60 min',price:'₹1,500',image:'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=900&q=80'},
      {title:'Lumière Color',meta:'Color · 120 min',price:'₹3,500',image:'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=80'},
      {title:'Glass Skin Facial',meta:'Facial · 75 min',price:'₹2,200',image:'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=80'},
    ],
    sections:[{eyebrow:'The studio',title:'Beauty without the noise.',body:'Lumière pairs precise technique with a calm, editorial environment. Every appointment begins with a consultation and ends with a considered aftercare ritual.'},{eyebrow:'The ritual',title:'Small details. Visible difference.',body:'From warm towels and custom-blended color to private makeup sessions, the experience is designed to feel effortless from arrival to final touch.'}],
  },
  hotel: {
    slug:'hotel', brand:'AURELIA GRAND', descriptor:'Luxury Hotel', title:'Stay Somewhere Extraordinary.', description:'A cinematic hospitality experience built around architecture, stillness and discreet service.', cta:'Book Your Stay',
    theme:{bg:'#e7e0d5',ink:'#211e1a',accent:'#b49667',muted:'#756c62',dark:'#151312'},
    image:'https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=1800&q=85', secondaryImage:'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80',
    stats:[{label:'Suites',value:'84'},{label:'Restaurants',value:'03'},{label:'Concierge',value:'24/7'}],
    highlights:['Butler service','Infinity pool','Private dining','Airport transfer'],
    cards:[{title:'Deluxe King',meta:'42 m² · 2 guests',price:'₹14,500 / night',image:'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=900&q=80'},{title:'Executive Suite',meta:'68 m² · 2 guests',price:'₹22,500 / night',image:'https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=900&q=80'},{title:'Grand Suite',meta:'110 m² · 4 guests',price:'₹38,000 / night',image:'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80'}],
    sections:[{eyebrow:'The arrival',title:'An entrance worth remembering.',body:'Aurelia is designed as a sequence of calm spaces: stone, timber, warm light and views that reveal themselves slowly.'},{eyebrow:'The stay',title:'Luxury is the feeling of having nothing to solve.',body:'From breakfast in bed to a midnight concierge, every service is deliberately quiet, precise and personal.'}],
  },
  'real-estate': {
    slug:'real-estate', brand:'NOVA ESTATES', descriptor:'Private Property', title:'Spaces Worth Coming Home To.', description:'A premium property experience where architecture, location and investment value meet.', cta:'Explore Properties',
    theme:{bg:'#e6e5e1',ink:'#191b1c',accent:'#65776f',muted:'#6b6d6a',dark:'#111415'},
    image:'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=85', secondaryImage:'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80',
    stats:[{label:'Curated homes',value:'48'},{label:'Cities',value:'07'},{label:'Private viewings',value:'1:1'}],
    highlights:['Penthouses','Villas','Private residences','Commercial'],
    cards:[{title:'The Meridian Residence',meta:'Gurugram · 2,850 sq ft',price:'₹4.85 Cr',image:'https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=900&q=80'},{title:'Skyline Penthouse',meta:'Mumbai · 3,400 sq ft',price:'₹7.20 Cr',image:'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80'},{title:'Palm Court Villa',meta:'Goa · 4,200 sq ft',price:'₹5.60 Cr',image:'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=80'}],
    sections:[{eyebrow:'The portfolio',title:'Architecture with a point of view.',body:'Nova selects properties for the way they live today and the way they hold value tomorrow. Every listing is presented as an architectural story.'},{eyebrow:'The visit',title:'See the space before you make the decision.',body:'Immersive floor plans, day/night lighting and private viewing requests turn browsing into a considered property journey.'}],
  },
  interior: {
    slug:'interior', brand:'FORMA', descriptor:'Interior Architecture', title:'Spaces With a Point of View.', description:'An editorial interior studio built around materiality, proportion and the rituals of everyday life.', cta:'View Projects',
    theme:{bg:'#e8e1d7',ink:'#211f1b',accent:'#826b53',muted:'#726b63',dark:'#141311'},
    image:'https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=1800&q=85', secondaryImage:'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80',
    stats:[{label:'Projects',value:'32'},{label:'Material library',value:'240+'},{label:'Cities',value:'09'}],
    highlights:['Residential','Hospitality','Retail','Workplace'],
    cards:[{title:'Casa Verde',meta:'Residential · New Delhi',image:'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=80'},{title:'Monument House',meta:'Residential · Gurugram',image:'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80'},{title:'The Courtyard',meta:'Hospitality · Jaipur',image:'https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=900&q=80'}],
    sections:[{eyebrow:'The studio',title:'We design the atmosphere, not just the room.',body:'FORMA works from architecture outward: light, proportion, circulation, tactile surfaces and furniture are composed as one visual language.'},{eyebrow:'The material library',title:'Touch is part of the design.',body:'Switch finishes in the live room study and see how oak, marble, stone, plaster and textiles change the character of the space.'}],
  },
  cafe: {
    slug:'cafe', brand:'EMBER & BEAN', descriptor:'Specialty Coffee', title:'Coffee Worth Slowing Down For.', description:'A warm, editorial café identity built around specialty coffee, natural textures and good conversations.', cta:'View Menu',
    theme:{bg:'#e6d3c0',ink:'#241812',accent:'#744b37',muted:'#786356',dark:'#1a100c'},
    image:'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1800&q=85', secondaryImage:'https://images.unsplash.com/photo-1511081692775-05d0f180a065?auto=format&fit=crop&w=1200&q=80',
    stats:[{label:'Single origins',value:'07'},{label:'Daily bakes',value:'12'},{label:'Locations',value:'03'}],
    highlights:['Espresso bar','All-day breakfast','Fresh pastry','Private tables'],
    cards:[{title:'Flat White',meta:'Double espresso · silky milk',price:'₹210',image:'https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=900&q=80'},{title:'Almond Croissant',meta:'Buttery · baked daily',price:'₹190',image:'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80'},{title:'Basque Cheesecake',meta:'Caramelized · vanilla',price:'₹260',image:'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=900&q=80'}],
    sections:[{eyebrow:'The café',title:'A room designed to make time slower.',body:'Ember & Bean blends warm timber, natural stone and low, soft light with a coffee program that rewards curiosity.'},{eyebrow:'The menu',title:'Simple things, done properly.',body:'Single-origin espresso, seasonal pour-overs, fresh bakes and all-day plates make the menu feel familiar without becoming ordinary.'}],
  },
};
