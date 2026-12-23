import first from './iready-course-01-07.json';
import second from './iready-course-08-15.json';
import third from './iready-course-16-23.json';
import fourth from './iready-course-24-28.json';
import fifth from './iready-course-29-33.json';
import type { CoursePlan } from './iready-course-geometry';

export const COURSE_PLANS = [...first,...second,...third,...fourth,...fifth] as CoursePlan[];
const lookup = new Map(COURSE_PLANS.map(c => [c.lesson + ':' + c.session, c]));
export const coursePlan = (lesson:number,session:number) => lookup.get(lesson+':'+session);
