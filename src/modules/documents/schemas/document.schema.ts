import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document as MDoc } from 'mongoose';

@Schema({ timestamps: true })
export class Document extends MDoc {
  @Prop({ required: true })
  title: string;

  @Prop()
  content: string;

  @Prop([String])
  tags: string[];

  @Prop()
  projectId: String;
}

export const DocumentSchema = SchemaFactory.createForClass(Document);
DocumentSchema.index({ tags: 1 });
DocumentSchema.index({ content: 'text', title: 'text' });
