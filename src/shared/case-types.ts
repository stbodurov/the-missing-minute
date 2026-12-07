export type Source={name:string;kind:string;fact:string};
export type CaseFile={id:number;title:string;brief:string;options:string[];sources:Source[];hint:string;answer:number;closing:string;exclusions:number[]};
export type PublicFile=Omit<CaseFile,'answer'|'closing'|'exclusions'>;
export type Outcome={pick:number;answer:number;closing:string;distribution:number[]|null};
export type Today={day:string;file:PublicFile;result:Outcome|null;postId:string|null};
