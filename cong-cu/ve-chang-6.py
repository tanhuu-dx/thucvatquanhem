# Tranh thêm ở chặng mài giũa (trạm 5.1, 5.2). Chạy: python3 cong-cu/ve-chang-6.py
import os
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'ve-vung-6.py')).read().split('# HOA ĐÀO')[0])
nam=lambda x,y,s,c='#d9b99a':g(x,y,0,P('M-8 0C-10 -14 -7 -30 -7 -36H7C7 -30 10 -14 8 0z','#efe6d4')+P('M-30 -34C-28 -66 28 -66 30 -34Q0 -26 -30 -34z',c),s)
mon('x-mau',''.join(nam(x,112 if x!=60 else 66,.95,c) for x,c in((30,'#ffffff'),(60,'#e9c46a'),(90,'#b98b6a')))+P('M8 114H112','none','#7a5a3e',5))
mon('x-bo',nam(60,110,1.5)+E(78,50,11,8,'#c4433c',-20)+P('M78 42v16','none','#3a2c1c',2)+E(66,48,5,5,'#3a2c1c')+E(40,56,4,3,'#7a5a3e')+E(50,40,4,3,'#7a5a3e'))
mon('x-soi',P('M18 54H102V92q0 16 -16 16H34q-16 0 -16 -16z','#8aa4b0','#5d6b72',4)+P('M10 62h8M102 62h8','none','#5d6b72',8)+P('M40 44q-8 -10 0 -18t0 -18M60 44q-8 -10 0 -18t0 -18M80 44q-8 -10 0 -18t0 -18','none','#b9cad4',5)+nam(60,100,.75))
mon('x-nem',P('M12 88H76','none','#8aa4b0',9)+E(90,84,22,14,'#b9cad4',0,' stroke="#5d6b72" stroke-width="3"')+nam(90,86,.5)+P('M24 24L72 66M72 24L24 66','none','#c4433c',11))
mon('x-thu',P('M12 32H108V96H12z','#fffdf5','#a5834f',4)+P('M12 32L60 70L108 32','none','#a5834f',4)+'<circle cx="60" cy="70" r="11" fill="#c4433c"/>')
