import qrcode from "qrcode-generator";

// Build a local vector image with a four-module quiet zone. No remote QR service.
export function qrSvg(url) {
  const qr=qrcode(0,"M");
  qr.addData(url);
  qr.make();
  const n=qr.getModuleCount();
  let path="";
  for(let y=0;y<n;y++) for(let x=0;x<n;x++)
    if(qr.isDark(y,x)) path+="M"+(4+x)+" "+(4+y)+"h1v1h-1z";
  return '<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="掃描開啟同題練習" viewBox="0 0 '+(n+8)+' '+(n+8)+'" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="white"/><path d="'+path+'"/></svg>';
}
