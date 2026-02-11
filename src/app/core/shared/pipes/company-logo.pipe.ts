import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'companyLogo',
  standalone: true
})
export class CompanyLogoPipe implements PipeTransform {
  private colors = [
    '#E0F2FE',
    '#DCFCE7',
    '#FEE2E2', 
    '#FEF3C7', 
    '#F3E8FF' 
  ];

  transform(name: string, type: 'text' | 'color' = 'text'): string {
    if (!name) return '';

    if (type === 'color') {
      // Use a hash of the name to deterministically pick a color
      const hash = this.hashString(name);
      const index = hash % this.colors.length;
      return this.colors[index];
    }

    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .substring(0, 3);
  }

  private hashString(str: string): number {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash; // Convert to 32bit integer
    }
    return Math.abs(hash);
  }
}