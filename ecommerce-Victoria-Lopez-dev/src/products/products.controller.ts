import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  Post,
  Put,
  UseGuards,
  Query,
  ParseUUIDPipe,
} from '@nestjs/common';
import { ProductsService } from './products.service';
import { Product } from './entities/product.entity';
import { AuthGuard } from '../auth/guards/auth.guard';
import { CreateProductDto, UpdateProductDto } from './dtos/CreateProduct.dto';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '../common/enums/roles.enum';
import { RolesGuard } from '../auth/guards/role.guard';
import { ApiBearerAuth, ApiParam, ApiQuery } from '@nestjs/swagger';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  // GET /products
  @Get()
  @ApiQuery(
     { name: 'limit',
      type: Number,
      example: 5,
      description: 'cantidad de items por pagina'})
  @ApiQuery(
    { name: 'page',
    type: Number,
    example: 1,
    description: 'paginado'})
  async getAllProducts(
    @Query('limit') limit: string,
    @Query('page') page: string,
  ): Promise<Product[]> {
    const pageNum = Number(page);
    const limitNum = Number(limit);

    //validacion 
    const validPage = !isNaN(pageNum) && pageNum > 0 ? pageNum : 1;
    const validLimit = !isNaN(limitNum) && limitNum > 0 ? limitNum : 5;
    return await this.productsService.getAllProducts(validPage, validLimit);
  }


  //GET /seeder
  @Get('seeder')
  @Roles(Role.Admin)
  @ApiBearerAuth()
  @UseGuards(AuthGuard,RolesGuard)
  async addProductsSeeder() {
    return await this.productsService.addProductsSeeder();
  }

  // GET{id}
  @Get(':id')
   @ApiParam({
      name:'id',
      example:'72191ba6-289c-457c-bf8c-2924dd7edf99'
    })
  getProductById(@Param('id', ParseUUIDPipe) id: string): Promise<Product> {
    return this.productsService.getProductById(id);
  }

  // POST
  
  @Post()
  @ApiBearerAuth()
  @Roles(Role.Admin)
  @UseGuards(AuthGuard, RolesGuard)
  async createProduct(@Body() dataProduct: CreateProductDto): Promise<string> {
    return await this.productsService.createProduct(dataProduct);
  }

  // PUT{id}
  @ApiBearerAuth()
  @HttpCode(200)
  @Put(':id')
  @Roles(Role.Admin)
   @ApiParam({
    name:'id',
    example:'72191ba6-289c-457c-bf8c-2924dd7edf99'
  })
  @UseGuards(AuthGuard, RolesGuard)
  async updateProduct(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() newData: UpdateProductDto,
  ): Promise<string> {
    return await this.productsService.updateProduct(id, newData);
  }

  // DELETE{id})
  @ApiBearerAuth()
  @HttpCode(200)
  @Delete(':id')
   @ApiParam({
    name:'id',
    example:'72191ba6-289c-457c-bf8c-2924dd7edf99'
  })
  @Roles(Role.Admin)
  @UseGuards(AuthGuard, RolesGuard)
  async deleteProduct(@Param('id', ParseUUIDPipe) id: string): Promise<string> {
    return await this.productsService.deleteProduct(id);
  }


  @Get('/name/:name')
  async findByName(@Body()name:string):Promise < Product[]>{
    return this.productsService.findByName(name)
  }
}
