import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class ResearchDocument extends Document {
  @Prop() title: string;
  @Prop() content: string;
  @Prop([String]) tags: string[];
  @Prop() projectId: string;
}

export const ResearchDocumentSchema = SchemaFactory.createForClass(ResearchDocument);
