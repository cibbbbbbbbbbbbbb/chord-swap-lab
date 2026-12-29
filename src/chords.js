const NOTES=["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"];
const QUALITIES={maj:{label:"",intervals:[0,4,7]},min:{label:"m",intervals:[0,3,7]},maj9:{label:"maj9",intervals:[0,4,7,11,14]},min9:{label:"m9",intervals:[0,3,7,10,14]},add9:{label:"add9",intervals:[0,4,7,14]},sus4:{label:"sus4",intervals:[0,5,7]}};
export const KEYS=["C","G","D","A","E","F","Bb","Eb"];
const KEY_ROOT={C:0,G:7,D:2,A:9,E:4,F:5,Bb:10,Eb:3};
export const VARIANTS={
 original:{id:"original",labelZh:"原版 IV",labelEn:"Original IV",degree:5,quality:"maj",feelZh:"明亮、回到原點",feelEn:"Bright, settled"},
 maj9:{id:"maj9",labelZh:"進階 IVmaj9",labelEn:"Lush IVmaj9",degree:5,quality:"maj9",feelZh:"多一層空氣感，像跨年煙火後的餘韻",feelEn:"Airy, lingering"},
 ii9:{id:"ii9",labelZh:"轉折 ii9",labelEn:"Turning ii9",degree:2,quality:"min9",feelZh:"不急著回家，故事還沒講完",feelEn:"Unfinished, forward-moving"},
 vi:{id:"vi",labelZh:"回望 vi",labelEn:"Reflective vi",degree:9,quality:"min",feelZh:"回到小調，像回頭看今年",feelEn:"Reflective, nostalgic"},
 sus:{id:"sus",labelZh:"懸著 IVsus4",labelEn:"Suspended IVsus4",degree:5,quality:"sus4",feelZh:"懸在半空，倒數還沒喊完",feelEn:"Suspended, unresolved"}
};
function chord(rootSemi,quality){const q=QUALITIES[quality];const root=((rootSemi%12)+12)%12;return{name:NOTES[root]+q.label,root:NOTES[root],quality,notes:q.intervals.map(i=>NOTES[(root+i)%12]),midi:q.intervals.map(i=>60+root+i)}}
export function buildProgression(key="C",variantId="original"){
 if(!(key in KEY_ROOT)) throw new RangeError(`Unsupported key: ${key}`);
 const v=VARIANTS[variantId]; if(!v) throw new RangeError(`Unsupported variant: ${variantId}`);
 const r=KEY_ROOT[key];
 const base=[chord(r,"maj"),chord(r+7,"maj"),chord(r+9,"min")];
 const last=chord(r+v.degree,v.quality);
 return{key,variant:v,chords:[...base,last],roman:["I","V","vi",variantId==="ii9"?"ii9":variantId==="vi"?"vi":variantId==="maj9"?"IVmaj9":variantId==="sus"?"IVsus4":"IV"]};
}
export function compareVariants(key="C",a="original",b="maj9"){
 const A=buildProgression(key,a),B=buildProgression(key,b);
 const aNotes=new Set(A.chords[3].notes),bNotes=new Set(B.chords[3].notes);
 return{key,from:A,to:B,added:[...bNotes].filter(n=>!aNotes.has(n)),removed:[...aNotes].filter(n=>!bNotes.has(n)),sharedFirstThree:A.chords.slice(0,3).map(c=>c.name).join("–")===B.chords.slice(0,3).map(c=>c.name).join("–")};
}
export function formatCopy(key="C",variantId="original"){
 const p=buildProgression(key,variantId);
 return `${p.key} 大調 ${p.roman.join("–")}：${p.chords.map(c=>c.name).join(" → ")}（${p.variant.labelZh}，${p.variant.feelZh}）`;
}
export function listVariants(){return Object.values(VARIANTS)}
