import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
    name: 'timeAgo',
    standalone: true
})
export class TimeAgoPipe implements PipeTransform {
    transform( value: string | undefined ): string {
      if (!value) return '';

      const date = new Date(value);
      const now = new Date();
      const diffInMs = now.getTime() - date.getTime();
      const hours = Math.floor(diffInMs / (1000 * 60 * 60));
      const days = Math.floor(hours / 24);  

      if (days >= 1) {
        return days === 1 ? '1 jour' : `${days} jours`;
      } else if (hours >= 1) {
        return `${hours} h`;
      }

      return 'quelque temps';
    }
}