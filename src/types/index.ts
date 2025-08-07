export interface ExcuseRequest {
  situation: string;
  target: TargetPerson;
  severity: 1 | 2 | 3 | 4 | 5;
  tone: ToneType;
}

export type TargetPerson = 
  | '上司'
  | '先輩/同僚'
  | '恋人/配偶者'
  | '友人/家族'
  | '先生/クライアント';

export type ToneType = 
  | '誠実系'
  | 'ユーモア系'
  | '感情訴求系'
  | 'ロジカル系';

export interface ExcuseResponse {
  text: string;
  credibility: number;
  risk: 1 | 2 | 3 | 4 | 5;
  followUp: string;
}

export type ImageTemplate = 
  | 'dogeza'
  | 'animal'
  | 'formal'
  | 'reflection';