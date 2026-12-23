import re
src = open('../tts.py').read()
a = src.index('\nL=['); b = src.index("sr=24000;")
L = '''
L=[
('s0',"Ninety-fifth minute. Barcelona need one more goal.","95th minute. Barcelona need ONE more goal.",0.15),
('s1',"Six one!","6–1!",1.2),
('s2',"And that's only number three.","And that's only number THREE.",0.35),
('s3',"Number four. Liverpool. Three nil down against Messi. No Salah. No Firmino.","#4. Liverpool. 3–0 down against Messi. No Salah. No Firmino.",0.2),
('s4',"Then the quickest corner you'll ever see. Four nil!","Then the quickest corner you'll ever see. 4–0!",1.1),
('s5',"Number two. Istanbul. Three nil down at half time. In a final.","#2. Istanbul. 3–0 down at half-time. In a final.",0.2),
('s6',"Six minutes later? Three three.","Six minutes later? 3–3.",0.6),
('s7',"And then Dudek saved everything.","And then Dudek saved EVERYTHING.",0.6),
('s8',"But number one? Ninety minutes gone. One nil down. Ribbons already on the trophy.","But #1? 90 minutes gone. 1–0 down. Ribbons already on the trophy.",0.3),
('s9',"What happened next is the craziest finish in football history. Full video on the channel.","What happened next is the CRAZIEST finish in football history. Full video on the channel!",2.2)]
'''
src = src[:a] + L + src[b:]
src = src.replace("np.array([1.12]", "np.array([1.17]").replace("t=0.4; lines={}; out.append(np.zeros(int(sr*0.4)))", "t=0.05; lines={}; out.append(np.zeros(int(sr*0.05)))")
exec(compile(src, 'tts_short', 'exec'))
