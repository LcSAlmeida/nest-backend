import { Injectable } from '@nestjs/common';
import { CreateDeveloperDto } from './dto/create-developer.dto';
import { UpdateDeveloperDto } from './dto/update-developer.dto';
import { Repository } from 'typeorm';
import { Developer } from './entities/developer.entity';
import { UUID } from 'typeorm/driver/mongodb/bson.typings.js';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class DevelopersService {
  constructor(@InjectRepository(Developer) private readonly repository: Repository<Developer>) {}

  create(createDeveloperDto: CreateDeveloperDto) {
    const dev = this.repository.create(createDeveloperDto);
    return this.repository.save(dev);
  }

  findAll() {
    return this.repository.find();
  }

  findOne(id: string) {
    return this.repository.findOneBy({id});
  }

  async update(id: string, updateDeveloperDto: UpdateDeveloperDto) {
    const dev = await this.repository.findOneBy({id});
    if(!dev) return null;
    this.repository.merge(dev, updateDeveloperDto);
    return this.repository.save(dev);
  }

  async remove(id: string) {
    const dev = await this.repository.findOneBy({id});
    if(!dev) return null;
    return this.repository.remove(dev);
  }
}
