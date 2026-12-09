import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { CreateRecadoDto } from './dto/create-recado.dto.js';
import { UpdateRecadoDto } from './dto/update-recado.dto.js';
import { RecadosService } from './recados.service.js';
import { PaginationDto } from '../common/dto/pagination.dto.js';

@Controller('recados')
export class RecadosController {
  constructor(private readonly recadosService: RecadosService) { }
  // Encontrar todos os recados
  @HttpCode(HttpStatus.OK)
  @Get()
  async findAll(@Query() paginationDto: PaginationDto) {
    const recado = await this.recadosService.findAll(paginationDto);

    return recado
  }

  //Encontra um recado
  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.recadosService.findOne(id);
  }

  //Criar um recado
  @Post()
  create(@Body() createRecadoDto: CreateRecadoDto) {
    return this.recadosService.create(createRecadoDto);
  }

  //Atualizar um recado
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateRecadoDto: UpdateRecadoDto,
  ) {
    return this.recadosService.update(id, updateRecadoDto);
  }

  //Deletar um recado
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.recadosService.remove(id);
  }
}
