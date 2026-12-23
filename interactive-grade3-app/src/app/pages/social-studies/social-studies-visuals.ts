/** Geographic and historical scenes use the existing, attributed teaching artwork.
 *  Bounds are authored against each diagram's 864 × 302 coordinate space. */
export type VisualMode = 'river' | 'build' | 'timeline' | 'compare' | 'ruler' | 'choice';
export interface VisualModel { mode: VisualMode; bounds?: readonly string[] }
export const SOCIAL_VISUAL_MODELS: Record<string, VisualModel> = {
  '3.1.1': {mode:'river'},
  '3.1.2': {mode:'build'},
  '3.2.1': {mode:'compare'},
  '3.2.2': {mode:'build'},
  '3.2.3': {mode:'compare',bounds:['27 36 371 224','424 36 414 224']},
  '3.2.4': {mode:'timeline'},
  '3.3.1': {mode:'timeline'},
  '3.3.2': {mode:'build'},
  '3.3.3': {mode:'timeline'},
  '3.4.1': {mode:'compare'},
  '3.4.2': {mode:'build'},
  '3.4.3': {mode:'timeline'},
  '3.4.4': {mode:'compare'},
  '3.4.5': {mode:'compare',bounds:['25 25 814 113','25 159 814 113']},
  '3.4.6': {mode:'compare'},
  '3.5.1': {mode:'compare',bounds:['154 20 306 240','465 20 372 240']},
  '3.5.2': {mode:'compare',bounds:['17 27 607 223','640 27 200 223']},
  '3.5.3': {mode:'choice',bounds:['380 20 450 69','380 106 450 69']},
  '3.5.4': {mode:'ruler'}
};

export interface LessonMedia { format: 'Video' | 'Virtual visit' | 'Interactive'; title: string; provider: string; prompt: string; url: string }
export const SOCIAL_LESSON_MEDIA: Record<string, readonly LessonMedia[]> = {
  '3.1.2': [{format:'Video', title:'Transformation of Crissy Field', provider:'National Park Service · 3:10', prompt:'Look for the restored marsh. Compare the real site with the change shown in the model.', url:'https://www.nps.gov/media/video/view.htm?id=E680F7EE-BFCB-9181-CDBBBF6D5FCE1E83'}],
  '3.2.1': [{format:'Video', title:'Ohlone Basket Weaver: Linda Yamane', provider:'International Wood Culture Society · recommended by Rumsen Ohlone Tribal Community and UC Berkeley', prompt:'Watch how Linda Yamane talks about choosing materials and passing on a skill. This is her account, not a description of every Ohlone community.', url:'https://www.youtube.com/watch?v=fPBuGZ6sbKw'}],
  '3.2.4': [{format:'Video', title:'Ohlone People: Thrivance', provider:'Kanyon Konsulting · linked by the Smithsonian National Museum of the American Indian', prompt:'Listen for an example of an Ohlone person describing the present, not just the past. Discuss with an adult.', url:'https://sites.google.com/kanyonkonsulting.com/ohlone-film/home'}],
  '3.3.1': [{format:'Virtual visit', title:'Explore the Ng Shing Gung museum', provider:'History San José and the Chinese Historical & Cultural Project', prompt:'This is a reconstruction. Find something that shows how the original building served the community.', url:'https://historysanjose.org/plan-your-visit/history-park/chinese-american-historical-museum-at-the-ng-shing-gung/'}],
  '3.4.4': [{format:'Interactive', title:'Branches of Government', provider:'U.S. Government Publishing Office · Ben’s Guide', prompt:'Compare the three federal jobs on this page with the local park-rule example. Which jobs sound similar?', url:'https://bensguide.gpo.gov/a-what-are-branches'}],
  '3.4.6': [{format:'Video', title:'Tubman Talks: Faith, Family and Community', provider:'National Park Service · 3:21', prompt:'Listen for one reason Harriet Tubman kept helping other people. Watch with an adult if you want to discuss the history.', url:'https://www.nps.gov/media/video/view.htm?id=72C9F418-16B5-4ED4-B239-7A097424CE52'}],
  '3.5.1': [{format:'Video', title:'Goods and Services', provider:'Federal Reserve Education · Grades 3–5', prompt:'When does a book count as a good, and when does someone reading it aloud count as a service?', url:'https://www.federalreserveeducation.org/teaching-resources/economics/market-structure/goods-and-services'}],
  '3.5.3': [{format:'Video', title:'Scarcity', provider:'Federal Reserve Education', prompt:'Find the part where there is not enough for everyone. What choice does that create?', url:'https://www.federalreserveeducation.org/teaching-resources/economics/scarcity/scarcity'}]
};
