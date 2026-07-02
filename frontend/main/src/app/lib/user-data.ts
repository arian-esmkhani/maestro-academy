
import type { Course } from "./data";

export interface UserData {
  id: string;
  name: string;
  email: string;
  avatarId: string;
  bio: string;
  memberSince: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  interests: string[];
  completedCourses: CompletedCourse[];
  enrolledCourses: EnrolledCourse[];
  orders: Order[];
}

export interface CompletedCourse {
  id: number;
  title: string;
  description: string;
  completionDate: string;
  instructorName: string;
  imageId: string;
  instrument: string;
}

export interface EnrolledCourse extends Course {
  paymentStatus: 'paid' | 'unpaid';
  instructorName: string;
  instrument: string;
}


export interface Order {
  id: string;
  items: OrderItem[];
  orderStatus: 'pending' | 'delivered' | 'ready for pickup';
  paymentStatus: 'paid' | 'unpaid';
  paymentMethod: 'online' | 'in-person';
}

export interface OrderItem {
  product: Product;
  quantity: number;
}

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  imageId: string;
  imageUrl?: string;
}

export const userData: UserData = {
  id: '1',
  name: 'Alex Doe',
  email: 'alex.doe@example.com',
  avatarId: 'testimonial2',
  bio: 'Music enthusiast and lifelong learner. Exploring the world of classical and jazz guitar.',
  memberSince: '2023-01-15',
  level: 'intermediate',
  interests: ['Jazz', 'Music Theory', 'Classical Guitar', 'Composition'],
  completedCourses: [
    {
      id: 402,
      title: 'Rock Guitar Riffs',
      description: 'Master the basics of jazz chords and improvisation.',
      completionDate: '2023-05-20',
      instructorName: 'Django Reinhardt Jr.',
      imageId: 'courseGuitarRock',
      instrument: 'Guitar',
    },
    {
      id: 202,
      title: 'Jazz Piano Fundamentals',
      description: 'Dive deep into complex harmonies and compositional techniques.',
      completionDate: '2023-08-15',
      instructorName: 'Bartholomew Pescado',
      imageId: 'coursePianoJazz',
      instrument: 'Piano',
    },
    {
      id: 101,
      title: 'Violin for Beginners',
      description: 'Perfect your classical guitar technique with advanced pieces.',
      completionDate: '2024-01-10',
      instructorName: 'Eleonora Vivaldi',
      imageId: 'courseViolinBeginner',
      instrument: 'Violin',
    },
    {
      id: 601,
      title: 'Electronic Music Production',
      description: 'Learn the basics of music production with Ableton Live.',
      completionDate: '2023-11-12',
      instructorName: 'Aphex Twin Jr.',
      imageId: 'courseElectronic',
      instrument: 'DAW',
    },
    {
      id: 401,
      title: 'Classical Guitar Mastery',
      description: 'Advanced techniques for the classical guitarist.',
      completionDate: '2022-12-01',
      instructorName: 'Andrés Segovia II',
      imageId: 'courseGuitarClassical',
      instrument: 'Guitar',
    },
    {
      id: 302,
      title: 'Advanced Vocal Phrasing',
      description: 'Master the art of vocal expression and phrasing.',
      completionDate: '2024-02-20',
      instructorName: 'Seraphina Monroe',
      imageId: 'courseVocal101',
      instrument: 'Vocals',
    }
  ],
  enrolledCourses: [
    {
      id: 501,
      title: 'Cello Fundamentals',
      description: 'Discover the deep, soulful sound of the cello. This course introduces you to proper posture, bowing techniques, and the fundamentals of cello playing, setting a strong foundation for your musical growth.',
      schedule: 'Tuesdays, 5:00 PM - 6:00 PM',
      weeklyPlan: 'Bowing techniques, posture, and basic pieces.',
      price: '$230/term',
      termStart: 'Sep 1, 2024',
      termEnd: 'Dec 15, 2024',
      imageId: 'courseCello',
      level: 'Beginner',
      paymentStatus: 'paid',
      instructorName: "Celeste O'Connor",
      instrument: 'Cello'
    },
     {
      id: 301,
      title: 'Vocal Training 101',
      description: 'Unlock the power of your voice! This course focuses on foundational techniques such as proper breathing, pitch control, and developing your vocal range. You will learn to sing with confidence and expression.',
      schedule: 'Saturdays, 11:00 AM - 12:00 PM',
      weeklyPlan: 'Breathing exercises, pitch control, and song practice.',
      price: '$220/term',
      termStart: 'Sep 1, 2024',
      termEnd: 'Dec 15, 2024',
      imageId: 'courseVocal101',
      level: 'Beginner',
      paymentStatus: 'paid',
      instructorName: 'Seraphina Monroe',
      instrument: 'Vocals'
    },
  ],
  orders: [
    {
      id: 'o1',
      items: [
        { product: { id: 8, name: 'Hanon: The Virtuoso Pianist', description: 'A classic collection of 60 exercises to develop speed, precision, and agility on the piano.', price: 30, imageId: 'bookPiano' }, quantity: 1 },
      ],
      orderStatus: 'delivered',
      paymentStatus: 'paid',
      paymentMethod: 'online',
    },
    {
      id: 'o2',
      items: [
        { product: { id: 5, name: 'Martin D-28 Acoustic Guitar', description: 'The legendary Martin D-28. The benchmark for acoustic tone, favored by artists for decades.', price: 1500, imageId: 'saleAcoustic' }, quantity: 1 },
        { product: { id: 7, name: 'The Guitar Grimoire', description: 'The ultimate encyclopedia of scales, chords, and arpeggios for the serious guitarist.', price: 40, imageId: 'bookGuitar' }, quantity: 1 },
      ],
      orderStatus: 'ready for pickup',
      paymentStatus: 'paid',
      paymentMethod: 'online',
    },
    {
      id: 'o3',
      items: [
        { product: { id: 2, name: 'Yamaha U1 Upright Piano', description: 'The world-renowned Yamaha U1 sets the standard for upright pianos. A lifetime investment in musical excellence.', price: 4500, imageId: 'salePiano' }, quantity: 1 },
      ],
      orderStatus: 'pending',
      paymentStatus: 'unpaid',
      paymentMethod: 'in-person',
    },
    {
      id: 'o4',
      items: [
        { product: { id: 10, name: 'Fender Stratocaster', description: 'Classic electric guitar with a versatile sound.', price: 1200, imageId: 'saleElectric' }, quantity: 1 },
        { product: { id: 11, name: 'Guitar Picks (12-pack)', description: 'Medium gauge picks for all playing styles.', price: 5, imageId: 'accessoryPicks' }, quantity: 2 },
      ],
      orderStatus: 'delivered',
      paymentStatus: 'paid',
      paymentMethod: 'online',
    },
    {
      id: 'o5',
      items: [
        { product: { id: 6, name: 'Roland FP-30X Digital Piano', description: 'A portable digital piano with authentic feel and sound.', price: 750, imageId: 'saleDigitalPiano' }, quantity: 1 }
      ],
      orderStatus: 'pending',
      paymentStatus: 'unpaid',
      paymentMethod: 'online',
    },
    {
      id: 'o6',
      items: [
        { product: { id: 9, name: 'The Real Book - Volume I', description: 'The best-selling jazz book of all time. A must-have for any jazz musician.', price: 35, imageId: 'bookJazz' }, quantity: 1 },
        { product: { id: 12, name: 'Violin Rosin', description: 'High-quality rosin for a smooth and clear tone on your violin.', price: 15, imageId: 'accessoryRosin' }, quantity: 1 }
      ],
      orderStatus: 'ready for pickup',
      paymentStatus: 'paid',
      paymentMethod: 'in-person',
    }
  ],
};