import { ArgumentsHost, ExceptionFilter } from "@nestjs/common";

export class ErrorExceptionFilter implements ExceptionFilter {
  catch(exception: any, host: ArgumentsHost) {
    const context = host.switchToHttp();

    const res = context.getResponse();

    const statusCode = exception.getStatus ? exception.getStatus() : 400;
    const exceptionResponse = exception.getResponse ?
      exception.getResponse() :
      { message: 'Error', statusCode };

    res.status(statusCode).json({
      ...exceptionResponse,
      data: new Date().toISOString(),
    })
  }
}