export type PetSpecies = "dog" | "cat" | "bird" | "other";
export type PetStatus = "lost" | "found";

export interface Pet {
  id: string;
  name: string;
  species: PetSpecies;
  breed: string;
  color: string;
  age: string;
  description: string;
  status: PetStatus;
  imageUrls: string[];
  location: string;
  city: string;
  date: string;
  reporterId: string;
  reporterName: string;
  contactPhone?: string;
  createdAt: string;
  updatedAt: string;
}
