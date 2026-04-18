import type { PetRepository } from "@/domain/ports/out/PetRepository";
import type { Pet } from "@/domain/entities/Pet";
import type { PaginatedPets, PetFilters } from "@/domain/ports/in/PetPort";
import type { CreateReportInput, UpdateReportInput } from "@/domain/entities/Report";

const MOCK_PETS: Pet[] = [
  {
    id: "1",
    name: "Luna",
    species: "cat",
    breed: "Siames",
    color: "Crema",
    age: "2 anos",
    description: "Se perdio cerca del parque de la 93. Tiene un collar azul con cascabel. Es muy timida con desconocidos pero responde a su nombre.",
    status: "lost",
    imageUrls: [
      "https://images.unsplash.com/photo-1574158622682-e40e69881006?w=400",
      "https://images.unsplash.com/photo-1526336024174-e58f5cdd8e13?w=400",
    ],
    location: "Chapinero",
    city: "Bogota",
    date: "2026-02-24",
    reporterId: "user-1",
    reporterName: "Juan Perez",
    contactPhone: "+57 300 123 4567",
    createdAt: new Date(Date.now() - 2 * 3600000).toISOString(),
    updatedAt: new Date(Date.now() - 2 * 3600000).toISOString(),
  },
  {
    id: "2",
    name: "Max",
    species: "dog",
    breed: "Golden Retriever",
    color: "Dorado",
    age: "4 anos",
    description: "Encontrado en el parque El Virrey sin collar. Muy amigable, bien cuidado. Buscamos a su dueno.",
    status: "found",
    imageUrls: [
      "https://images.unsplash.com/photo-1552053831-71594a27632d?w=400",
      "https://images.unsplash.com/photo-1612774412771-005ed8e861d2?w=400",
    ],
    location: "El Virrey",
    city: "Bogota",
    date: "2026-02-23",
    reporterId: "user-2",
    reporterName: "Maria Lopez",
    createdAt: new Date(Date.now() - 24 * 3600000).toISOString(),
    updatedAt: new Date(Date.now() - 24 * 3600000).toISOString(),
  },
  {
    id: "3",
    name: "Rocky",
    species: "dog",
    breed: "Bulldog Frances",
    color: "Blanco y negro",
    age: "1 ano",
    description: "Se escapo durante una caminata por el barrio. Lleva arnes rojo. Es muy jugueton.",
    status: "lost",
    imageUrls: [
      "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=400",
      "https://images.unsplash.com/photo-1598133894008-61f7fdb8cc3a?w=400",
    ],
    location: "Laureles",
    city: "Medellin",
    date: "2026-02-22",
    reporterId: "user-3",
    reporterName: "Pedro Rodriguez",
    contactPhone: "+57 311 987 6543",
    createdAt: new Date(Date.now() - 3 * 24 * 3600000).toISOString(),
    updatedAt: new Date(Date.now() - 3 * 24 * 3600000).toISOString(),
  },
  {
    id: "4",
    name: "Mimi",
    species: "cat",
    breed: "Persa",
    color: "Gris",
    age: "3 anos",
    description: "Encontrada en la calle, parece domestica. Tiene ojos verdes y pelaje largo.",
    status: "found",
    imageUrls: [
      "https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=400",
      "https://images.unsplash.com/photo-1495360010541-f48722b34f7d?w=400",
    ],
    location: "Poblado",
    city: "Medellin",
    date: "2026-02-25",
    reporterId: "user-4",
    reporterName: "Ana Martinez",
    createdAt: new Date(Date.now() - 6 * 3600000).toISOString(),
    updatedAt: new Date(Date.now() - 6 * 3600000).toISOString(),
  },
  {
    id: "5",
    name: "Toby",
    species: "dog",
    breed: "Mestizo",
    color: "Cafe",
    age: "5 anos",
    description: "Se perdio durante los fuegos artificiales. Tiene miedo a los ruidos fuertes. Lleva placa con nombre.",
    status: "lost",
    imageUrls: [
      "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400",
      "https://images.unsplash.com/photo-1561037404-61cd46aa615b?w=400",
    ],
    location: "San Antonio",
    city: "Cali",
    date: "2026-02-20",
    reporterId: "user-5",
    reporterName: "Carlos Gomez",
    contactPhone: "+57 315 456 7890",
    createdAt: new Date(Date.now() - 5 * 24 * 3600000).toISOString(),
    updatedAt: new Date(Date.now() - 5 * 24 * 3600000).toISOString(),
  },
  {
    id: "6",
    name: "Kira",
    species: "dog",
    breed: "Husky Siberiano",
    color: "Blanco y gris",
    age: "2 anos",
    description: "Encontrada deambulando por la autopista. Tiene heterocromia (un ojo azul, uno cafe).",
    status: "found",
    imageUrls: [
      "https://images.unsplash.com/photo-1605568427561-40dd23c2acea?w=400",
      "https://images.unsplash.com/photo-1590419693225-1820d81847e0?w=400",
    ],
    location: "Usaquen",
    city: "Bogota",
    date: "2026-02-26",
    reporterId: "user-6",
    reporterName: "Laura Sanchez",
    createdAt: new Date(Date.now() - 1 * 3600000).toISOString(),
    updatedAt: new Date(Date.now() - 1 * 3600000).toISOString(),
  },
];

let nextId = 7;

export class MockPetAdapter implements PetRepository {
  private pets = [...MOCK_PETS];

  async findAll(filters?: PetFilters): Promise<PaginatedPets> {
    await delay(300);
    let result = [...this.pets];
    if (filters?.status) result = result.filter((p) => p.status === filters.status);
    if (filters?.species) result = result.filter((p) => p.species === filters.species);
    if (filters?.city) result = result.filter((p) => p.city.toLowerCase().includes(filters.city!.toLowerCase()));
    if (filters?.search) {
      const term = filters.search.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(term) ||
          p.breed.toLowerCase().includes(term) ||
          p.description.toLowerCase().includes(term)
      );
    }
    if (filters?.reporterId) {
      result = result.filter((p) => p.reporterId === filters.reporterId);
    }

    const page = filters?.page ?? 1;
    const pageSize = filters?.pageSize ?? 20;
    const total = result.length;
    const start = (page - 1) * pageSize;
    return {
      results: result.slice(start, start + pageSize),
      total,
      page,
      pageSize,
    };
  }

  async findById(id: string): Promise<Pet> {
    await delay(200);
    const pet = this.pets.find((p) => p.id === id);
    if (!pet) throw new Error("Mascota no encontrada");
    return pet;
  }

  async create(input: CreateReportInput): Promise<Pet> {
    await delay(500);
    const pet: Pet = {
      id: String(nextId++),
      name: input.name,
      species: input.species,
      breed: input.breed,
      color: input.color,
      age: input.age,
      description: input.description,
      status: input.status,
      imageUrls: input.images.map((file) => URL.createObjectURL(file)),
      location: input.location,
      city: input.city,
      date: input.date,
      reporterId: "mock-user-001",
      reporterName: "Usuario Demo",
      contactPhone: input.contactPhone,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    this.pets.unshift(pet);
    return pet;
  }

  async update(input: UpdateReportInput): Promise<Pet> {
    await delay(300);
    const idx = this.pets.findIndex((p) => p.id === input.id);
    if (idx === -1) throw new Error("Mascota no encontrada");
    this.pets[idx] = { ...this.pets[idx], ...input, updatedAt: new Date().toISOString() };
    return this.pets[idx];
  }

  async delete(id: string): Promise<void> {
    await delay(200);
    this.pets = this.pets.filter((p) => p.id !== id);
  }

  async getStats() {
    return {
      totalLost: this.pets.filter((p) => p.status === "lost").length,
      totalFound: this.pets.filter((p) => p.status === "found").length,
      totalReunited: 12,
    };
  }
}

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
