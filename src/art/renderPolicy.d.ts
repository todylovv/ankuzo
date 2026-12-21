export function frameDue(now:number,last:number,fps:number):boolean;
export function ambientFps(options?:{busy?:boolean;pointer?:boolean}):number;
export function frameClock(now:number,last:number,fps:number):number;
export function silkPixelRatio(width:number,dpr?:number,quality?:string):number;
export function renderBudget(width:number,height:number,dpr?:number,scale?:number):{ratio:number;width:number;height:number;auraWidth:number;auraHeight:number};
export function nextRenderScale(current:number,samples:number[],targetFps?:number):number;

export function smokeBudget(width:number,height:number,scale?:number,light?:boolean):{width:number;height:number};

export function decorativeCardAppearance(phase:number,weight?:number):{brightness:number;opacity:number};
