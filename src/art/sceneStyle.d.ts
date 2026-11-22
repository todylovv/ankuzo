export interface BackgroundCard {x:number;y:number;size:number;angle:number;depth:number;z:number;alpha:number;tied?:boolean;blur?:number}
export const backgroundCards:BackgroundCard[];
export function backgroundCardPose(card:BackgroundCard,index:number,time:number,phase:number,width:number,height:number,pointerX?:number,pointerY?:number):{x:number;y:number;width:number;angle:number;yaw:number;pitch:number;opacity:number};
