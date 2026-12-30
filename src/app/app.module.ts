import { MiddlewareConsumer, Module, NestModule, RequestMethod } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RecadosModule } from '../recados/recados.module.js';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { PessoasModule } from '../pessoas/pessoas.module.js';
import { SimpleMiddlewares } from '../middlewares/simple.middlewares.js';
import { OutroMiddlewares } from '../middlewares/outro.middlewares.js';
import { APP_FILTER } from '@nestjs/core';
import { MyExceptionFilter } from '../common/filters/my-exception.filter.js';
import { ErrorExceptionFilter } from '../common/filters/error-exception.filter.js';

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
  providers: [
    AppService,
    {
      provide: APP_FILTER,
      useClass: ErrorExceptionFilter
    }
  ],
  exports: [],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(SimpleMiddlewares).forRoutes({
      path: '*',
      method: RequestMethod.ALL
    });
    consumer.apply(OutroMiddlewares).forRoutes({
      path: '*',
      method: RequestMethod.ALL
    })
  }
}
