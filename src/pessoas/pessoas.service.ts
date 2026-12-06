import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreatePessoaDto } from './dto/create-pessoa.dto.js';
import { UpdatePessoaDto } from './dto/update-pessoa.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Pessoa } from './entities/pessoa.entity.js';
import { Repository } from 'typeorm'
import { QueryFailedError } from 'typeorm';
import { NotFoundError } from 'rxjs';

@Injectable()
export class PessoasService {
  constructor(@InjectRepository(Pessoa)
  private readonly pessoaRepository: Repository<Pessoa>,
  ) { }

  async create(createPessoaDto: CreatePessoaDto) {
    try {
      const dadosPessoa = {
        nome: createPessoaDto.nome,
        passwordHash: createPessoaDto.password,
        email: createPessoaDto.email
      };


      const novaPessoa = this.pessoaRepository.create(dadosPessoa);

      await this.pessoaRepository.save(novaPessoa);

      return novaPessoa;
    } catch (e) {
      if (e instanceof QueryFailedError && 'code' in e && e.code === '23505') {
        throw new ConflictException('E-mail já está cadastrado.');
      }

      throw e;
    }

  }

  async findAll() {
    const pessoas = await this.pessoaRepository.find({
      order: {
        id: 'desc',
      }
    })

    return pessoas;
  }

  async findOne(id: number) {
    const pessoa = await this.pessoaRepository.findOneBy({
      id,
    });

    if (!pessoa) throw new NotFoundException('Pessoa não encontrada.');

    return pessoa;
  }

  async update(id: number, updatePessoaDto: UpdatePessoaDto) {
    const dadosPessoa = {
      nome: updatePessoaDto?.nome,
      passwordHash: updatePessoaDto?.password
    };

    const pessoa = await this.pessoaRepository.preload({
      id,
      ...dadosPessoa,
    })

    if (!pessoa) throw new NotFoundException('Pessoa não encontrada.')

    return this.pessoaRepository.save(pessoa)
  }

  async remove(id: number) {
    const pessoa = await this.pessoaRepository.findOneBy({
      id
    });

    if (!pessoa) throw new NotFoundException('Pessoa não encontrada.')

    return this.pessoaRepository.remove(pessoa);
  }
}
