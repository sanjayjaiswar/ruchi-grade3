import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { GRADE3_CMC_UNITS, Grade3CmcUnit } from '../syllabus-books/syllabus-books.data';
import { DAILY_MATH_TEACHING_PREP } from './iready-daily-teaching-prep';
import { IREADY_VOLUME_TWO_LIBRARY } from './iready-volume2';

@Component({
  selector: 'app-iready-directory',
  imports: [RouterLink],
  templateUrl: './iready-directory.html',
  styleUrl: './iready-directory.css'
})
export class IReadyDirectory {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  readonly root = '/ruchika/grade3/iready-interactive';
  readonly volume = Number(this.route.snapshot.data['volume'] || 0);
  readonly dailyMathPrep = DAILY_MATH_TEACHING_PREP;
  readonly libraryGroups = IREADY_VOLUME_TWO_LIBRARY;
  readonly books = [1, 2].map(number => {
    const units = GRADE3_CMC_UNITS.filter(unit => unit.volume === number);
    return {
      number, units, lessons: units.flatMap(unit => unit.lessons),
      path: this.root + '/volumes/' + number,
      base: this.root + (number === 2 ? '/volumes/2' : ''),
      official: 'https://online.flippingbook.com/view/' + (number === 1 ? '336581625' : '336471940') + '/'
    };
  });
  readonly book = this.books[this.volume - 1];
  readonly topics = ['', 'Three-digit numbers', 'Multiplication and division', 'Area, word problems and graphs', 'Fractions and line plots', 'Time, liquid volume and mass', 'Shapes, perimeter and area'];
  get selected(): Grade3CmcUnit {
    const number = Number(this.route.snapshot.queryParamMap.get('unit'));
    return this.book.units.find(unit => unit.number === number) ?? this.book.units[0];
  }
  jump(select: HTMLSelectElement) {
    const number = Number(select.value);
    const book = this.books.find(item => item.lessons.some(lesson => lesson.number === number));
    if (book) void this.router.navigate([book.base, 'lessons', number]);
    select.value = '';
  }
}
