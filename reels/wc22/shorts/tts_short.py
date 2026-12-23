import re
src = open('../tts.py').read()
a = src.index('\nL=['); b = src.index("sr=24000;")
L = '''
L=[
('s0',"Three three. The hundred and twenty-third minute of a World Cup final.","3–3. The 123rd minute of a World Cup final.",0.15),
('s1',"Kolo Muani is through. One touch from the trophy.","Kolo Muani is through. ONE touch from the trophy.",0.2),
('s2',"Martínez… saves!","Martínez… SAVES!",0.6),
('s3',"Lionel Messi. Thirty-five. Five World Cups, no trophy. His last chance.","Lionel Messi. 35. Five World Cups, no trophy. His LAST chance.",0.3),
('s4',"Two nil up, ten minutes left. Then Mbappé scores twice in ninety-seven seconds.","2–0 up, 10 minutes left. Then Mbappé scores TWICE in 97 seconds.",0.5),
('s5',"Messi scores in extra time. Mbappé answers. Hat-trick. Three three.","Messi scores in extra time. Mbappé answers. Hat-trick. 3–3.",0.4),
('s6',"Then, penalties. How does the greatest final ever end? Full video on the channel.","Then, penalties. How does the GREATEST final ever end? Full video on the channel!",2.2)]
'''
src = src[:a] + L + src[b:]
src = src.replace("np.array([1.12]", "np.array([1.17]").replace("t=0.4; lines={}; out.append(np.zeros(int(sr*0.4)))", "t=0.05; lines={}; out.append(np.zeros(int(sr*0.05)))")

exec(compile(src, 'tts_short', 'exec'))
