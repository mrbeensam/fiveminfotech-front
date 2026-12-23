import {useEffect,useRef} from 'react'
// Project a sampled height field onto a tilted plane. The canvas is repainted only
// on resize; pointer movement shifts the composited terrain layer in the hero.
export default function Terrain(){
 const canvas=useRef<HTMLCanvasElement>(null)
 useEffect(()=>{const el=canvas.current!;const ctx=el.getContext('2d');if(!ctx)return
 function paint(){if(!ctx)return;const w=el.clientWidth,h=el.clientHeight,d=Math.min(devicePixelRatio,1.8);el.width=w*d;el.height=h*d;ctx.scale(d,d)
 let seed=75;const rand=()=>{seed=(seed*16807)%2147483647;return seed/2147483647}
 const small=w<720, cols=162,rows=99
 const peak=(x:number,z:number,cx:number,cz:number,sx:number,sz:number)=>Math.exp(-((x-cx)**2/sx+(z-cz)**2/sz))
 const grid=Array.from({length:rows+1},(_,j)=>Array.from({length:cols+1},(_,i)=>{const x=(i+.36*(rand()-.5))/cols,z=(j+.3*(rand()-.5))/rows
 const ridge=.47+.19*Math.sin(x*8.4+.9)+.044*Math.sin(x*27)
 const main=peak(x,z,.70,ridge,.021,.016)*.41+peak(x,z,.88,.47,.019,.028)*.24+peak(x,z,.49,.63,.024,.011)*.17
 const noise=Math.sin(x*54+z*22)*.35+Math.sin(x*30-z*39)*.32+Math.sin(x*112+z*60)*.09
 const a=main*(1+noise*.34)+.022*Math.sin(z*16+x*23)+.028*Math.sin(x*19-z*6)+.015*Math.cos(z*31+x*36)
 return {x:(x*1.34-.18+(z-.5)*.16)*w,y:(.51+.54*z-a*(small?.85:1.13))*h,a,z,u:x}}))
 for(let j=0;j<rows;j++){for(let i=0;i<cols;i++){const p=grid[j][i],q=grid[j][i+1],r=grid[j+1][i],s=grid[j+1][i+1]
 const lit=Math.min(1,Math.max(0,.33+(p.a-r.a)*19+(q.a-p.a)*24+p.a*.8)),alpha=.22+.65*lit
 ctx.fillStyle='rgb('+Math.round(2+lit*5)+','+Math.round(12+lit*43)+','+Math.round(26+lit*59)+')';ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.lineTo(s.x,s.y);ctx.lineTo(r.x,r.y);ctx.closePath();ctx.fill()
 ctx.lineWidth=.48;ctx.strokeStyle='rgba('+Math.round(10+lit*88)+','+Math.round(93+lit*147)+',255,'+alpha+')';ctx.beginPath();ctx.moveTo(q.x,q.y);ctx.lineTo(p.x,p.y);ctx.lineTo(r.x,r.y);ctx.stroke()
 if(rand()>.68){ctx.strokeStyle='rgba(70,168,227,.17)';ctx.beginPath();ctx.moveTo(r.x,r.y);ctx.lineTo(q.x,q.y);ctx.stroke()}
 if(rand()>.76){ctx.fillStyle='rgba(137,241,255,'+(.42+lit*.5)+')';ctx.fillRect(p.x,p.y,rand()*1.2+.35,1)}
 }}
 for(let i=0;i<125;i++){ctx.fillStyle='rgba(128,216,255,'+(rand()*.45+.15)+')';ctx.fillRect(rand()*w,rand()*h*.78,1,1)}
 }
 let timer=0;const ro=new ResizeObserver(()=>{cancelAnimationFrame(timer);timer=requestAnimationFrame(paint)});ro.observe(el);return()=>{ro.disconnect();cancelAnimationFrame(timer)}},[])
 return <canvas ref={canvas} aria-hidden="true" className="terrain"/>
}
