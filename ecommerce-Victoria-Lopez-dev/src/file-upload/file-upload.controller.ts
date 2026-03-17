import {
  Controller,
  FileTypeValidator,
  MaxFileSizeValidator,
  Param,
  ParseFilePipe,
  Post,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileUploadService } from './file-upload.service';
import { FileInterceptor } from '@nestjs/platform-express';
import { AuthGuard } from '../auth/guards/auth.guard';
import {
  ApiBearerAuth,
  ApiBody,
  ApiConsumes,
  ApiOperation,
  ApiParam,
  ApiResponse,
} from '@nestjs/swagger';
import { Role } from 'src/common/enums/roles.enum';
import { RolesGuard } from 'src/auth/guards/role.guard';
import { Roles } from 'src/common/decorators/roles.decorator';

@Controller('files')
export class FileUploadController {
  constructor(private readonly fileUploadService: FileUploadService) {}
@Post('/uploadImage/:id')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Carga imagen para un producto' })
  @ApiParam({
    name: 'id',
    description: 'Id del producto a modificar',
    type: 'string',
  })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        file: {
          type: 'string',
          format: 'binary',
        },
      },
    },
  })
  @ApiResponse({
    status: 201,
    description: 'La imagen se cargo correctamente',
  })
  @ApiResponse({
    status: 400,
    description: 'Error al cargar la imagen',
  })
   @ApiParam({
    name:'id',
    example:'3ebd4e41-71ab-4f71-ae90-3932bf354f2c'
  })
  @Roles(Role.Admin)
  @UseGuards(AuthGuard, RolesGuard)
  @UseInterceptors(FileInterceptor('file'))
  async uploadImage(
    @Param('id') id: string,
    @UploadedFile(
      new ParseFilePipe({
        validators: [
          new MaxFileSizeValidator({
            maxSize: 200000,
            message: 'la imagen no debe superar los 200kb',
          }),
          new FileTypeValidator({
            fileType:'/jpg|jpeg|png|gif|webp|bmp|svg|tiff/',
          })
        ],
      }),
    )
    file: Express.Multer.File,
  ) {
    return await this.fileUploadService.uploadImage(id, file);
  }
}
