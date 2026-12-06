import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RecadosModule } from '../recados/recados.module.js';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { PessoasModule } from '../pessoas/pessoas.module.js';

@Module({
  imports: [
    ConfigModule.forRoot(),
    RecadosModule,
    PessoasModule,
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        host: config.get<string>('DATABASE_HOST'),
        port: Number(config.get('DATABASE_PORT')),
        username: config.get<string>('DATABASE_USERNAME'),
        password: config.get<string>('DATABASE_PASSWORD'),
        database: config.get<string>('DATABASE_DATABASE'),
        autoLoadEntities: true, //Carrega entidades sem precisar especifica-las
        synchronize: true, // Sincroniza com o BD. não deve ser usado em produção
      }),
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
  exports: [],
})
export class AppModule { }
