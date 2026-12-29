// Preview the built site on this computer only. No server dependencies or file uploads.
import {createServer} from "node:http";
import {readdir,readFile} from "node:fs/promises";
import {join,extname,sep} from "node:path";
import {fileURLToPath} from "node:url";
import {spawn} from "node:child_process";

const root = fileURLToPath(new URL("../dist/",import.meta.url));
const mime = new Map(Object.entries({
  ".html":"text/html; charset=utf-8", ".js":"text/javascript; charset=utf-8",
  ".css":"text/css; charset=utf-8", ".json":"application/json; charset=utf-8",
  ".pdf":"application/pdf", ".webp":"image/webp", ".svg":"image/svg+xml",
  ".glb":"model/gltf-binary", ".md":"text/plain; charset=utf-8"
}));
const files = new Map();
for (const item of await readdir(root,{recursive:true,withFileTypes:true})) {
  if (!item.isFile() || !mime.has(extname(item.name))) continue;
  const path=join(item.parentPath,item.name);
  files.set("/"+path.slice(root.length).split(sep).join("/"),path);
}
if (!files.has("/index.html")) throw new Error("Please run npm run build first.");
files.set("/",files.get("/index.html"));

const server = createServer(async (req,res) => {
  const path=files.get(req.url.split("?")[0]);
  if (!path || !["GET","HEAD"].includes(req.method)) return res.writeHead(404).end();
  try {
    const data=await readFile(path);
    res.writeHead(200,{"Content-Type":mime.get(extname(path)), "Cache-Control":"no-cache",
      "X-Content-Type-Options":"nosniff","Content-Length":data.byteLength});
    res.end(req.method === "HEAD" ? undefined : data);
  } catch {
    res.writeHead(500).end();
  }
});
server.on("error",error=>{
  if (error.code==="EADDRINUSE") server.listen(0,"127.0.0.1");
  else throw error;
});
server.on("listening",()=>{
  const url=`http://127.0.0.1:${server.address().port}/`;
  console.log("Open "+url+"  (Ctrl+C to stop)");
  if (process.platform==="win32" && process.argv.includes("--open")) {
    spawn("explorer.exe",[url],{stdio:"ignore"}).on("error",()=>console.log(url));
  }
});
server.listen(4173,"127.0.0.1");
