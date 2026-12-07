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
    const recados = await this.recadoRepository.find({
      relations: { de: true, para: true },
      order: {
        id: 'desc',
      },
      select: {
        de: {
          id: true,
          nome: true,
        },
        para: {
          id: true,
          nome: true,
        }
      }
    });

    return recados;
  }

  async findOne(id: number) {
    const recado = await this.recadoRepository.findOne({
      where: { id },
      relations: { de: true, para: true },
      order: {
        id: 'desc',
      },
      select: {
        de: {
          id: true,
          nome: true,
        },
        para: {
          id: true,
          nome: true,
        }
      }
    });

    if (!recado)
      // throw new HttpException('Recado não encontrado.', HttpStatus.NOT_FOUND);
      throw new NotFoundException('Recado não encontrado.');

    return recado;
  }

  async create(createRecadoDto: CreateRecadoDto) {
    const { deId, paraId } = createRecadoDto
    // Encontrar a pessoa que está criando o recado
    const de = await this.pessoaRepository.findOne(deId);
    // Encontrar a pessoa para quem o recado está sendo enviado
    const para = await this.pessoaRepository.findOne(paraId);


    const novoRecado = {
      texto: createRecadoDto.texto,
      de,
      para,
      lido: false,
      data: new Date(),
    };

    const recado = await this.recadoRepository.create(novoRecado);

    await this.recadoRepository.save(recado);

    return {
      ...recado,
      de: {
        id: recado.de.id,
        nome: recado.de.nome
      },
      para: {
        id: recado.para.id,
        nome: recado.para.nome

      }
    }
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
