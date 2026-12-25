(function(root){'use strict';
const atlas={"volt":{"w":117,"h":82,"n":16,"cols":4,"px":76,"py":41},"flarestorm":{"w":202,"h":193,"n":16,"cols":4,"px":101,"py":95},"mend":{"w":149,"h":119,"n":16,"cols":4,"px":74,"py":87}},images={};
for(const id of Object.keys(atlas)){const im=new Image();im.decoding='async';im.src='pixelfx-1225/'+id+'.png';images[id]=im;}
function paint(g,id,p,x,y,width,alpha=1){
 const a=atlas[id],im=images[id];
 if(!a||!im||!im.complete||!im.naturalWidth||!Number.isFinite(p)||p<0||p>=1||!Number.isFinite(width)||width<=0)return false;
 const i=Math.min(a.n-1,Math.floor(p*a.n)),k=width/a.w;
 g.save();g.globalAlpha*=alpha*Math.min(1,(1-p)*4);g.imageSmoothingEnabled=true;
 g.drawImage(im,(i%a.cols)*a.w,Math.floor(i/a.cols)*a.h,a.w,a.h,x-a.px*k,y-a.py*k,a.w*k,a.h*k);g.restore();return true;
}
root.GamePixelFX1225=Object.freeze({paint});
})(window);