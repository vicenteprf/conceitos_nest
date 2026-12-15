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
} from '@nestjs/common';
import { CreateRecadoDto } from './dto/create-recado.dto.js';
import { UpdateRecadoDto } from './dto/update-recado.dto.js';
import { RecadosService } from './recados.service.js';
import { PaginationDto } from '../common/dto/pagination.dto.js';
import { AddHeaderInterceptor } from '../common/interceptors/add-header.interceptor.js';
import { TimingConnectionInterceptor } from '../common/interceptors/timing-connection.interceptor.js';
import { ErrorHandlingInterceptor } from '../common/interceptors/error-handle.interceptor.js';
import { SimpleCacheInterceptor } from '../common/interceptors/simple-cache.interceptor.js';


@Controller('recados')
@UseInterceptors(SimpleCacheInterceptor)
export class RecadosController {
  constructor(private readonly recadosService: RecadosService) { }
  // Encontrar todos os recados
  @HttpCode(HttpStatus.OK)
  @Get()
  @UseInterceptors(TimingConnectionInterceptor, ErrorHandlingInterceptor)
  async findAll(@Query() paginationDto: PaginationDto) {
    const recado = await this.recadosService.findAll(paginationDto);

    return recado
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
