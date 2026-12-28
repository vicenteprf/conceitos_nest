import { BadRequestException, CallHandler, ExecutionContext, Injectable, NestInterceptor } from "@nestjs/common";
import { catchError, throwError } from "rxjs";

@Injectable()
export class ErrorHandlingInterceptor implements NestInterceptor {
  async intercept(
    context: ExecutionContext,
    next: CallHandler<any>,
  ) {
    console.log('ErrorHandlingInterceptor executado ANTES.')

    // await new Promise(resolve => setTimeout(resolve, 3000))

    return next.handle().pipe(
      catchError((e) => {
        console.log(e.name)
        console.log(e.message)
        return throwError(() => {
          if (e.name === 'NotFoundException') {
            return new BadRequestException(e.message)
          }

          return new BadRequestException('Ocorreu um erro desconhecido.')
        });
      })
    );
  }
}