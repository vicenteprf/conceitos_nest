import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
  Query,
  UseInterceptors,
  Req,
  BadRequestException
} from '@nestjs/common';
import { CreateRecadoDto } from './dto/create-recado.dto.js';
import { UpdateRecadoDto } from './dto/update-recado.dto.js';
import { RecadosService } from './recados.service.js';
import { PaginationDto } from '../common/dto/pagination.dto.js';
import { AddHeaderInterceptor } from '../common/interceptors/add-header.interceptor.js';
import { ErrorHandlingInterceptor } from '../common/interceptors/error-handle.interceptor.js';
import { AuthTokenInterceptor } from '../common/interceptors/Auth-token.interceptor.js';
import type { Request } from 'express';


@UseInterceptors(AuthTokenInterceptor)
@Controller('recados')
export class RecadosController {
  constructor(private readonly recadosService: RecadosService) { }
  // Encontrar todos os recados
  @HttpCode(HttpStatus.OK)
  @Get()
  async findAll(@Query() paginationDto: PaginationDto, @Req() req: Request) {
    console.log('RecadosController', req.user)
    const recados = await this.recadosService.findAll(paginationDto);

    throw new BadRequestException('Internal server error')
  }

  //Encontra um recado
  @Get(':id')
  @UseInterceptors(AddHeaderInterceptor, ErrorHandlingInterceptor)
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
    @Param('id') id: number,
    @Body() updateRecadoDto: UpdateRecadoDto,
  ) {
    return this.recadosService.update(id, updateRecadoDto);
  }

  //Deletar um recado
  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.recadosService.remove(id);
  }
}
