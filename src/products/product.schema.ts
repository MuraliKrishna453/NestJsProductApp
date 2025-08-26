import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

@Schema()
export class ProductMongo extends Document {
  @Prop()
  id: number;

  @Prop()
  title: string;

  @Prop()
  description: string;

  @Prop()
  price: number;

  @Prop()
  thumbnail: string;

  @Prop()
  brand: string;

  @Prop()
  category: string;
}

export const ProductMongoSchema = SchemaFactory.createForClass(ProductMongo);
