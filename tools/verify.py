import struct,subprocess,json,re,hashlib,unicodedata,wave
from PIL import Image
im=Image.open('site/assets/p03_observation.png').convert('RGB');px=im.load()
bits=[px[i%256,i//256][0]&1 for i in range(8*(4+10))]
by=bytes(int(''.join(map(str,bits[i:i+8])),2) for i in range(0,len(bits),8))
n=struct.unpack('>I',by[:4])[0];print('P3',by[4:4+n])
def vig(t,k):
    o=[];i=0
    for c in t:
        if c.isalpha():o.append(chr((ord(c)-65-(ord(k[i%len(k)])-65))%26+65));i+=1
        else:o.append(c)
    return ''.join(o)
src=open('site/js/data.js').read();P=json.loads(src[len('window.PHASES='):-1])
print('P4',vig(P[3]['body'][0],'VESPER'))
import base64;print('P1',base64.b64decode(P[0]['body'][0]))
# P2: decode morse from wav
w=wave.open('site/assets/p02_transmission.wav');d=struct.unpack('<%dh'%w.getnframes(),w.readframes(w.getnframes()))
import numpy as np
d=np.abs(np.array(d));k=np.ones(40);d=np.convolve(d,k,'same')/40*3
u=720;runs=[];c=d[0]>100;l=0
for x in d:
    s=x>100
    if s==c:l+=1
    else:runs.append((c,l));c=s;l=1
runs.append((c,l));T={'.-..':'L','.-':'A','-.':'N','-':'T','.':'E','.-.':'R'};o='';cur=''
for on,l in runs:
    if on:cur+='-' if l>2*u else '.'
    elif l>=3*u:o+=T[cur];cur='';o+=' ' if False else ''
print('P2',o)
for p,a in zip(P,['NOISE','LANTERN','VESPER','MERIDIAN','LOOMINGS','CORVID','HALDEN','ECLIPSE','SYENE',__import__('hashlib').sha256(b'haldensyene').hexdigest()[:8].upper()]):
    print(p['id'],hashlib.sha256((p['salt']+a).encode()).hexdigest()==p['hash'])

import binascii
print('P6',''.join(chr((ord(c)-65-8)%26+65) if c.isalpha() else c for c in P[5]['body'][1]))
print('P7',binascii.unhexlify(P[6]['body'][1]))
print('P8',''.join(l[0] for l in P[7]['body'][1:]))
