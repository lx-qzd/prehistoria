export interface Dinosaur {
    id: number;
    name: string;
    diet: 'Herbivore' | 'Carnivore' | 'Omnivore';
    period: 'Triassic' | 'Jurassic' | 'Cretaceous';
    description: string;
    image: string; // We will use high-quality Unsplash URLs
    length: string;
}