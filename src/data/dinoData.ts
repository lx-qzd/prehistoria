import type { Dinosaur } from '../types/Dinosaur';

export const dinosaurs: Dinosaur[] = [
  {
    id: 1,
    name: 'Tyrannosaurus Rex',
    diet: 'Carnivore',
    period: 'Cretaceous',
    description: 'The king of dinosaurs, T-Rex was one of the largest carnivorous dinosaurs ever to roam the Earth. With powerful jaws and a fearsome reputation, it was the apex predator of its time.',
    image: 'https://images.unsplash.com/photo-1606856110002-d0991ce78249?w=800&q=80',
    length: '40 feet (12 meters)',
  },
  {
    id: 2,
    name: 'Triceratops',
    diet: 'Herbivore',
    period: 'Cretaceous',
    description: 'A massive herbivore with three distinctive horns and a large bony frill on its head. Triceratops was one of the most well-known dinosaurs and likely used its horns for defense against predators.',
    image: 'https://images.unsplash.com/photo-1595433707802-6b2626ef1c91?w=800&q=80',
    length: '30 feet (9 meters)',
  },
  {
    id: 3,
    name: 'Brachiosaurus',
    diet: 'Herbivore',
    period: 'Jurassic',
    description: 'One of the largest land animals to ever exist, Brachiosaurus was a colossal sauropod that reached heights of up to 50 feet. It used its extremely long neck to browse vegetation high above the ground.',
    image: 'https://images.unsplash.com/photo-1618331379026-2b1cd86e5f0e?w=800&q=80',
    length: '85 feet (26 meters)',
  },
];
