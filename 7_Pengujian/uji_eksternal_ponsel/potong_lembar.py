"""Potong foto lembar tulis jadi 32 gambar aksara.
Pakai: python potong_lembar.py foto.jpg P01 FOTO [ulang]
  foto.jpg = foto lembar (4 kotak hitam sudut harus kelihatan semua)
  P01      = kode penulis (anonim)
  FOTO     = folder keluaran  -> FOTO/P01/ba_1.jpg ...
  ulang    = nomor ulangan (default 1; lembar ke-2 isi 2)
"""
import sys, os, cv2, numpy as np
KELAS=['a','ba','ca','da','e','e_taling','eu','fa','ga','ha','i','ja','ka','kha','la','ma','na','nga','nya','o','pa','qa','ra','sa','sya','ta','u','va','wa','xa','ya','za']
foto,kode,out=sys.argv[1:4]; ulang=sys.argv[4] if len(sys.argv)>4 else '1'
img=cv2.imread(foto); assert img is not None,'foto tidak terbaca'
s=1600/max(img.shape[:2]); small=cv2.resize(img,None,fx=s,fy=s) if s<1 else img.copy(); s=small.shape[0]/img.shape[0]
g=cv2.GaussianBlur(cv2.cvtColor(small,cv2.COLOR_BGR2GRAY),(5,5),0)
th=(cv2.subtract(cv2.medianBlur(g,101),g)>60).astype(np.uint8)*255
cs,_=cv2.findContours(th,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_SIMPLE)
A=small.shape[0]*small.shape[1]; cand=[]
for k in cs:
    a=cv2.contourArea(k); x,y,w,h=cv2.boundingRect(k)
    if A*0.0003<a<A*0.01 and 0.7<w/h<1.4 and a/(w*h)>0.8: cand.append((x+w/2,y+h/2))
assert len(cand)>=4,'4 kotak hitam sudut tidak terdeteksi; foto ulang (semua sudut masuk, cahaya rata)'
cand=np.array(cand)
# ambil 4 titik paling pojok
sm=cand.sum(1); df=cand[:,0]-cand[:,1]
tl,br=cand[sm.argmin()],cand[sm.argmax()]; tr,bl=cand[df.argmax()],cand[df.argmin()]
src=np.float32([tl,tr,br,bl])/s
PX=10; W,Hh=188*PX,276*PX   # 10 px per mm; pusat penanda (11,11)-(199,287)
M=cv2.getPerspectiveTransform(src,np.float32([[0,0],[W,0],[W,Hh],[0,Hh]]))
flat=cv2.warpPerspective(img,M,(W,Hh))
d=os.path.join(out,kode); os.makedirs(d,exist_ok=True)
cw,ch=27,229/6
for i,k in enumerate(KELAS):
    r,c=divmod(i,6)
    x0=11+c*cw+2; x1=11+(c+1)*cw-2; y0=39+r*ch+8; y1=39+(r+1)*ch-2   # lewati label & garis kotak
    crop=flat[int(y0*PX):int(y1*PX),int(x0*PX):int(x1*PX)]
    cv2.imwrite(os.path.join(d,f'{k}_{ulang}.jpg'),crop,[cv2.IMWRITE_JPEG_QUALITY,95])
cv2.imwrite(os.path.join(d,f'_cek_lembar_{ulang}.jpg'),cv2.resize(flat,None,fx=0.3,fy=0.3))
print('selesai: 32 gambar di',d,'(cek _cek_lembar_%s.jpg untuk memastikan lembar lurus)'%ulang)
