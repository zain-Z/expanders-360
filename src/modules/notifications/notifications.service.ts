import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class NotificationsService {
  private logger = new Logger('Notifications');
  async notifyMatchCreated(projectId: string, vendorId: string, score: number) {
    this.logger.log(`Notify: project=${projectId} vendor=${vendorId} score=${score}`);
    return true;
  }
}
