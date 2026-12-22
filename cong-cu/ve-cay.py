import math,os
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','tranh')
G1,G2,G3='#4f9a45','#3f8239','#66ad4c'
def out(id,b,re='',vb='0 0 400 520',cat=400):
    x,y,w,h=map(int,vb.split())
    open(f'{R}/cay/{id}.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}"><view id="vuon" viewBox="{x} {y} {w} {cat-y}"/>{re}{b}</svg>\n')
def E(x,y,rx,ry,c,a=0,o=''):return f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" fill="{c}"'+(f' transform="rotate({a} {x} {y})"' if a else '')+o+'/>'
def P(d,c='none',s='',w=0,o=''):return f'<path d="{d}" fill="{c}"'+(f' stroke="{s}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round"' if s else '')+o+'/>'
def g(x,y,a,b,s=1):return f'<g transform="translate({x} {y}) rotate({a}) scale({s})">{b}</g>'
def reco(x=200,y=398,w=1):return P(f'M{x} {y}q-10 40 -4 80M{x} {y}q-40 14 -66 52M{x} {y}q40 14 66 52M{x} {y}q-24 34 -34 74M{x} {y}q24 34 34 74M{x} {y}q-60 0 -90 24M{x} {y}q60 0 90 24','none','#dcb983',5*w)
def reto(x=200,y=396):return P(f'M{x} {y}q4 50 -2 104','none','#c79c68',16)+P(f'M{x} {y+10}q-50 10 -90 50M{x} {y+10}q50 10 90 50M{x} {y+40}q-34 14 -50 50M{x} {y+40}q34 14 50 50','none','#c79c68',9)
def thango(h,w=26,x=200,y=402,c='#7a4f32'):return P(f'M{x-w} {y}Q{x-w*.5:.0f} {y-h*.3:.0f} {x-w*.5:.0f} {y-h}h{w}Q{x+w*.5:.0f} {y-h*.3:.0f} {x+w} {y}z',c)+P(f'M{x-w*.2:.0f} {y-14}q-3 -40 2 -{h*.6:.0f}','none','#a67c55',4)
# CHUỐI: thân giả, lá rất to, buồng quả
def lachuoi(L,c,rach=True):
    s=P(f'M0 0C{-L*.2:.0f} {-L*.2:.0f} {-L*.2:.0f} {-L*.8:.0f} 0 {-L}C{L*.2:.0f} {-L*.8:.0f} {L*.2:.0f} {-L*.2:.0f} 0 0z',c)
    s+=P(''.join(f'M0 {-L*t:.0f}l{-L*.12:.0f} {-L*.07:.0f}M0 {-L*t:.0f}l{L*.12:.0f} {-L*.07:.0f}' for t in(.2,.32,.44,.56,.68,.8)),'none','#2f6b30',2)
    return s+P(f'M0 6V{-L*.97:.0f}','none','#cfe59a',5)
b=''.join(g(200,190,a,lachuoi(L,c)) for a,L,c in((-100,170,G2),(98,168,G2),(-66,185,G1),(64,185,G1),(-32,190,G3),(34,186,G3),(2,178,G1)))
b+=P('M172 402C180 320 184 250 186 180h28C216 250 222 320 230 402z','#a9b862')+P('M186 180C190 260 188 330 184 402M206 180C206 260 210 330 214 402','none','#7f9142',4)
b+=P('M208 190Q262 190 262 236','none','#7f9142',9)
b+=''.join(''.join(P(f'M{262+dx} {244+r*24}q{dx*.5:.0f} 16 {-dx*.1:.0f} 26q{8 if dx>0 else -8} -4 {8 if dx>0 else -8} -26z','#f0c93a','#b8922a',1.5) for dx in(-24,-14,-4,6,16)) for r in range(3))
b+=P('M262 316v16','none','#7f9142',6)+P('M262 326C240 346 246 372 262 384 278 372 284 346 262 326z','#8c2f55')
out('chuoi',b,reco(200,400,1.2))
# DÂM BỤT: bụi, hoa đỏ năm cánh có cột nhị dài
def hoadb(s=1):return f'<g transform="scale({s})">'+''.join(f'<path d="M0 0C-26 -12 -28 -44 -6 -50 4 -54 24 -44 20 -26 18 -12 8 -4 0 0z" transform="rotate({i*72})" fill="#e23b4e" stroke="#b7263b" stroke-width="1.5"/>' for i in range(5))+'<circle r="9" fill="#8e1430"/>'+P('M0 0Q18 20 26 44','none','#f7c3c9',5)+''.join(f'<circle cx="{x}" cy="{y}" r="3" fill="#ffd84a"/>' for x,y in((16,30),(26,28),(20,40),(32,38),(24,48),(33,47)))+'</g>'
ladb=lambda c:P('M0 0C-24 -10 -26 -36 -14 -44L-12 -50 -5 -54 0 -66 6 -54 12 -50 15 -43C26 -36 24 -10 0 0z',c)+P('M0 0V-52M0 -16l-12 -12M0 -16l12 -12M0 -32l-8 -9M0 -32l8 -9','none','#a9d47c',2)
b=P('M196 402Q190 300 120 210M200 402Q204 280 202 120M204 402Q212 300 286 206M196 330Q160 290 90 284M206 330Q250 290 316 288','none','#7a5a3a',9)
for i,(x,y,a) in enumerate(((120,210,-50),(110,226,-110),(150,240,-10),(140,250,-80),(202,130,0),(196,160,-55),(208,160,55),(202,210,-70),(206,214,70),(286,206,50),(292,226,110),(256,240,10),(262,250,85),(90,284,-80),(106,290,-20),(130,300,-130),(316,288,80),(300,288,20),(270,304,130),(176,280,-60),(230,282,60),(190,330,-70),(212,330,70),(170,200,-30),(240,196,30))):b+=g(x,y,a,ladb((G1,G2,G3)[i%3]),1.12)
b+=g(126,196,-10,hoadb(1.0))+g(276,190,20,hoadb(1.05))+g(200,250,0,hoadb(1.1))
out('dam-but',b,reto(),'0 40 400 480')
# TRE: khóm thân đốt, lá hẹp
def tre(x,a,h,c):
    s=P(f'M-9 0V{-h}h18V0z',c)+''.join(P(f'M-10 {-t}h20','none','#d5e3a0',4) for t in range(40,h,52))+P('M-4 -6V%d'%(-h+10),'none','#c8df96',2.5)
    for t in range(92,h+1,52):
        for k in(-1,1):
            s+=P(f'M{k*8} {-t}q{k*22} -10 {k*36} -30','none','#6f9a3f',3)+''.join(g(k*34,-t-28,k*q,P('M0 0Q-7 -20 0 -44 7 -20 0 0z',(G1,G2,G3)[n%3])) for n,q in enumerate((20,60,100)))
    return g(x,402,a,s)
b=tre(150,-9,300,'#7fae48')+tre(250,9,310,'#7fae48')+tre(178,-3,350,'#92bd57')+tre(224,4,345,'#86b44e')+tre(200,0,372,'#9cc562')
out('tre',b,reco(200,400,1.3))
# PHƯỢNG: tán xoè rộng, hoa đỏ, quả dẹt dài
b=thango(180,28)+P('M200 250Q150 200 70 180M200 240Q250 190 336 178M200 250Q196 180 200 130M200 230Q160 170 130 140M200 230Q240 170 274 136','none','#7a4f32',12)
b+=''.join(E(x,y,rx,ry,c) for x,y,rx,ry,c in((90,176,82,38,G2),(312,174,82,38,G2),(200,140,120,48,G1),(130,140,80,38,G1),(274,138,80,38,G1),(200,112,90,34,G3)))
import random;random.seed(4)
for _ in range(46):
    t=random.random()*6.28;r=random.random()**.5;x=200+r*168*math.cos(t);y=142+r*46*math.sin(t)-(1-abs(x-200)/170)*14
    b+=g(round(x),round(y),random.randint(0,70),''.join(E(0,-7,4.5,7,'#e6392c',i*72) .replace('rotate(%d 0 -7)'%(i*72),'rotate(%d)'%(i*72)) for i in range(5))+'<circle r="2.5" fill="#ffd84a"/>',1)
b+=P('M96 208q-6 34 4 62 10 -4 8 -30 0 -20 -4 -32zM306 206q-6 34 4 62 10 -4 8 -30 0 -20 -4 -32z','#5b3a24')
out('phuong',b,reto(),'0 50 400 470')
# THANH TRÀ (bưởi Huế): tán tròn, quả hình quả lê vàng xanh
def quatt(s=1):return f'<g transform="scale({s})">'+P('M0 -30C10 -30 12 -18 20 -8 34 8 26 34 0 34 -26 34 -34 8 -20 -8 -12 -18 -10 -30 0 -30z','#d9d34e')+P('M20 -8C34 8 26 34 0 34 -14 34 -24 26 -27 14 -6 28 18 20 20 -8z','#b3ae2f',o=' opacity=".6"')+E(-9,4,4,9,'#fff',20,' opacity=".5"')+'</g>'
b=thango(170,24)+P('M200 270Q160 230 120 210M200 260Q250 220 284 206','none','#7a4f32',11)
b+=''.join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="{c}"/>' for x,y,r,c in((116,196,62,G2),(286,194,62,G2),(200,216,70,G2),(150,136,66,G1),(252,134,66,G1),(200,100,62,G3),(200,166,66,G1)))
for x,y,a in((90,170,-30),(130,120,-60),(180,80,-20),(230,86,30),(270,120,50),(312,176,60),(160,170,-80),(238,170,70),(200,130,10),(110,220,-100),(290,226,100),(200,230,180)):b+=g(x,y,a,P('M0 0C-14 -8 -14 -28 0 -36 14 -28 14 -8 0 0zM0 0q-7 5 0 11 7 -6 0 -11z','#7cbf5a'))
b+=''.join(P(f'M{x} {y-44}v14','none','#5f8f3a',4)+g(x,y,0,quatt(s)) for x,y,s in((112,236,1),(168,250,1.05),(240,248,1),(296,232,1.05),(206,190,.9)))
out('thanh-tra',b,reto(),'0 20 400 500')
# RAU MUỐNG: thân bò rỗng, lá mũi tên
larm=lambda c:P('M0 0L-16 12 -13 -8Q-10 -40 0 -62 10 -40 13 -8L16 12z',c)+P('M0 0V-50M0 -12l-8 -8M0 -12l8 -8M0 -26l-6 -8M0 -26l6 -8','none','#c8e89c',2)
b=''
for i,(x1,cx,x2,y2) in enumerate(((190,120,70,300),(196,160,130,220),(200,200,196,190),(204,240,268,220),(210,280,330,300),(188,110,60,370),(212,290,344,372))):
    b+=P(f'M{x1} 402Q{cx} {380 if y2<350 else 392} {x2} {y2}','none','#8cbf5a',9)+P(f'M{x1} 402Q{cx} {380 if y2<350 else 392} {x2} {y2}','none','#c3e08f',2.5)
    a=(x2-200)*.35
    b+=g(x2,y2,a,larm(G3),1.15)+g(round((x2+cx)/2),round((y2+385)/2),a-48,larm(G1),1.05)+g(round((x2+cx)/2),round((y2+385)/2),a+48,larm(G2),1.05)
out('rau-muong',b,reco(200,400),'0 110 400 400')
# HOA HỒNG: lá kép, gai nhỏ trên thân, hoa nhiều lớp
def hong(s=1):return f'<g transform="scale({s})">'+''.join(f'<path d="M0 0C-30 -6 -30 -40 0 -44 30 -40 30 -6 0 0z" transform="rotate({i*60})" fill="#e8718f" stroke="#c94b6d" stroke-width="1.5"/>' for i in range(6))+''.join(f'<path d="M0 0C-20 -4 -20 -27 0 -30 20 -27 20 -4 0 0z" transform="rotate({i*72+30})" fill="#f08fa8" stroke="#c94b6d" stroke-width="1.5"/>' for i in range(5))+P('M-9 2q0 -13 10 -12 11 2 9 12 -3 9 -12 8M-3 3q0 -6 5 -5','none','#b93b5e',3)+'</g>'
lah=lambda c:P('M0 0V-52','none','#5f8f3a',4)+''.join(g(0,y,a,P('M0 0C-15 -7 -13 -26 0 -34 13 -26 15 -7 0 0z',c)+P('M0 0V-26','none','#b6da8a',1.8)) for y,a in((-14,-72),(-14,72),(-36,-62),(-36,62),(-50,0)))
b=P('M200 402Q196 290 200 130M200 330Q150 290 124 206M200 310Q250 280 280 196','none','#5f7f3a',10)
b+=''.join(P(f'M{x} {y}l{k*13} -7 -{0} 0 {-k*13} 13z' if 0 else f'M{x} {y-5}L{x+k*14} {y-4}L{x} {y+7}z','#a5533f') for x,y,k in((203,370,1),(195,345,-1),(203,280,1),(194,250,-1),(204,210,1),(160,296,-1),(143,258,1),(236,288,1),(262,250,-1)))
b+=''.join(g(x,y,a,lah(c)) for x,y,a,c in((198,360,-75,G1),(202,350,75,G2),(198,268,-70,G2),(202,250,72,G1),(142,266,-70,G1),(134,240,70,G3),(262,244,75,G1),(272,226,-60,G3),(199,190,-65,G3),(201,186,65,G1)))
b+=g(200,130,0,hong(1.15))+g(122,196,0,hong(.95))+g(284,190,0,hong(1))
out('hoa-hong',b,reto(),'0 60 400 460')
# XƯƠNG RỒNG bản: nhánh dẹt, gai chùm, hoa vàng
def dia(w,h,c,seed):
    random.seed(seed);s=E(0,-h,w,h,c)+E(-w*.35,-h*1.2,w*.2,h*.5,'#fff',0,' opacity=".13"')
    for ix in range(-1,2):
        for iy in range(4):
            x=ix*w*.5+(iy%2)*w*.22-w*.1;y=-h*.4-iy*h*.42
            if (x/w)**2+((y+h)/h)**2<.8:s+=P(f'M{x:.0f} {y:.0f}l-6 -8M{x:.0f} {y:.0f}l0 -11M{x:.0f} {y:.0f}l6 -8','none','#fdf6d8',2)
    return s
hx='<g>'+''.join(f'<path d="M0 0Q-9 -12 0 -24 9 -12 0 0z" transform="rotate({a})" fill="#ffd13a" stroke="#d99b14" stroke-width="1.2"/>' for a in(-60,-30,0,30,60))+'</g>'
b=g(200,404,0,dia(56,72,'#5a9a56',1))+g(158,292,-38,dia(42,58,'#69aa62',2))+g(236,290,34,dia(44,60,'#64a55d',3))+g(200,268,0,dia(40,56,'#74b46b',4))+g(100,200,-20,dia(30,42,'#74b46b',5))+g(298,196,22,dia(32,44,'#6fb067',6))
b+=g(200,158,0,hx,1.2)+g(74,122,-20,hx,1.1)+g(328,118,20,hx,1.1)+g(262,186,30,hx,.9)
out('xuong-rong',b,reco(200,400,.9),'0 70 400 440')
# XOÀI: tán dày, quả treo
b=thango(170,30)+''.join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="{c}"/>' for x,y,r,c in((104,200,66,'#37753a'),(296,200,66,'#37753a'),(200,220,72,'#37753a'),(140,136,72,G2),(262,136,72,G2),(200,96,66,G1),(200,166,64,G2)))
la=P('M0 0Q-11 -26 0 -54 11 -26 0 0z','#5fa552')+P('M0 -4V-46','none','#a9d47c',1.6)
b+=''.join(g(x,y,a,la) for x,y,a in((90,200,-120),(100,170,-60),(130,120,-40),(150,150,-150),(190,80,-20),(214,80,24),(250,110,40),(280,150,120),(312,190,60),(200,150,180),(170,200,-140),(236,204,150),(200,130,0)))
b+=''.join(P(f'M{x} {y-34}v18','none','#6a8a3a',4)+g(x,y,8,P('M0 -20C16 -22 24 0 14 18 4 32 -16 28 -18 8 -18 -6 -10 -18 0 -20z',c)+E(-7,2,3.5,8,'#fff',15,' opacity=".45"')) for x,y,c in((108,254,'#f7b733'),(140,268,'#f0a52c'),(204,280,'#f7b733'),(262,266,'#f0a52c'),(300,250,'#f7b733')))
out('xoai',b,reto(),'0 10 400 510')
# LÚA
b=''
for i,x in enumerate((-60,-40,-20,0,20,40,60)):
    b+=P(f'M200 402Q{200+x*.4:.0f} 300 {200+x*1.5:.0f} {170+abs(x)*.6:.0f}','none',(G3,G1)[i%2],6)
    k=1 if x>=0 else -1;tx,ty=200+x*1.5,170+abs(x)*.6
    b+=P(f'M{tx:.0f} {ty:.0f}q{k*16} -26 {k*44} 26','none','#c9a236',3)+''.join(E(round(tx+k*(8+n*6)),round(ty-8+(n-1.6)**2*2.1),4.5,8.5,'#ecc04a',k*(40+n*12)) for n in range(7))
b+=''.join(P(f'M200 402Q{200+k*30} 300 {200+k*d} {h}Q{200+k*44} 320 200 402z',c) for k,d,h,c in((-1,130,280,G1),(1,130,276,G1),(-1,96,220,G3),(1,100,216,G3),(-1,150,340,G2),(1,150,340,G2)))
out('lua',b,reco(200,400,.8),'0 110 400 400')
# SEN: lá tròn đội lên, hoa, thân ngầm (ngó) trong bùn
src=open(R+'/mon/hoa-sen.svg').read();hs=src[src.index('>')+1:src.rindex('</svg>')]
b=P('M110 400Q100 320 116 236M290 400Q304 330 288 262M200 400Q196 300 200 190','none','#6a9a3e',8)
def lasen(x,y,w,c):return E(x,y,w,w*.36,c)+P(f'M{x} {y}L{x-w*.8:.0f} {y-4}M{x} {y}L{x+w*.8:.0f} {y-4}M{x} {y}L{x-w*.5:.0f} {y+w*.24:.0f}M{x} {y}L{x+w*.5:.0f} {y+w*.24:.0f}M{x} {y}L{x-w*.4:.0f} {y-w*.26:.0f}M{x} {y}L{x+w*.4:.0f} {y-w*.26:.0f}','none','#bfe39a',2.5)
b+=lasen(116,234,84,G1)+lasen(290,262,78,G2)+f'<g transform="translate(104 60) scale(1.6)">{hs}</g>'+E(200,404,190,26,'#7cc4de')+E(200,404,190,26,'none',0,' stroke="#fff" stroke-opacity=".6" stroke-width="3"')+lasen(74,400,50,G3)+lasen(320,406,46,G3)
re=P('M200 430Q196 450 200 470M110 424v44M290 424v44','none','#6a9a3e',7)+''.join(E(x,480,46,17,'#e9d3b0') for x in(78,160,242,324))+P('M118 480h8M200 480h8M282 480h8','none','#b99a6c',8)
out('sen',b,re,'0 40 400 470',430)
print('ok')
