import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreatePersonaDto } from './dto/create-persona.dto';
import { UpdatePersonaDto } from './dto/update-persona.dto';
import { Persona } from './entities/persona.entity';

@Injectable()
export class PersonasService {
  constructor(
    @InjectRepository(Persona)
    private personasRepository: Repository<Persona>,
  ) {}

  async create(createPersonaDto: CreatePersonaDto): Promise<Persona> {
    let persona = await this.personasRepository.findOneBy({
      ci: createPersonaDto.ci,
    });
    if (persona) {
      throw new Error('La persona con esa CI ya existe');
    }
    persona = this.personasRepository.create(createPersonaDto);
    return this.personasRepository.save(persona);
  }

  async findAll(): Promise<Persona[]> {
    return await this.personasRepository.find({
      order: { primerApellido: 'ASC', segundoApellido: 'ASC', nombres: 'ASC' },
    });
  }

  async findOne(id: number): Promise<Persona> {
    const persona = await this.personasRepository.findOneBy({ id });
    if (!persona) {
      throw new NotFoundException('La persona no existe');
    }
    return persona;
  }

  async update(
    id: number,
    updatePersonaDto: UpdatePersonaDto,
  ): Promise<Persona> {
    const persona = await this.personasRepository.findOneBy({ id });
    if (!persona) {
      throw new NotFoundException('La persona no existe');
    }
    Object.assign(persona, updatePersonaDto);
    return this.personasRepository.save(persona);
  }

  async remove(id: number): Promise<void> {
    const persona = await this.personasRepository.findOneBy({ id });
    if (!persona) {
      throw new NotFoundException('La persona no existe');
    }
    await this.personasRepository.softRemove(persona);
  }
}
