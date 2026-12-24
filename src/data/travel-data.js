/* ===== eagles and mine carts: where they stop (it2, 2026-12-23: 18, more ways to travel) =====
   EGL = the giant eagles' roosts on mountain tops [id, name, x, y] (the perch, in world units; it's solid, you land just south of it). MCT = the mine carts in the dwarven halls
   [id, which hall (DH), x, y] (the cart, in the hall's own units). Here so the ground can ask (treeOK, wildBlk) while it's being made; how they work is world/travel.js */
const EGL=[['hp','the High Pass roost',-23424,-8424],['ml','the Moonshadow roost',-14592,-12392],['fs','the Frostpeak roost',-29824,-19432],['nw','the Northwatch roost',-14080,-25064],
 ['sh','the Snowhollow roost',5504,-25576],['mw','the Mosswater roost',-22100,13660],['rm','the Redmesa roost',35100,-11940],['ec','the Emberdelve roost',44800,13160]];
const MCT=[['c0',0,1330,350],['c1',1,1330,350],['c2',2,1330,350],['c3',3,2240,950]];
const EGR=34; /* the perch's size */
const eglAt=(x,y,m)=>EGL.find(q=>{const dx=x-q[2],dy=y-q[3];return dx<m&&dx>-m&&dy<m&&dy>-m&&dx*dx+dy*dy<m*m})||null;
