import {moveOrder} from './engine.mjs';
export function planAI(game){for(const [i,u] of game.units.filter(u=>u.side==='Soviet Union').entries()){if(!u.order){const o=game.config.objectives[i%game.config.objectives.length];if(Math.hypot(u.x-o.x,u.y-o.y)>150)moveOrder(game,u.id,{x:o.x+(i%4-1.5)*65,y:o.y+(i%5-2)*65});}}}
