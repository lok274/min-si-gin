// A private copy is read or changed only on a student's explicit request.
// Keep the shared-mode guard before any attempt to access storage.
export function worksheetDevice({shared,key,name,encode,decode,storage=()=>window.localStorage}){
  const read=()=>{
    if(shared)throw Error("共用模式不會讀寫私人計劃。");
    try{return storage().getItem(key);}
    catch{throw Error("無法讀取這部裝置。可改用列印或另存 PDF。");}
  };
  function update(plan,ask){
    const before=read();
    if(plan===null&&before===null)throw Error("這部裝置未有已儲存的"+name+"。");
    const text=plan===null?null:encode(plan);
    const message=plan===null?"刪除這部裝置上的"+name+"？本分頁內容會保留。":
      (before===null?"儲存這份"+name+"？":"取代這部裝置上已儲存的"+name+"？")+"使用同一瀏覽器的人可以讀取。只在私人裝置儲存。";
    if(!ask(message))return false;
    if(read()!==before)throw Error("另一分頁已更改計劃。請先核對後再試。");
    try{
      if(text===null)storage().removeItem(key);
      else storage().setItem(key,text);
    }catch{throw Error("未能儲存或刪除。請檢查瀏覽器設定。");}
    return true;
  }
  return {
    load(){
      const raw=read();
      if(raw===null)throw Error("這部裝置未有已儲存的"+name+"。");
      return decode(raw);
    },
    save:(plan,ask)=>update(plan,ask),
    remove:ask=>update(null,ask)
  };
}
