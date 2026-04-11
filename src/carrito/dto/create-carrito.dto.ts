import { IsArray, ValidateNested, IsMongoId, IsNumber, Min } from 'class-validator';
import { Type } from 'class-transformer';

class ProductoCarritoDto {

  @IsMongoId()
  producto: string;

  @IsNumber()
  @Min(1)
  cantidad: number;
}

export class CreateCarritoDto {

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ProductoCarritoDto)
  productos: ProductoCarritoDto[];
}