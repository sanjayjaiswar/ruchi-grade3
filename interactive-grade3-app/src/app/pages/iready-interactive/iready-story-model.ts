export type StoryTone='teal'|'plum'|'sun'|'coral'|'blue'|'ink'|'pale';
export type StoryMark={
  key:string;kind:'rect'|'dot'|'line'|'arc'|'text';x:number;y:number;w?:number;h?:number;text?:string;tone?:StoryTone;
};
export type StoryFrame={caption:string;math:string;marks:StoryMark[];actor:[number,number]};
export type StoryScript={
  title:string;goal:string;world:'garden'|'workshop'|'pond'|'market'|'trail'|'sky';actor:'frog'|'rabbit'|'robot'|'fox'|'owl'|'beaver';frames:StoryFrame[];
};
