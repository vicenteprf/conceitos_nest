import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateRecadoDto } from './dto/create-recado.dto.js';
import { UpdateRecadoDto } from './dto/update-recado.dto.js';
import { RecadoEntity } from './entities/recado.entity.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PessoasService } from '../pessoas/pessoas.service.js';

@Injectable()
export class RecadosService {
  constructor(
    @InjectRepository(RecadoEntity)
    private readonly recadoRepository: Repository<RecadoEntity>,
    private readonly pessoaRepository: PessoasService,
  ) { }

  async findAll() {
    const recados = await this.recadoRepository.find();

    return recados;
  }

  async findOne(id: number) {
    const recado = await this.recadoRepository.findOne({
      where: { id },
    });

    if (!recado)
      // throw new HttpException('Recado não encontrado.', HttpStatus.NOT_FOUND);
      throw new NotFoundException('Recado não encontrado.');

    return recado;
  }

  async create(createRecadoDto: CreateRecadoDto) {
    // Encontrar a pessoa que está criando o recado
    // Encontrar a pessoa para quem o recado está sendo enviado

    const novoRecado = {
      ...createRecadoDto,
      lido: false,
      data: new Date(),
    };

    const recado = await this.recadoRepository.create(novoRecado);

    return this.recadoRepository.save(recado);
  }

  async update(id: number, updateRecadosDto: UpdateRecadoDto) {
    const partialUpdateRecadoDto = {
      lido: updateRecadosDto?.lido,
      texto: updateRecadosDto?.texto,
    };

    const recado = await this.recadoRepository.preload({
      id,
      ...partialUpdateRecadoDto,
    });

    if (!recado) throw new NotFoundException('Recado não encontrado.');

    return this.recadoRepository.save(recado);
  }

  async remove(id: number) {
    const recado = await this.recadoRepository.findOneBy({ id });

    if (!recado) throw new NotFoundException('Recado não encontrado.');

    return this.recadoRepository.remove(recado);
  }
}
