import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { GRADE3_CMC_UNITS } from '../syllabus-books/syllabus-books.data';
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
  readonly visibleBooks = this.books.filter(b => !this.volume || b.number === this.volume);
  readonly highlighted = Number(this.route.snapshot.queryParamMap.get('unit'));
  readonly topics = ['', 'Three-digit numbers', 'Multiplication and division', 'Area, word problems and graphs', 'Fractions and line plots', 'Time, volume and mass', 'Shapes, perimeter and area'];
  // Short navigation labels. The course data supplies each full title and destination.
  readonly labels = [
    '', 'Round numbers', 'Add three-digit numbers', 'Subtract three-digit numbers',
    'What is multiplication?', 'Multiply by 0, 1, 2, 5 and 10', 'Multiply by 3, 4 and 6', 'Multiply by 7, 8 and 9', 'Order and grouping',
    'Place value and multiplication', 'What is division?', 'Connect × and ÷', 'Multiplication and division facts', 'Number patterns',
    'What is area?', 'Multiply to find area', 'Add areas', 'One-step word problems', 'Two-step word problems', 'Scaled graphs',
    'What is a fraction?', 'Fractions on a number line', 'Equivalent fractions', 'Find equivalent fractions',
    'Compare fractions', 'Compare with >, < and =', 'Length and line plots',
    'Tell time', 'Liquid volume', 'Mass', 'Sort shapes', 'Classify quadrilaterals', 'Area and perimeter', 'Divide shapes into equal areas'
  ];
  readonly modelSteps = [0, 1, 2, 2, 1, 0, 0];
  readonly corners = ['Triangle', 'Square', 'Pentagon', 'Hexagon'];
  readonly points = ['26,4 50,46 2,46', '5,5 47,5 47,47 5,47', '26,2 50,20 41,48 11,48 2,20', '13,4 39,4 51,26 39,48 13,48 1,26'];
  readonly modelActions = ['', 'Change the tens', 'Change the number of rows', 'Change the tiled area', 'Shade another fourth', 'Change the time on the clock', 'Change the number of sides'];
  readonly quarterTurns = ['3:00','3:15','3:30','3:45'];
  readonly marks = [0,1,2,3,4,5,6,7,8,9];
  modelValue(unit: number) {
    const n = this.modelSteps[unit] + 1;
    return ['', String(103 + 10 * n), n + ' × 4 = ' + n * 4, n * 3 + ' squares', n + '/4', this.quarterTurns[n - 1], this.corners[n - 1]][unit];
  }
  changeModel(unit: number) {
    this.modelSteps[unit] = (this.modelSteps[unit] + 1) % 4;
  }
  jump(select: HTMLSelectElement) {
    const number = Number(select.value);
    const book = this.books.find(item => item.lessons.some(lesson => lesson.number === number));
    if (book) void this.router.navigate([book.base, 'lessons', number]);
    select.value = '';
  }
}
