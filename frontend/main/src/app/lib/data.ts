
export type Course = {
  id: number;
  title: string;
  description: string;
  schedule: string;
  weeklyPlan: string;
  price: string;
  termStart: string;
  termEnd: string;
  imageId: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
}

export type Instructor = {
  id: number;
  name: string;
  instrument: string;
  description: string;
  imageId: string;
  courses: Course[];
}

export type Product = {
  id: number;
  name: string;
  price: number;
  imageId: string;
  type: 'instrument' | 'book';
  category: string;
  imageUrl?: string;
  imageHint?: string;
  description?: string;
};

export const instructors: Instructor[] = [
  {
    id: 1,
    name: 'Eleonora Vivaldi',
    instrument: 'Violin',
    description: 'Virtuoso violinist with 20 years of teaching experience. Trained at Juilliard.',
    imageId: 'instructor1',
    courses: [
      { id: 101, title: 'Violin for Beginners', description: 'This course is the perfect starting point for anyone wanting to learn the violin. We cover all the fundamentals, from holding the instrument and bow correctly to playing your first scales and simple, beautiful melodies. No prior experience needed!', schedule: 'Mondays, 4:00 PM - 5:00 PM', weeklyPlan: 'Week 1-4: Basics, Week 5-8: Simple Melodies', price: '$200/term', termStart: 'Sep 1, 2024', termEnd: 'Dec 15, 2024', imageId: 'courseViolinBeginner', level: 'Beginner' },
      { id: 102, title: 'Intermediate Violin', description: 'Take your violin skills to the next level. This course focuses on developing your technique, intonation, and expressive playing through a repertoire of classical and contemporary pieces. Suitable for students with 1-2 years of experience.', schedule: 'Wednesdays, 5:00 PM - 6:00 PM', weeklyPlan: 'Focus on technique and expression.', price: '$250/term', termStart: 'Sep 1, 2024', termEnd: 'Dec 15, 2024', imageId: 'courseViolinIntermediate', level: 'Intermediate' },
    ]
  },
  {
    id: 2,
    name: 'Bartholomew Pescado',
    instrument: 'Piano',
    description: 'Master pianist specializing in classical and jazz. A patient and inspiring mentor.',
    imageId: 'instructor2',
    courses: [
      { id: 201, title: 'Introduction to Piano', description: 'Start your musical journey with the most versatile instrument. This course covers basic music theory, reading sheet music, and playing simple songs with both hands. It is designed for absolute beginners.', schedule: 'Tuesdays, 3:00 PM - 4:00 PM', weeklyPlan: 'Learning scales and basic chords.', price: '$180/term', termStart: 'Sep 1, 2024', termEnd: 'Dec 15, 2024', imageId: 'coursePianoBeginner', level: 'Beginner' },
      { id: 202, title: 'Jazz Piano Fundamentals', description: 'Dive into the rich world of jazz piano. This popular course explores swing rhythms, blues scales, improvisation, and classic jazz standards. A must for any aspiring jazz musician.', schedule: 'Fridays, 6:00 PM - 7:00 PM', weeklyPlan: 'Swing rhythms, blues scales, and standards.', price: '$280/term', termStart: 'Sep 1, 2024', termEnd: 'Dec 15, 2024', imageId: 'coursePianoJazz', level: 'Intermediate' },
    ]
  },
  {
    id: 3,
    name: 'Seraphina Monroe',
    instrument: 'Vocals',
    description: 'Award-winning vocalist with a passion for helping students find their unique voice.',
    imageId: 'instructor3',
    courses: [
      { id: 301, title: 'Vocal Training 101', description: 'Unlock the power of your voice! This course focuses on foundational techniques such as proper breathing, pitch control, and developing your vocal range. You will learn to sing with confidence and expression.', schedule: 'Saturdays, 11:00 AM - 12:00 PM', weeklyPlan: 'Breathing exercises, pitch control, and song practice.', price: '$220/term', termStart: 'Sep 1, 2024', termEnd: 'Dec 15, 2024', imageId: 'courseVocal101', level: 'Beginner' },
    ]
  },
  {
    id: 4,
    name: 'Django Reinhardt Jr.',
    instrument: 'Guitar',
    description: 'Expert in acoustic and electric guitar, from blues to rock.',
    imageId: 'instructor4',
    courses: [
       { id: 401, title: 'Acoustic Guitar Basics', description: 'Learn to play your favorite songs on the acoustic guitar. This course covers essential chords, strumming patterns, and fingerpicking techniques. Perfect for campfire singalongs!', schedule: 'Thursdays, 7:00 PM - 8:00 PM', weeklyPlan: 'From basic chords to your first song.', price: '$190/term', termStart: 'Sep 1, 2024', termEnd: 'Dec 15, 2024', imageId: 'courseGuitarAcoustic', level: 'Beginner' },
       { id: 402, title: 'Rock Guitar Riffs', description: 'Unleash your inner rock star! This high-energy course teaches you how to play iconic riffs from legendary bands. You will master power chords, bending, and basic soloing techniques.', schedule: 'Mondays, 8:00 PM - 9:00 PM', weeklyPlan: 'Power chords, soloing techniques, and famous riffs.', price: '$260/term', termStart: 'Sep 1, 2024', termEnd: 'Dec 15, 2024', imageId: 'courseGuitarRock', level: 'Intermediate' },
    ]
  },
  {
    id: 5,
    name: 'Celeste O\'Connor',
    instrument: 'Cello',
    description: 'Principal cellist of the city orchestra, bringing professional insight to every lesson.',
    imageId: 'instructor5',
    courses: [
       { id: 501, title: 'Cello Fundamentals', description: 'Discover the deep, soulful sound of the cello. This course introduces you to proper posture, bowing techniques, and the fundamentals of cello playing, setting a strong foundation for your musical growth.', schedule: 'Tuesdays, 5:00 PM - 6:00 PM', weeklyPlan: 'Bowing techniques, posture, and basic pieces.', price: '$230/term', termStart: 'Sep 1, 2024', termEnd: 'Dec 15, 2024', imageId: 'courseCello', level: 'Beginner' },
    ]
  },
];

export const trendingCourses: Course[] = [
  instructors[1].courses[1], // Jazz Piano Fundamentals
  instructors[3].courses[1], // Rock Guitar Riffs
  instructors[0].courses[0], // Violin for Beginners
  instructors[2].courses[0], // Vocal Training 101
];

export const instrumentCategories = [
  { id: 1, name: 'Strings', icon: 'Violin', imageId: 'categoryStrings', instructorIds: [1, 5] },
  { id: 2, name: 'Piano', icon: 'Piano', imageId: 'categoryPiano', instructorIds: [2] },
  { id: 3, name: 'Guitar', icon: 'Guitar', imageId: 'categoryGuitar', instructorIds: [4] },
  { id: 4, name: 'Percussion', icon: 'Percussion', imageId: 'categoryPercussion', instructorIds: [] },
  { id: 5, name: 'Woodwind', icon: 'Woodwind', imageId: 'categoryWoodwind', instructorIds: [] },
  { id: 6, name: 'Brass', icon: 'Brass', imageId: 'categoryBrass', instructorIds: [] },
  { id: 7, name: 'Vocals', icon: 'Vocals', imageId: 'categoryVocals', instructorIds: [3] },
];

export const products: Product[] = [
  { id: 1, name: 'Stradivarius Replica Violin', price: 1200, imageId: 'saleViolin', type: 'instrument', category: 'Strings', description: 'A stunning replica of a classic Stradivarius, offering a rich, powerful tone. Perfect for the advancing student.' },
  { id: 2, name: 'Yamaha U1 Upright Piano', price: 4500, imageId: 'salePiano', type: 'instrument', category: 'Piano', description: 'The world-renowned Yamaha U1 sets the standard for upright pianos. A lifetime investment in musical excellence.' },
  { id: 3, name: 'Fender Stratocaster', price: 850, imageId: 'saleGuitar', type: 'instrument', category: 'Guitar', description: 'The iconic Fender Stratocaster. Versatile, stylish, and ready to rock. Suitable for all genres from blues to metal.' },
  { id: 4, name: 'Pearl Roadshow Drum Kit', price: 950, imageId: 'saleDrums', type: 'instrument', category: 'Percussion', description: 'A complete 5-piece drum kit for the aspiring drummer. Includes cymbals and hardware.' },
  { id: 5, name: 'Martin D-28 Acoustic Guitar', price: 1500, imageId: 'saleAcoustic', type: 'instrument', category: 'Guitar', description: 'The legendary Martin D-28. The benchmark for acoustic tone, favored by artists for decades.' },
  { id: 6, name: 'Music Theory for Dummies', price: 25, imageId: 'bookTheory', type: 'book', category: 'Theory', description: 'A comprehensive and easy-to-understand guide to the fundamentals of music theory.' },
  { id: 7, name: 'The Guitar Grimoire', price: 40, imageId: 'bookGuitar', type: 'book', category: 'Guitar', description: 'The ultimate encyclopedia of scales, chords, and arpeggios for the serious guitarist.' },
  { id: 8, name: 'Hanon: The Virtuoso Pianist', price: 30, imageId: 'bookPiano', type: 'book', category: 'Piano', description: 'A classic collection of 60 exercises to develop speed, precision, and agility on the piano.' },
  { id: 9, name: 'The Contemporary Singer', price: 35, imageId: 'bookVocal', type: 'book', category: 'Vocal', description: 'Modern techniques for the pop, rock, and jazz vocalist. Includes exercises and warm-ups.' },
  { id: 10, name: 'Rhythm and Meter Patterns', price: 28, imageId: 'bookRhythm', type: 'book', category: 'Theory', description: 'Master complex rhythms with this systematic approach to sight-reading and rhythmic training.' },
  { id: 11, name: 'Gibson Les Paul Standard', price: 2500, imageId: 'saleGuitar2', type: 'instrument', category: 'Guitar', description: 'The legendary Gibson Les Paul. A rock and roll icon with a powerful, sustained tone.' },
  { id: 12, name: 'Eastman VC100 Cello', price: 1800, imageId: 'saleCello', type: 'instrument', category: 'Strings', description: 'An excellent intermediate cello, known for its warm tone and responsiveness. Includes bow and case.' },
  { id: 13, name: 'Yamaha YFL-222 Student Flute', price: 300, imageId: 'saleFlute', type: 'instrument', category: 'Woodwind', description: 'A top recommendation for beginner flutists. Known for its durability and ease of play.' },
  { id: 14, name: 'Bach TR300H2 Student Trumpet', price: 450, imageId: 'saleTrumpet', type: 'instrument', category: 'Brass', description: 'A high-quality student trumpet from a legendary brand. Produces a clear, vibrant sound.' },
  { id: 15, name: 'Advanced Vocal Technique', price: 45, imageId: 'bookVocal2', type: 'book', category: 'Vocal', description: 'Explore advanced concepts like belting, vocal distortion, and ornamentation for the professional singer.' },
];

export const testimonials = [
  { id: 1, name: 'Amelia', quote: 'Harmonia Hub transformed my playing. The instructors are world-class!', imageId: 'testimonial1' },
  { id: 2, name: 'David', quote: 'I finally understand music theory. The AI chat is surprisingly helpful for quick questions.', imageId: 'testimonial2' },
  { id: 3, name: 'Chen', quote: 'A wonderful and supportive community. I\'ve made so much progress on the piano.', imageId: 'testimonial3' },
  { id: 4, name: 'Isabella', quote: 'The best place to start your musical journey. Highly recommended!', imageId: 'testimonial4' },
];