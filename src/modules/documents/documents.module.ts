import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { DocumentsService } from './documents.service';
import { DocumentsController } from './documents.controller';
import { ResearchDocumentSchema } from './documents.schema';
import { ProjectsModule } from '../projects/projects.module';

@Module({
  imports: [MongooseModule.forFeature([{ name: 'ResearchDocument', schema: ResearchDocumentSchema }]), ProjectsModule],
  providers: [DocumentsService],
  controllers: [DocumentsController],
  exports: [DocumentsService],
})
export class DocumentsModule {}
