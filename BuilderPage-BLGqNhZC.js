const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./CodeEditor-CBcep-Yp.js","./vendor-react-Bp-SsUvm.js","./extends-CF3RwP-h.js","./index-CJbb2fiZ.js","./vendor-query-BFWPgUGr.js","./vendor-router--zHVFa66.js","./index-BGFFjAsN.css","./image-GAAHSSAO-CND7AAVz.js","./Select-CT_F88iC.js","./image-GAAHSSAO-COOakxzN.css"])))=>i.map(i=>d[i]);
import{aN as or,aO as Zs,aP as Ja,aQ as ei,aR as ti,aS as ni,aT as ri,c as I,aU as ai,b as Ie,a as wt,B as re,u as Mr,j as Io,t as Fo,q as oi,aV as Re,ah as si,ai as ii,aD as li,O as ci,R as ui,w as di,x as hi,S as Qa,z as Za,T as dn,U as sr,aW as eo,aE as fi,aX as ir,aY as pi,V as mi,aI as hn,aF as gi,_ as $o,W as wi,aZ as vi,a_ as bi,a$ as yi}from"./index-CJbb2fiZ.js";import{r as s,j as e,_ as xi,D as Ho,L as Sr,l as Bo,V as Uo,d as qo,e as Wo,G as Tr,am as Er,A as ki,an as Si,g as Ti,ag as Ei,c as to,s as ji,t as Ai,ao as no,ap as Ci,aq as Ni,u as fn,ar as Ri,X as ro,b as ao,W as zo,N as Mi,as as Vo,o as _i,a as jr,at as Ar,au as Cr,av as oo,x as Li,O as lr,aw as Pi,ax as Oi}from"./vendor-react-Bp-SsUvm.js";import{u as Go,a as _r,b as Di}from"./vendor-query-BFWPgUGr.js";import{bK as Ii,bL as Fi,bM as $i,bN as so,aB as Yo,bO as Hi,aG as Bi,D as Ko,q as Xo,v as Jo,ba as Qo,bb as Oe,af as Nr,bP as Lr,bQ as Ui,bx as qi,bR as Wi,u as zi,bS as Vi,S as Gi,r as Yi,O as Ki,bT as Xi,bU as cr,Q as Ji,R as ur,T as io,bV as lo,t as Qi,i as Zi,U as dr,M as co,C as el,W as hr,bW as uo,bX as tl,K as nl,y as rl,bY as fr,bZ as al,b_ as ol,b$ as sl,c0 as il,c1 as Qe,c2 as ll,c3 as cl,X as Ze,Y as ho,c4 as ul,Z as dl,_ as hl,$ as fl,a0 as pl,a1 as fo,c5 as ml,a2 as gl,a3 as wl,z as vl,A as bl,E as yl,F as xl,a4 as kl,a5 as Zo,ap as Sl,c6 as es,a7 as Tl,a8 as El,G as po,c7 as mo,aa as jl,ab as Al,ac as Cl,ad as Nl,ae as Rl,H as go,c8 as Ml,c9 as _l,ca as Ll,cb as Pl,cc as Ol,cd as Dl,L as Il,ce as Fl,cf as $l,cg as Hl}from"./LoadFailed-OMvXEPyG.js";import{s as Bl,h as Ul,B as ql,m as wo,a as Wl,b as zl,c as Vl,u as Gl,i as Yl,d as Kl,j as vo,W as Xl,D as Jl,A as Ql,r as pr,e as Zl,f as ec,P as tc,n as bo,g as nc}from"./DictationButton-CD65pbPP.js";import{a as rc,b as ac,u as oc}from"./useBrowseAvailable-TV6mO89V.js";import{u as sc}from"./useVaultUnavailable-DP4__w_0.js";import{s as ic}from"./saveBytes-BvepUSRV.js";import{s as lc,m as cc,d as ts,l as uc,c as dc,P as hc,a as fc,w as yo,r as pc,p as mc,f as gc}from"./aeroLinks-BGtLFNUx.js";import{i as wc,s as vc,e as bc,c as yc}from"./chatExport-CqIKB3na.js";import{b as xc,e as kc,m as Sc,r as Tc,f as Ec,d as xo,c as jc}from"./workspaceDb-C2LdtNRR.js";import{C as Ac}from"./CloudShellHint-DZ3Pr25s.js";import{L as ko,I as Cc}from"./Input-01_Ysoiw.js";import{S as Nc}from"./ServiceDisabledModal-Dmb0wmdo.js";import{H as mr}from"./HistoryDiffView-3I0D7l9w.js";import{b as Rc,c as Mc,u as ns,L as _c}from"./vendor-router--zHVFa66.js";function Lc(){const t=s.useRef(null),[n,a]=s.useState(()=>Zs()??or),[i,o]=s.useState(!1),[u,h]=s.useState(!1),f=s.useRef(null),g=()=>{const p=t.current,c=p==null?void 0:p.firstElementChild;return{total:(p==null?void 0:p.getBoundingClientRect().width)??0,width:(c==null?void 0:c.getBoundingClientRect().width)??n}},w=p=>{a(p),Ja(p)},x=()=>{var p;f.current&&(f.current=null,h(!1),(p=t.current)==null||p.style.setProperty("--chat-width",`${n}px`))};return{ref:t,style:{"--chat-width":`${n}px`},hidden:i,resizing:u,toggleHidden:()=>{x(),o(p=>!p)},beginDrag:p=>{const c=g(),v=Math.round(c.width);f.current={x:p,width:v,total:c.total,now:v},h(!0)},dragTo:p=>{var v;const c=f.current;c&&(c.now=ei(c.width+p-c.x,c.total),(v=t.current)==null||v.style.setProperty("--chat-width",`${c.now}px`))},endDrag:()=>{var c;const p=f.current;f.current=null,h(!1),p&&(p.now!==p.width?w(p.now):(c=t.current)==null||c.style.setProperty("--chat-width",`${n}px`))},key:(p,c)=>{const v=g(),T=ti(p,c,v.width,v.total);return T===null?!1:(T!==Math.round(v.width)&&w(T),!0)},abortDrag:x,reset:()=>{var p;a(or),Ja(null),(p=t.current)==null||p.style.setProperty("--chat-width",`${or}px`)}}}function Pc({split:t,controls:n}){const a=s.useRef(null),i=s.useRef(t.abortDrag);return i.current=t.abortDrag,s.useEffect(()=>()=>i.current(),[]),s.useEffect(()=>{const o=a.current,u=o==null?void 0:o.previousElementSibling,h=o==null?void 0:o.parentElement;if(!o||!u||!h||typeof ResizeObserver>"u")return;const f=()=>{o.setAttribute("aria-valuenow",String(Math.round(u.getBoundingClientRect().width))),o.setAttribute("aria-valuemax",String(Math.round(ai(h.getBoundingClientRect().width))))};f();const g=new ResizeObserver(f);return g.observe(u),g.observe(h),()=>g.disconnect()},[]),e.jsx("div",{ref:a,role:"separator","aria-orientation":"vertical","aria-label":"Resize the chat","aria-controls":n,"aria-valuemin":ri,tabIndex:0,title:"Drag to resize the chat, double-click to reset",style:{width:ni},onPointerDown:o=>{if(o.button===0){o.preventDefault(),o.currentTarget.focus();try{o.currentTarget.setPointerCapture(o.pointerId)}catch{return}t.beginDrag(o.clientX)}},onPointerMove:o=>t.dragTo(o.clientX),onPointerUp:()=>t.endDrag(),onPointerCancel:()=>t.endDrag(),onLostPointerCapture:()=>t.endDrag(),onDoubleClick:()=>t.reset(),onKeyDown:o=>{o.altKey||o.ctrlKey||o.metaKey||t.key(o.key,o.shiftKey)&&o.preventDefault()},className:"group relative shrink-0 cursor-col-resize touch-none select-none outline-none",children:e.jsx("span",{"aria-hidden":!0,className:I("absolute inset-y-2 left-1/2 w-0.5 -translate-x-1/2 rounded-full transition-colors",t.resizing?"bg-ink":"bg-transparent group-hover:bg-ink-300 group-focus-visible:bg-ink")})})}const pn="aero-draft-notes",xn=t=>`aero-pending-notes:${t}`,Oc=5e3;function rs(t,n){try{const a=localStorage.getItem(t);return a?JSON.parse(a):n}catch{return n}}function vt(t,n){try{n===null?localStorage.removeItem(t):localStorage.setItem(t,JSON.stringify(n))}catch{}}function as(t){return Array.isArray(t)?t.filter(n=>typeof n=="object"&&n!==null&&typeof n.path=="string"&&typeof n.content=="string"&&typeof n.rev=="string"):[]}function os(t,n,a){const i=t.filter(o=>o.path!==n);return a?[...i,a].sort((o,u)=>o.path<u.path?-1:1):i}function ss(t,n){return t?{status:"ready",files:t}:n?{status:"unavailable",error:n instanceof Error?n.message:String(n)}:{status:"loading"}}const kn=new Map;function Dc(t,n){n.length!==0&&(kn.set(t,[...n]),vt(xn(t),n))}function Ic(t){return kn.get(t)??as(rs(xn(t),null))}function Fc(t,n){n.length>0?(kn.set(t,n),vt(xn(t),n)):(kn.delete(t),vt(xn(t),null))}const $t=new Map,gr=new Map;function $c(t,n,a=Ie){const i=["app-notes",n],o=()=>a.getNotes(n).then(p=>p.files),u=async()=>(await t.cancelQueries({queryKey:i}),t.fetchQuery({queryKey:i,queryFn:o,staleTime:0,retry:!1})),h=()=>{if($t.has(n))return{status:"loading"};const p=t.getQueryState(i);return ss(p==null?void 0:p.data,p==null?void 0:p.error)};return{queryKey:i,fetchNotes:o,current:h,save:async(p,c)=>{var E;const v=h(),T=v.status==="ready"?v.files:[],k=((E=T.find(C=>C.path===p))==null?void 0:E.rev)||null;if(c===null&&!k)throw new Error(`${p} is not among the notes as loaded; read them again`);try{let C=null;c===null?await a.deleteNote(n,p,k):C={path:p,content:c,rev:(await a.putNote(n,p,c,k)).rev},await t.cancelQueries({queryKey:i});const _=t.getQueryData(i)??T;return t.setQueryData(i,os(_,p,C)),{ok:!0}}catch(C){if(C instanceof wt&&C.status===409){try{await u()}catch(_){throw new Error(`${p} was changed by someone else meanwhile, and reading the notes again failed: ${_ instanceof Error?_.message:String(_)}`)}return{changed:!0}}throw C}},whenLoaded:async()=>{const p=$t.get(n),c=async()=>{p?await p:h().status==="loading"&&await t.ensureQueryData({queryKey:i,queryFn:o})};let v;try{await Promise.race([c().catch(()=>{}),new Promise(T=>v=setTimeout(T,Oc))])}finally{clearTimeout(v)}},flushHeld:()=>{const p=$t.get(n);if(p)return p;const c=Ic(n);if(c.length===0)return null;const v=(async()=>{const T=await Ii(c,(k,E)=>a.putNote(n,k,E,null));return Fc(n,T.left),T.message&&gr.set(n,T.message),await t.cancelQueries({queryKey:i}),t.removeQueries({queryKey:i,exact:!0}),await t.fetchQuery({queryKey:i,queryFn:o,staleTime:0,retry:!1}).catch(()=>{}),T})().finally(()=>$t.delete(n));return $t.set(n,v),v},takeUntold:()=>{const p=gr.get(n)??null;return gr.delete(n),p}}}function Hc(t){const n=Go(),a=s.useMemo(()=>t?$c(n,t):null,[n,t]),i=_r({queryKey:(a==null?void 0:a.queryKey)??["app-notes",null],queryFn:(a==null?void 0:a.fetchNotes)??(()=>Promise.resolve([])),enabled:a!==null,retry:!1,staleTime:0,refetchOnWindowFocus:!0}),[o,u]=s.useState(()=>as(rs(pn,[]))),h=s.useRef(o),[f,g]=s.useState(null),w=a!==null&&f===a,[x,p]=s.useState(null),c=s.useCallback(()=>a?a.current():{status:"ready",files:h.current},[a]),v=s.useCallback(async(S,U)=>{if(a)return a.save(S,U);const G=os(h.current,S,U===null?null:{path:S,content:U,rev:""});return vt(pn,G),h.current=G,u(G),{ok:!0}},[a]),T=s.useMemo(()=>({current:c,save:v}),[c,v]),k=s.useCallback(async()=>{a&&await a.whenLoaded()},[a]),E=s.useCallback(S=>{Dc(S,h.current),vt(pn,null),h.current=[],u([])},[]),C=s.useCallback(()=>{vt(pn,null),h.current=[],u([])},[]);return s.useEffect(()=>{if(!a)return;const S=a.takeUntold();S&&p({store:a,text:S});const U=a.flushHeld();if(!U)return;let G=!0;return g(a),U.then(()=>{if(!G)return;g(null);const te=a.takeUntold();te&&p({store:a,text:te})},()=>{G&&g(null)}),()=>{G=!1}},[a]),{state:a?w?{status:"loading"}:ss(i.data,i.error):{status:"ready",files:o},current:c,session:T,whenLoaded:k,refetch:()=>void i.refetch(),holdDraftFor:E,clearDraft:C,flushMessage:(x==null?void 0:x.store)===a?x.text:null}}function Bc({state:t,draft:n,flushMessage:a,onRetry:i}){return e.jsxs("div",{className:"flex h-full min-h-0 flex-col",children:[e.jsxs("div",{className:"border-b border-border px-3 py-2 text-[12px] text-fg-3",children:[n?"Aero's notes about this app: kept in this browser until its first publish, then with the app.":"Aero's notes about this app, kept with it and shared by everyone who builds it."," ","To change or remove one, ask Aero in the chat."]}),a?e.jsx("div",{className:"border-b border-border px-3 py-2 text-[12px] text-no-strong",children:a}):null,e.jsx("div",{className:"min-h-0 flex-1 overflow-auto p-3",children:e.jsx(Uc,{state:t,onRetry:i})})]})}function Uc({state:t,onRetry:n}){return t.status==="loading"?e.jsx("div",{className:"text-[12px] text-fg-3",children:"Loading notes…"}):t.status==="unavailable"?e.jsxs("div",{className:"flex items-center gap-2 text-[12px] text-no-strong",children:[e.jsxs("span",{children:["The notes could not be loaded: ",t.error]}),e.jsx("button",{type:"button",onClick:n,className:"rounded-md border border-border bg-surface px-2 py-1 text-fg-2 hover:text-fg",children:"Retry"})]}):t.files.length===0?e.jsx("div",{className:"text-[12px] text-fg-3",children:"No notes yet. Aero writes them as it learns about this app, and you can ask it to remember something."}):e.jsx("div",{className:"flex flex-col gap-4",children:[...t.files].sort(qc).map(a=>e.jsxs("section",{"aria-label":a.path,children:[e.jsx("h3",{className:"font-mono text-[12px] font-medium text-fg",children:a.path}),Fi(a.path)?e.jsx("p",{className:"text-[12px] text-fg-3",children:$i(a.content)??"No description"}):null,e.jsx("pre",{className:"mt-1 whitespace-pre-wrap break-words rounded-md border border-border bg-surface-muted p-2 font-mono text-[12px] text-fg-2",children:a.content})]},a.path))})}function qc(t,n){return t.path===n.path?0:t.path===so?-1:n.path===so?1:t.path<n.path?-1:1}const Wc=[{label:"GLB",format:"glb",mime:"model/gltf-binary"},{label:"STL",format:"stl",mime:"model/stl"},{label:"OBJ",format:"obj",mime:"model/obj"},{label:"Script",format:"script",mime:"text/plain"}];function zc({detail:t,imageUrl:n,args:a,argsAsRun:i,result:o}){const[u,h]=s.useState(null),[f,g]=s.useState(null),w=typeof(o==null?void 0:o.error)=="string"?o.error:null,x=typeof(a==null?void 0:a.spec)=="string",p=!x&&!w&&typeof(a==null?void 0:a.script)=="string"&&(o==null?void 0:o.ok)===!0,c=o==null?void 0:o.parts,v=c&&typeof c=="object"&&!Array.isArray(c)?Object.keys(c):[],T=v.length===1?v[0].replace(/[^\w-]+/g,"_"):"model";async function k(E){h(E.label),g(null);try{const C=i(),_=E.format==="script"?new TextEncoder().encode(Hi(C)):await Bi(C,E.format);ic(_,`${T}.${E.format==="script"?"a3d":E.format}`,E.mime)}catch(C){g(C instanceof Error?C.message:String(C))}finally{h(null)}}return e.jsxs("div",{className:"space-y-1",children:[e.jsxs("div",{className:"flex items-center gap-1.5 text-[11px] text-fg-3",title:w??void 0,children:[e.jsx(xi,{className:"h-3 w-3 shrink-0"}),e.jsxs("span",{className:"min-w-0 truncate",children:[x?"read the 3D reference":"built a 3D model",t?` (${t})`:"",w?e.jsx("span",{className:"text-no-strong",children:" (failed)"}):null]})]}),n?e.jsx(Yo,{src:n,name:t==="render"?"Preview render of the model":"The model from four sides",className:"max-h-48 max-w-full rounded-md border border-border",buttonClassName:"mt-1.5 block max-w-full cursor-zoom-in"}):null,p?e.jsxs("div",{className:"flex flex-wrap items-center gap-3 pl-[18px] text-[11px] text-fg-3",children:[Wc.map(E=>e.jsxs("button",{type:"button",disabled:u!==null,onClick:()=>void k(E),className:"inline-flex items-center gap-1 hover:text-fg disabled:opacity-50",children:[e.jsx(Ho,{className:"h-3 w-3"})," ",u===E.label?"Building…":E.label]},E.label)),f?e.jsx("span",{className:"text-no-strong",children:f}):null]}):null]})}function Vc(t,n){let a="";for(let i=1;!n(a);i++){if(i>t)return`${a} wrap`.trim();a=`${a} ${i}`.trim()}return a}function Gc({steps:t,className:n,children:a}){const i=s.useRef(null);return s.useLayoutEffect(()=>{const o=i.current;if(!(o!=null&&o.parentElement))return;const u=()=>{o.dataset.fold=Vc(t,w=>(o.dataset.fold=w,o.scrollWidth<=o.clientWidth))};u();let h=!1;document.fonts.ready.then(()=>{h||u()});const f=new ResizeObserver(u);f.observe(o.parentElement);const g=new MutationObserver(u);return g.observe(o,{childList:!0,characterData:!0,subtree:!0,attributeFilter:["aria-pressed"]}),()=>{h=!0,f.disconnect(),g.disconnect()}},[t]),e.jsx("div",{ref:i,className:I("group/row flex items-center data-[fold~='wrap']:flex-wrap",n),children:a})}const mn=6,So=(t,n)=>({x:Math.min(t.x,n.x),y:Math.min(t.y,n.y),w:Math.abs(t.x-n.x),h:Math.abs(t.y-n.y)}),gn=t=>`${t*100}%`;function Yc({working:t,onPick:n,onCancel:a}){const i=s.useRef(null),[o,u]=s.useState(null),[h,f]=s.useState(null);s.useEffect(()=>{const w=x=>{x.key==="Escape"&&a()};return window.addEventListener("keydown",w),()=>window.removeEventListener("keydown",w)},[a]);const g=w=>{const x=i.current.getBoundingClientRect(),p=c=>Math.min(1,Math.max(0,c));return{x:p((w.clientX-x.left)/x.width),y:p((w.clientY-x.top)/x.height)}};return e.jsxs("div",{ref:i,role:"group","aria-label":"Pick a part of the preview",className:"absolute inset-0 z-10 cursor-crosshair touch-none select-none overflow-hidden",onPointerDown:w=>{t||o||w.button!==0||(w.currentTarget.setPointerCapture(w.pointerId),u({...g(w),pointer:w.pointerId}),f(null))},onPointerMove:w=>{(o==null?void 0:o.pointer)===w.pointerId&&f(So(o,g(w)))},onPointerUp:w=>{if((o==null?void 0:o.pointer)!==w.pointerId)return;const x=So(o,g(w)),p=w.currentTarget.getBoundingClientRect();u(null);const c=x.w*p.width<mn&&x.h*p.height<mn;if(!c&&(x.w*p.width<mn||x.h*p.height<mn))return f(null);f(c?null:x),n(c?null:x)},onLostPointerCapture:w=>{(o==null?void 0:o.pointer)===w.pointerId&&(u(null),f(null))},children:[h?e.jsx("div",{className:"pointer-events-none absolute border border-white outline outline-1 outline-ink",style:{left:gn(h.x),top:gn(h.y),width:gn(h.w),height:gn(h.h),boxShadow:"0 0 0 9999px rgb(11 11 11 / 0.45)"}}):e.jsx("div",{className:"pointer-events-none absolute inset-0 bg-ink/25"}),o?null:e.jsxs("div",{className:"absolute left-1/2 top-3 flex w-max max-w-[calc(100%-1.5rem)] -translate-x-1/2 cursor-default flex-wrap items-center justify-center gap-2 rounded-lg border border-border bg-surface px-3 py-2 text-[12.5px] text-fg-2 shadow-md",onPointerDown:w=>w.stopPropagation(),children:[t?e.jsxs("span",{className:"inline-flex items-center gap-2",children:[e.jsx(Sr,{className:"h-3.5 w-3.5 animate-spin"})," Taking the picture…"]}):e.jsxs(e.Fragment,{children:[e.jsx("span",{children:"Drag over the part you want"}),e.jsx(re,{size:"sm",variant:"secondary",onClick:()=>n(null),children:"All of it"})]}),e.jsx(re,{size:"sm",variant:"ghost",onClick:a,children:"Cancel"})]})]})}function To({label:t,children:n}){return e.jsx("div",{role:"group","aria-label":t,className:"inline-flex h-8 shrink-0 items-center gap-0.5 rounded-md border border-border bg-surface-muted p-0.5",children:n})}function wr({pressed:t,className:n,...a}){return e.jsx("button",{type:"button","aria-pressed":t,className:I("relative inline-flex h-full items-center justify-center gap-1.5 whitespace-nowrap rounded-sm px-2.5 text-[12px] font-medium transition focus-visible:shadow-focus focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50",t?"bg-surface text-fg shadow-sm":"text-fg-2 hover:text-fg",n),...a})}const bn="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-fg-2 hover:bg-surface-muted hover:text-fg disabled:opacity-50",Eo="group-data-[fold~='2']/row:sr-only";function jo(){return e.jsx("span",{"aria-hidden":!0,className:"mx-0.5 h-5 w-px shrink-0 bg-border-strong"})}function Kc({note:t}){return e.jsxs("span",{title:t,className:"relative inline-flex h-6 shrink-0 items-center whitespace-nowrap rounded-full bg-surface-muted px-2 text-[11px] text-fg-2",children:[e.jsx(Bo,{"aria-hidden":!0,className:"hidden h-3.5 w-3.5 group-data-[fold~='1']/row:block"}),e.jsx("span",{className:"group-data-[fold~='1']/row:sr-only",children:"Simulated data"})]})}function Xc({groups:t}){const n=s.useRef(null);return e.jsxs(Ko,{children:[e.jsx(Xo,{asChild:!0,children:e.jsx("button",{type:"button","aria-label":"More",title:"More",className:I(bn,"data-[state=open]:bg-surface-muted data-[state=open]:text-fg"),children:e.jsx(Uo,{className:"h-4 w-4"})})}),e.jsx(Jo,{align:"end",className:"w-56",onCloseAutoFocus:()=>{const a=n.current;n.current=null,a==null||a()},children:t.map(({about:a,rows:i},o)=>e.jsxs(s.Fragment,{children:[o>0?e.jsx(Qo,{}):null,a?e.jsx(Oe,{className:"pl-2",children:a}):null,i.map(({label:u,title:h,Icon:f,run:g,disabled:w,atOnce:x})=>e.jsxs(Nr,{className:"gap-2 pl-2",disabled:w,title:h,onSelect:()=>{x?g():n.current=g},children:[e.jsx(f,{className:"h-3.5 w-3.5 text-fg-3"})," ",u]},u))]},a??""))})]})}function Jc(t,n){return t?t.basedOnUpdatedAt!==n.updated_at&&t.html!==n.html?{html:n.html,supersededLocal:t.html}:{html:t.html,supersededLocal:null}:{html:n.html,supersededLocal:null}}async function bt(t){const n=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(t));return[...new Uint8Array(n)].map(a=>a.toString(16).padStart(2,"0")).join("")}async function Pr(t,n,a){const i=await Ui(t,n,a);return"error"in i?{kind:"failed",error:i.error}:{kind:"wrote",link:{path:n,revision:i.revision,hash:await bt(a)}}}async function Ao(t,n,a){const i=await Lr(t,n.path);if("missing"in i)return{kind:"gone"};if("error"in i)return{kind:"failed",error:i.error};const o=await bt(a),u=i.revision===n.revision?n.hash:await bt(i.text),h=o!==n.hash;return u!==n.hash?h?u===o?{kind:"same",link:{path:n.path,revision:i.revision,hash:o}}:{kind:"conflict",text:i.text}:{kind:"loaded",link:{path:n.path,revision:i.revision,hash:u},text:i.text}:h?Pr(t,n.path,a):{kind:"same",link:{...n,revision:i.revision}}}async function vr(t,n,a,i){if(a==="page")return Pr(t,n,i);const o=await Lr(t,n);return"missing"in o?{kind:"gone"}:"error"in o?{kind:"failed",error:o.error}:{kind:"loaded",link:{path:n,revision:o.revision,hash:await bt(o.text)},text:o.text}}async function Qc(t,n,a,i){const o=await Lr(t,n);return"error"in o?{kind:"failed",error:o.error}:"missing"in o||o.text.trim()===""?Pr(t,n,a):o.text===a?{kind:"same",link:{path:n,revision:o.revision,hash:await bt(a)}}:i?{kind:"loaded",link:{path:n,revision:o.revision,hash:await bt(o.text)},text:o.text}:{kind:"choose"}}const Co=4e3;function Zc(t,n){if(t===n)return"";const a=[];for(const o of Bl("","",t,n,"","",{context:2}).hunks)a.push(`@@ -${o.oldStart},${o.oldLines} +${o.newStart},${o.newLines} @@`,...o.lines);const i=a.join(`
`);return i.length<=Co?i:`${i.slice(0,Co)}
… (cut here; read the page for the rest)`}const eu=600;function tu(t){const{folderKey:n,folder:a,access:i,html:o,htmlRef:u,setHtml:h,isBlank:f,busy:g,onError:w}=t,x=Mr(),[p,c]=s.useState(null),v=s.useRef(p),T=s.useRef(Promise.resolve()),k=s.useRef(null),E=s.useRef(g);E.current=g;const C=s.useRef(!1),_=s.useRef(n);_.current=n,s.useEffect(()=>{let y=!0;return v.current=null,c(null),k.current=null,C.current=!1,xc(n).then(N=>{y&&(v.current=N,c(N))}).catch(()=>{}),()=>{y=!1}},[n]);async function S(y){const N=v.current;N&&y&&N.path===y.path&&N.revision===y.revision&&N.hash===y.hash||(v.current=y,c(y),await kc(n,y).catch(()=>{}))}async function U(y,N,R){if(_.current!==n)return!1;switch(N.kind){case"same":case"wrote":return await S(N.link),!1;case"loaded":return k.current??(k.current={path:R,before:u.current}),h(N.text),await S(N.link),!0;case"conflict":{const K=await x({title:`${R} changed in two places`,body:`${R} changed on disk, and this page changed in Aero, since they were last the same. Keep Aero's page and write it over the file, or use the file? Closing this uses the file, which holds your own edit; Aero's changes are still in the chat.`,confirmLabel:"Keep Aero's page",cancelLabel:"Use the file"});return _.current!==n?!1:U(y,await vr(y,R,K?"page":"file",u.current),R)}case"gone":return await S(null),w(`${R} is no longer in the workspace folder, so this app's page is not linked to it any more.`),!1;case"failed":return w(`Could not keep ${R} in step with the page: ${N.error}`),!1}}function G(y){const N=T.current.then(y,y);return T.current=N.catch(()=>{}),N}function te(y){return G(async()=>{if(_.current!==n)return!1;const N=v.current,R=y??(i==="granted"?a:null);if(!N||!R)return!1;const K=u.current;let Y=await Ao(R,N,K);return Y.kind==="loaded"&&u.current!==K&&(Y=await Ao(R,N,u.current)),E.current&&(Y.kind==="loaded"||Y.kind==="conflict")?(C.current=!0,!1):U(R,Y,N.path)})}async function F(){if(!a||!window.showOpenFilePicker)return;let y;try{if(await qi(a,!0)!=="granted")return;[y]=await window.showOpenFilePicker({startIn:a,types:[{description:"Web page",accept:{"text/html":[".html",".htm"]}}]})}catch(K){const Y=K==null?void 0:K.name;if(Y==="AbortError")return;w(Y==="SecurityError"||Y==="NotAllowedError"?"Access to the folder is allowed now. Choose “Link the page to a file” again to pick the file.":`Could not open the file: ${K.message}`);return}if(!y)return;const N=await a.resolve(y);if(!N){w(`Pick a file inside “${a.name}”, this app's workspace folder.`);return}const R=N.join("/");await G(async()=>{if(_.current!==n)return!1;const K=await Qc(a,R,u.current,f());if(K.kind!=="choose")return U(a,K,R);const Y=await x({title:`Use ${R} as this app's page?`,body:`The page and ${R} are different. Using the file replaces the page with it, and from then on each keeps the other in step.`,confirmLabel:"Use the file",cancelLabel:"No"});if(_.current!==n)return!1;if(Y)return U(a,await vr(a,R,"file",u.current),R);const fe=await x({title:`Write this app's page over ${R}?`,body:`${R} is replaced with the page, and from then on every change to the page is written to it.`,confirmLabel:"Write over the file",cancelLabel:"Cancel",variant:"danger"});return _.current!==n?!1:fe?U(a,await vr(a,R,"page",u.current),R):!1})}async function P(){await G(async()=>{_.current===n&&await S(null)})}function ae(){const y=k.current;if(k.current=null,!y)return null;const N=Zc(y.before,u.current);return N?{path:y.path,changes:N}:null}function oe(){const y=k.current;return y&&y.before!==u.current?y.path:null}const L=s.useRef(te);L.current=te;const V=p==null?void 0:p.path;return s.useEffect(()=>{if(!V||!a||i!=="granted")return;const y=setTimeout(()=>void L.current(),eu);return()=>clearTimeout(y)},[o,V,a,i]),s.useEffect(()=>{const y=()=>void L.current();return window.addEventListener("focus",y),()=>window.removeEventListener("focus",y)},[]),s.useEffect(()=>{g||!C.current||(C.current=!1,L.current())},[g]),{link:p,current:()=>v.current,linkTo:F,unlink:P,sync:te,takeOutsideEdit:ae,pendingOutsideEdit:oe}}const wn=.01,nu=.5,ru=.9,No=40,au=8,Ro={"#e03131":"red","#2f9e44":"green","#1971c2":"blue","#f08c00":"orange","#1e1e1e":"black","#ffffff":"white"};function is(t,n){const a=[];for(const i of t){const o=Math.max(i.x,n.x),u=Math.max(i.y,n.y),h=(Math.min(i.x+i.w,n.x+n.w)-o)/n.w,f=(Math.min(i.y+i.h,n.y+n.h)-u)/n.h;h>0&&f>0&&(h<wn&&i.w/n.w>=wn||f<wn&&i.h/n.h>=wn||a.push({...i,x:(o-n.x)/n.w,y:(u-n.y)/n.h,w:h,h:f}))}return a}const br=t=>{var n,a;return t.type==="image"?(a=(n=t.customData)==null?void 0:n.aeroPicture)==null?void 0:a.parts:void 0};function ou(t,n,a){var g;const i={x:t.x,y:t.y,w:t.width,h:t.height},o=t.angle!==0||(((g=t.scale)==null?void 0:g.some(w=>w<0))??!1),u=t.crop,h=u?{x:u.x/u.naturalWidth,y:u.y/u.naturalHeight,w:u.width/u.naturalWidth,h:u.height/u.naturalHeight}:{x:0,y:0,w:1,h:1},f=o?[]:is(n,h).map(w=>({...w,x:i.x+w.x*i.w,y:i.y+w.y*i.h,w:w.w*i.w,h:w.h*i.h}));return{box:i,parts:su(f),at:a,turned:o}}function su(t){const n=o=>`${o.el} ${o.text??""}`,a=new Map;for(const o of t)a.set(n(o),(a.get(n(o))??0)+1);const i=new Map;return t.map(o=>{const u=(i.get(n(o))??0)+1;i.set(n(o),u);const h=a.get(n(o));return h>1?{...o,like:` (number ${u} of ${h} like it in the picture)`}:o})}const ls=(t,[n,a])=>n>=t.x&&n<=t.x+t.w&&a>=t.y&&a<=t.y+t.h,Me=t=>t.w*t.h,De=t=>[t.x+t.w/2,t.y+t.h/2],cs=(t,n)=>Math.max(0,Math.min(t.x+t.w,n.x+n.w)-Math.max(t.x,n.x))*Math.max(0,Math.min(t.y+t.h,n.y+n.h)-Math.max(t.y,n.y)),yr=(t,n)=>cs(t,n)>=ru*Me(n);function yn(t,n){let a;for(const i of t)ls(i,n)&&(!a||Me(i)<=Me(a))&&(a=i);return a}function Mo(t){var h;const n=(h=t.points)!=null&&h.length?t.points.map(([f,g])=>[t.x+f,t.y+g]):[[t.x,t.y],[t.x+t.width,t.y],[t.x+t.width,t.y+t.height],[t.x,t.y+t.height]];if(!t.angle)return n;const[a,i]=De(Rr(n)),o=Math.cos(t.angle),u=Math.sin(t.angle);return n.map(([f,g])=>[a+(f-a)*o-(g-i)*u,i+(f-a)*u+(g-i)*o])}function Rr(t){const n=t.map(u=>u[0]),a=t.map(u=>u[1]),i=Math.min(...n),o=Math.min(...a);return{x:i,y:o,w:Math.max(...n)-i,h:Math.max(...a)-o}}function us(t,n){const a=t.replace(/[<>]/g,"").replace(/\s+/g," ").trim();return a.length>n?`${a.slice(0,n)}...`:a}const gt=(t,n=300)=>`"${us(t,n).replace(/"/g,"'")}"`;function Bt(t){return`${`\`${us(t.el.replace(/`/g,""),80)}\``}${t.text?` ${gt(t.text,80)}`:""}${t.like??""}`}function iu(t){return t.length>1?`${t.slice(0,-1).join(", ")} and ${t[t.length-1]}`:t[0]??""}function vn(t,n){if(!t)return"beside the picture";if(t.turned)return"on the picture";let a,i=0;for(const f of t.parts){const g=cs(n,f),w=g/(Me(n)+Me(f)-g);(w>i||a&&w===i&&Me(f)<=Me(a))&&([a,i]=[f,w])}if(a&&i>=nu)return`around ${Bt(a)}`;const o=t.parts.filter(f=>yr(n,f)),u=o.filter((f,g)=>!o.some((w,x)=>x!==g&&yr(w,f)&&(x<g||!yr(f,w))));if(u.length){const f=u.slice(0,3).map(Bt);return u.length>f.length&&f.push(`${u.length-f.length} more`),`around ${iu(f)}`}const h=yn(t.parts,De(n));return h?`on ${Bt(h)}`:"on the picture, on no listed element"}function md(t){const n=t.filter(c=>!c.isDeleted),a=new Map(n.map(c=>[c.id,c])),i=n.flatMap((c,v)=>{const T=br(c);return T?[ou(c,T,v)]:[]}),o=new Map;for(const c of n)c.type==="text"&&c.containerId&&a.has(c.containerId)&&o.set(c.containerId,c.originalText??c.text??"");const u=c=>c.type==="text"&&!!c.containerId&&a.has(c.containerId);if(!i.length){const c=n.filter(T=>T.type==="text").map(T=>`- ${gt(T.originalText??T.text??"")}`),v="The user drew the picture above to show you what they mean.";return _o(c.length?`${v} The notes on it say:`:v,c,"notes")}const h=(c,v)=>i.filter(T=>T.at<c&&ls(T.box,v)).pop(),f=new Set,g=c=>{const v=c===void 0?void 0:a.get(c);if(!v||br(v))return;if(v.type==="text")return f.add(v.id),`the note ${gt(v.originalText??v.text??"")}`;if(v.type==="image")return"the picture they added";const T=Rr(Mo(v)),k=Ro[v.strokeColor.toLowerCase()],E=o.get(v.id);return`the ${k?`${k} `:""}${v.type}${E?` labelled ${gt(E)}`:""} ${vn(h(n.indexOf(v),De(T)),T)}`},w=[];n.forEach((c,v)=>{var ae,oe;if(br(c)||u(c))return;const T=Mo(c),k=Rr(T),E=L=>h(v,L),C=Ro[c.strokeColor.toLowerCase()],_=L=>{const V=C?`${C} ${L}`:L;return`${/^[aeiou]/.test(V)?"An":"A"} ${V}`},S=L=>{const V=E(L),y=V&&yn(V.parts,L);return y?Bt(y):void 0},U=L=>{const V=S(L);return V?`on ${V}`:E(L)?"on the picture":"beside the picture"},G=L=>{const V=E(L);return V?V.turned?"the picture":"a spot on the picture with no listed element":"beside the picture"},te=o.get(c.id),F=te?`, labelled ${gt(te)}`:"";let P;if(c.type==="arrow"||c.type==="line"){const L=!!c.startArrowhead&&!c.endArrowhead,V=[{point:T[0],bound:(ae=c.startBinding)==null?void 0:ae.elementId},{point:T[T.length-1],bound:(oe=c.endBinding)==null?void 0:oe.elementId}];L&&V.reverse();const[y,N]=V,R=g(y.bound)??S(y.point),K=g(N.bound)??S(N.point)??G(N.point),Y=[c.startArrowhead,c.endArrowhead].filter(Boolean).length,fe=T.length>3&&Math.hypot(y.point[0]-N.point[0],y.point[1]-N.point[1])<1;if(Y===0&&fe)P=`${_("outline")} ${vn(E(De(k)),k)}`;else if(Y===1)P=`${_("arrow")} pointing at ${K}${R?`, from ${R}`:""}`;else{const le=R??G(y.point);P=Y===2?`${_("two-headed arrow")} between ${le} and ${K}`:`${_("line")} from ${le} to ${K}`}}else if(c.type==="freedraw"){const[L,V]=[T[0],T[T.length-1]],y=Math.hypot(V[0]-L[0],V[1]-L[1])<.25*Math.max(k.w,k.h),N=!y&&k.w>4*k.h,K=y?"Circled":N?"Drawn across":"Drawn over",[Y,fe]=De(k),le=E([Y,fe]);let Fe=vn(le,k).replace(/^(around|on) (?=`)/,"");if(N&&le){const yt=yn(le.parts,[Y,fe-au]),Ut=yn(le.parts,[Y,fe]);yt&&(!Ut||Me(yt)<Me(Ut))&&(Fe=Bt(yt))}P=`${K}${C?` in ${C}`:""}: ${Fe}`}else c.type==="text"?P=`${_("note")} ${U(De(k))}: ${gt(c.originalText??c.text??"")}`:c.type==="image"?P=`A picture they added, ${U(De(k))}`:P=`${_(c.type)} ${vn(E(De(k)),k)}`;w.push({id:c.id,line:`- ${P}${F}`})});const x=w.filter(c=>!f.has(c.id)).map(c=>c.line);return _o("The picture above is a drawing the user made for you on a canvas over a capture of the page's preview. The marks are theirs and not part of the page: never add them to it. Elements were found by position, so where this list and the picture disagree, go by the picture.",x,"marks")}function _o(t,n,a){const i=n.length-No;return[t,...n.slice(0,No),...i>0?[`and ${i} more ${a}`]:[]].join(`
`)}function lu(t,{view:n,frame:a}){const i=Math.min(1,t.x*a.width/n.width),o=Math.min(1,t.y*a.height/n.height),u=Math.min(1,(t.x+t.w)*a.width/n.width),h=Math.min(1,(t.y+t.h)*a.height/n.height);return{x:i,y:o,w:u-i,h:h-o}}async function cu(t,n){const{image:a,view:i,parts:o}=t,u=`data:${a.mimeType};base64,${a.data}`,h=n&&lu(n,t);if(h&&(h.w*i.width<1||h.h*i.height<1))throw new Error("there is no page where you dragged");if(!h)return{dataUrl:u,mimeType:a.mimeType,width:i.width,height:i.height,parts:o};const f=new Image;f.src=u,await f.decode();const g=document.createElement("canvas");g.width=Math.max(1,Math.round(h.w*a.width)),g.height=Math.max(1,Math.round(h.h*a.height)),g.getContext("2d").drawImage(f,-Math.round(h.x*a.width),-Math.round(h.y*a.height));const w=g.toDataURL("image/webp",.92);return{dataUrl:w,mimeType:w.slice(5,w.indexOf(";")),width:h.w*i.width,height:h.h*i.height,parts:is(o,h)}}const uu=800;function du({sessionKey:t,capture:n,onError:a}){const[i,o]=s.useState("off"),[u,h]=s.useState(null),[f,g]=s.useState(null),[w,x]=s.useState(!1),p=s.useRef(t),c=s.useRef(0),v=s.useRef(null),T=s.useRef(0),k=s.useRef(!1),E=s.useRef(null),C=s.useRef(a);C.current=a;const _=s.useCallback(async()=>{window.clearTimeout(T.current);const F=v.current;if(v.current=null,!(!F||k.current))try{await lc(p.current,F)}catch(P){C.current(`This browser could not keep the canvas: ${P instanceof Error?P.message:String(P)}`)}},[]);s.useEffect(()=>()=>void _(),[_]);const S=()=>{E.current=null,x(!1)},U=()=>{S(),h(F=>F??++c.current),o("open")},G=()=>{var P;const F=((P=E.current)==null?void 0:P.back)??"off";S(),o(F)},te=F=>{G(),C.current(`The preview could not be captured (${F instanceof Error?F.message:String(F)}). Try again.`)};return{mode:i,mounted:u,picture:f,working:w,open:U,close:s.useCallback(()=>{E.current=null,x(!1),o("off")},[]),pick:()=>{var ae;const F=((ae=E.current)==null?void 0:ae.back)??(i==="open"?"open":"off");S();const P={run:++c.current,shot:n(),back:F};E.current=P,o("pick"),P.shot.catch(oe=>{var L;((L=E.current)==null?void 0:L.run)===P.run&&te(oe)})},take:async F=>{var ae,oe;const P=E.current;if(P){x(!0);try{const L=await cu(await P.shot,F);if(((ae=E.current)==null?void 0:ae.run)!==P.run)return;g(L),U()}catch(L){((oe=E.current)==null?void 0:oe.run)===P.run&&te(L)}}},cancel:G,placed:()=>g(null),load:async()=>{k.current=!1;try{return await uc(p.current)}catch(F){k.current=!0,C.current(`What was on the canvas could not be read, so nothing drawn now is kept: ${F instanceof Error?F.message:String(F)}`);return}},changed:F=>{v.current=F,window.clearTimeout(T.current),T.current=window.setTimeout(()=>void _(),uu)},clear:async()=>{window.clearTimeout(T.current),v.current=null,S(),g(null),h(null),o("off"),await ts(p.current)},moveTo:async F=>{const P=p.current;await _(),p.current=F,await cc(P,F)}}}const hu=`!function(t,e){"object"==typeof exports&&"undefined"!=typeof module?e(exports):"function"==typeof define&&define.amd?define(["exports"],e):e((t="undefined"!=typeof globalThis?globalThis:t||self).htmlToImage={})}(this,(function(t){"use strict";function e(t,e,n,r){return new(n||(n=Promise))((function(i,o){function u(t){try{a(r.next(t))}catch(t){o(t)}}function c(t){try{a(r.throw(t))}catch(t){o(t)}}function a(t){var e;t.done?i(t.value):(e=t.value,e instanceof n?e:new n((function(t){t(e)}))).then(u,c)}a((r=r.apply(t,e||[])).next())}))}function n(t,e){var n,r,i,o,u={label:0,sent:function(){if(1&i[0])throw i[1];return i[1]},trys:[],ops:[]};return o={next:c(0),throw:c(1),return:c(2)},"function"==typeof Symbol&&(o[Symbol.iterator]=function(){return this}),o;function c(c){return function(a){return function(c){if(n)throw new TypeError("Generator is already executing.");for(;o&&(o=0,c[0]&&(u=0)),u;)try{if(n=1,r&&(i=2&c[0]?r.return:c[0]?r.throw||((i=r.return)&&i.call(r),0):r.next)&&!(i=i.call(r,c[1])).done)return i;switch(r=0,i&&(c=[2&c[0],i.value]),c[0]){case 0:case 1:i=c;break;case 4:return u.label++,{value:c[1],done:!1};case 5:u.label++,r=c[1],c=[0];continue;case 7:c=u.ops.pop(),u.trys.pop();continue;default:if(!(i=u.trys,(i=i.length>0&&i[i.length-1])||6!==c[0]&&2!==c[0])){u=0;continue}if(3===c[0]&&(!i||c[1]>i[0]&&c[1]<i[3])){u.label=c[1];break}if(6===c[0]&&u.label<i[1]){u.label=i[1],i=c;break}if(i&&u.label<i[2]){u.label=i[2],u.ops.push(c);break}i[2]&&u.ops.pop(),u.trys.pop();continue}c=e.call(t,u)}catch(t){c=[6,t],r=0}finally{n=i=0}if(5&c[0])throw c[1];return{value:c[0]?c[1]:void 0,done:!0}}([c,a])}}}var r,i=(r=0,function(){return r+=1,"u".concat("0000".concat((Math.random()*Math.pow(36,4)<<0).toString(36)).slice(-4)).concat(r)});function o(t){for(var e=[],n=0,r=t.length;n<r;n++)e.push(t[n]);return e}var u=null;function c(t){return void 0===t&&(t={}),u||(u=t.includeStyleProperties?t.includeStyleProperties:o(window.getComputedStyle(document.documentElement)))}function a(t,e){var n=(t.ownerDocument.defaultView||window).getComputedStyle(t).getPropertyValue(e);return n?parseFloat(n.replace("px","")):0}function s(t,e){void 0===e&&(e={});var n,r,i,o=e.width||(r=a(n=t,"border-left-width"),i=a(n,"border-right-width"),n.clientWidth+r+i),u=e.height||function(t){var e=a(t,"border-top-width"),n=a(t,"border-bottom-width");return t.clientHeight+e+n}(t);return{width:o,height:u}}var l=16384;function f(t,e){return void 0===e&&(e={}),t.toBlob?new Promise((function(n){t.toBlob(n,e.type?e.type:"image/png",e.quality?e.quality:1)})):new Promise((function(n){for(var r=window.atob(t.toDataURL(e.type?e.type:void 0,e.quality?e.quality:void 0).split(",")[1]),i=r.length,o=new Uint8Array(i),u=0;u<i;u+=1)o[u]=r.charCodeAt(u);n(new Blob([o],{type:e.type?e.type:"image/png"}))}))}function h(t){return new Promise((function(e,n){var r=new Image;r.onload=function(){r.decode().then((function(){requestAnimationFrame((function(){return e(r)}))}))},r.onerror=n,r.crossOrigin="anonymous",r.decoding="async",r.src=t}))}function d(t){return e(this,void 0,void 0,(function(){return n(this,(function(e){return[2,Promise.resolve().then((function(){return(new XMLSerializer).serializeToString(t)})).then(encodeURIComponent).then((function(t){return"data:image/svg+xml;charset=utf-8,".concat(t)}))]}))}))}function v(t,r,i){return e(this,void 0,void 0,(function(){var e,o,u;return n(this,(function(n){return e="http://www.w3.org/2000/svg",o=document.createElementNS(e,"svg"),u=document.createElementNS(e,"foreignObject"),o.setAttribute("width","".concat(r)),o.setAttribute("height","".concat(i)),o.setAttribute("viewBox","0 0 ".concat(r," ").concat(i)),u.setAttribute("width","100%"),u.setAttribute("height","100%"),u.setAttribute("x","0"),u.setAttribute("y","0"),u.setAttribute("externalResourcesRequired","true"),o.appendChild(u),u.appendChild(t),[2,d(o)]}))}))}var p=function(t,e){if(t instanceof e)return!0;var n=Object.getPrototypeOf(t);return null!==n&&(n.constructor.name===e.name||p(n,e))};function g(t,e,n,r){var i=".".concat(t,":").concat(e),o=n.cssText?function(t){var e=t.getPropertyValue("content");return"".concat(t.cssText," content: '").concat(e.replace(/'|"/g,""),"';")}(n):function(t,e){return c(e).map((function(e){var n=t.getPropertyValue(e),r=t.getPropertyPriority(e);return"".concat(e,": ").concat(n).concat(r?" !important":"",";")})).join(" ")}(n,r);return document.createTextNode("".concat(i,"{").concat(o,"}"))}function m(t,e,n,r){var o=window.getComputedStyle(t,n),u=o.getPropertyValue("content");if(""!==u&&"none"!==u){var c=i();try{e.className="".concat(e.className," ").concat(c)}catch(t){return}var a=document.createElement("style");a.appendChild(g(c,n,o,r)),e.appendChild(a)}}var w="application/font-woff",y="image/jpeg",b={woff:w,woff2:w,ttf:"application/font-truetype",eot:"application/vnd.ms-fontobject",png:"image/png",jpg:y,jpeg:y,gif:"image/gif",tiff:"image/tiff",svg:"image/svg+xml",webp:"image/webp"};function S(t){var e=function(t){var e=/\\.([^./]*?)$/g.exec(t);return e?e[1]:""}(t).toLowerCase();return b[e]||""}function E(t){return-1!==t.search(/^(data:)/)}function x(t,e){return"data:".concat(e,";base64,").concat(t)}function C(t,r,i){return e(this,void 0,void 0,(function(){var e,o;return n(this,(function(n){switch(n.label){case 0:return[4,fetch(t,r)];case 1:if(404===(e=n.sent()).status)throw new Error('Resource "'.concat(e.url,'" not found'));return[4,e.blob()];case 2:return o=n.sent(),[2,new Promise((function(t,n){var r=new FileReader;r.onerror=n,r.onloadend=function(){try{t(i({res:e,result:r.result}))}catch(t){n(t)}},r.readAsDataURL(o)}))]}}))}))}var P={};function R(t,r,i){return e(this,void 0,void 0,(function(){var e,o,u,c,a;return n(this,(function(n){switch(n.label){case 0:if(e=function(t,e,n){var r=t.replace(/\\?.*/,"");return n&&(r=t),/ttf|otf|eot|woff2?/i.test(r)&&(r=r.replace(/.*\\//,"")),e?"[".concat(e,"]").concat(r):r}(t,r,i.includeQueryParams),null!=P[e])return[2,P[e]];i.cacheBust&&(t+=(/\\?/.test(t)?"&":"?")+(new Date).getTime()),n.label=1;case 1:return n.trys.push([1,3,,4]),[4,C(t,i.fetchRequestInit,(function(t){var e=t.res,n=t.result;return r||(r=e.headers.get("Content-Type")||""),function(t){return t.split(/,/)[1]}(n)}))];case 2:return u=n.sent(),o=x(u,r),[3,4];case 3:return c=n.sent(),o=i.imagePlaceholder||"",a="Failed to fetch resource: ".concat(t),c&&(a="string"==typeof c?c:c.message),a&&console.warn(a),[3,4];case 4:return P[e]=o,[2,o]}}))}))}function T(t){return e(this,void 0,void 0,(function(){var e;return n(this,(function(n){return"data:,"===(e=t.toDataURL())?[2,t.cloneNode(!1)]:[2,h(e)]}))}))}function A(t,r){return e(this,void 0,void 0,(function(){var e,i,o,u;return n(this,(function(n){switch(n.label){case 0:return t.currentSrc?(e=document.createElement("canvas"),i=e.getContext("2d"),e.width=t.clientWidth,e.height=t.clientHeight,null==i||i.drawImage(t,0,0,e.width,e.height),[2,h(e.toDataURL())]):(o=t.poster,u=S(o),[4,R(o,u,r)]);case 1:return[2,h(n.sent())]}}))}))}function k(t,r){var i;return e(this,void 0,void 0,(function(){return n(this,(function(e){switch(e.label){case 0:return e.trys.push([0,3,,4]),(null===(i=null==t?void 0:t.contentDocument)||void 0===i?void 0:i.body)?[4,I(t.contentDocument.body,r,!0)]:[3,2];case 1:return[2,e.sent()];case 2:return[3,4];case 3:return e.sent(),[3,4];case 4:return[2,t.cloneNode(!1)]}}))}))}var L=function(t){return null!=t.tagName&&"SVG"===t.tagName.toUpperCase()};function N(t,e,n){return p(e,Element)&&(function(t,e,n){var r=e.style;if(r){var i=window.getComputedStyle(t);i.cssText?(r.cssText=i.cssText,r.transformOrigin=i.transformOrigin):c(n).forEach((function(n){var o=i.getPropertyValue(n);if("font-size"===n&&o.endsWith("px")){var u=Math.floor(parseFloat(o.substring(0,o.length-2)))-.1;o="".concat(u,"px")}p(t,HTMLIFrameElement)&&"display"===n&&"inline"===o&&(o="block"),"d"===n&&e.getAttribute("d")&&(o="path(".concat(e.getAttribute("d"),")")),r.setProperty(n,o,i.getPropertyPriority(n))}))}}(t,e,n),function(t,e,n){m(t,e,":before",n),m(t,e,":after",n)}(t,e,n),function(t,e){p(t,HTMLTextAreaElement)&&(e.innerHTML=t.value),p(t,HTMLInputElement)&&e.setAttribute("value",t.value)}(t,e),function(t,e){if(p(t,HTMLSelectElement)){var n=e,r=Array.from(n.children).find((function(e){return t.value===e.getAttribute("value")}));r&&r.setAttribute("selected","")}}(t,e)),e}function I(t,r,i){return e(this,void 0,void 0,(function(){return n(this,(function(u){return i||!r.filter||r.filter(t)?[2,Promise.resolve(t).then((function(t){return function(t,r){return e(this,void 0,void 0,(function(){return n(this,(function(e){return p(t,HTMLCanvasElement)?[2,T(t)]:p(t,HTMLVideoElement)?[2,A(t,r)]:p(t,HTMLIFrameElement)?[2,k(t,r)]:[2,t.cloneNode(L(t))]}))}))}(t,r)})).then((function(i){return function(t,r,i){var u,c;return e(this,void 0,void 0,(function(){var e;return n(this,(function(n){switch(n.label){case 0:return L(r)?[2,r]:(e=[],0===(e=null!=(a=t).tagName&&"SLOT"===a.tagName.toUpperCase()&&t.assignedNodes?o(t.assignedNodes()):p(t,HTMLIFrameElement)&&(null===(u=t.contentDocument)||void 0===u?void 0:u.body)?o(t.contentDocument.body.childNodes):o((null!==(c=t.shadowRoot)&&void 0!==c?c:t).childNodes)).length||p(t,HTMLVideoElement)?[2,r]:[4,e.reduce((function(t,e){return t.then((function(){return I(e,i)})).then((function(t){t&&r.appendChild(t)}))}),Promise.resolve())]);case 1:return n.sent(),[2,r]}var a}))}))}(t,i,r)})).then((function(e){return N(t,e,r)})).then((function(t){return function(t,r){return e(this,void 0,void 0,(function(){var e,i,o,u,c,a,s,l,f,h,d,v,p;return n(this,(function(n){switch(n.label){case 0:if(0===(e=t.querySelectorAll?t.querySelectorAll("use"):[]).length)return[2,t];i={},p=0,n.label=1;case 1:return p<e.length?(o=e[p],(u=o.getAttribute("xlink:href"))?(c=t.querySelector(u),a=document.querySelector(u),c||!a||i[u]?[3,3]:(s=i,l=u,[4,I(a,r,!0)])):[3,3]):[3,4];case 2:s[l]=n.sent(),n.label=3;case 3:return p++,[3,1];case 4:if((f=Object.values(i)).length){for(h="http://www.w3.org/1999/xhtml",(d=document.createElementNS(h,"svg")).setAttribute("xmlns",h),d.style.position="absolute",d.style.width="0",d.style.height="0",d.style.overflow="hidden",d.style.display="none",v=document.createElementNS(h,"defs"),d.appendChild(v),p=0;p<f.length;p++)v.appendChild(f[p]);t.appendChild(d)}return[2,t]}}))}))}(t,r)}))]:[2,null]}))}))}var D=/url\\((['"]?)([^'"]+?)\\1\\)/g,H=/url\\([^)]+\\)\\s*format\\((["']?)([^"']+)\\1\\)/g,M=/src:\\s*(?:url\\([^)]+\\)\\s*format\\([^)]+\\)[,;]\\s*)+/g;function F(t,r,i,o,u){return e(this,void 0,void 0,(function(){var e,c,a,s;return n(this,(function(n){switch(n.label){case 0:return n.trys.push([0,5,,6]),e=i?function(t,e){if(t.match(/^[a-z]+:\\/\\//i))return t;if(t.match(/^\\/\\//))return window.location.protocol+t;if(t.match(/^[a-z]+:/i))return t;var n=document.implementation.createHTMLDocument(),r=n.createElement("base"),i=n.createElement("a");return n.head.appendChild(r),n.body.appendChild(i),e&&(r.href=e),i.href=t,i.href}(r,i):r,c=S(r),a=void 0,u?[4,u(e)]:[3,2];case 1:return s=n.sent(),a=x(s,c),[3,4];case 2:return[4,R(e,c,o)];case 3:a=n.sent(),n.label=4;case 4:return[2,t.replace((l=r,f=l.replace(/([.*+?^\${}()|\\[\\]\\/\\\\])/g,"\\\\$1"),new RegExp("(url\\\\(['\\"]?)(".concat(f,")(['\\"]?\\\\))"),"g")),"$1".concat(a,"$3"))];case 5:return n.sent(),[3,6];case 6:return[2,t]}var l,f}))}))}function V(t){return-1!==t.search(D)}function q(t,r,i){return e(this,void 0,void 0,(function(){var e,o;return n(this,(function(n){return V(t)?(e=function(t,e){var n=e.preferredFontFormat;return n?t.replace(M,(function(t){for(;;){var e=H.exec(t)||[],r=e[0],i=e[2];if(!i)return"";if(i===n)return"src: ".concat(r,";")}})):t}(t,i),o=function(t){var e=[];return t.replace(D,(function(t,n,r){return e.push(r),t})),e.filter((function(t){return!E(t)}))}(e),[2,o.reduce((function(t,e){return t.then((function(t){return F(t,e,r,i)}))}),Promise.resolve(e))]):[2,t]}))}))}function U(t,r,i){var o;return e(this,void 0,void 0,(function(){var e,u;return n(this,(function(n){switch(n.label){case 0:return(e=null===(o=r.style)||void 0===o?void 0:o.getPropertyValue(t))?[4,q(e,null,i)]:[3,2];case 1:return u=n.sent(),r.style.setProperty(t,u,r.style.getPropertyPriority(t)),[2,!0];case 2:return[2,!1]}}))}))}function j(t,r){return e(this,void 0,void 0,(function(){var e,i;return n(this,(function(n){switch(n.label){case 0:return[4,U("background",t,r)];case 1:return n.sent()?[3,3]:[4,U("background-image",t,r)];case 2:n.sent(),n.label=3;case 3:return[4,U("mask",t,r)];case 4:return(i=n.sent())?[3,6]:[4,U("-webkit-mask",t,r)];case 5:i=n.sent(),n.label=6;case 6:return(e=i)?[3,8]:[4,U("mask-image",t,r)];case 7:e=n.sent(),n.label=8;case 8:return e?[3,10]:[4,U("-webkit-mask-image",t,r)];case 9:n.sent(),n.label=10;case 10:return[2]}}))}))}function O(t,r){return e(this,void 0,void 0,(function(){var e,i,o;return n(this,(function(n){switch(n.label){case 0:return(e=p(t,HTMLImageElement))&&!E(t.src)||p(t,SVGImageElement)&&!E(t.href.baseVal)?[4,R(i=e?t.src:t.href.baseVal,S(i),r)]:[2];case 1:return o=n.sent(),[4,new Promise((function(n,i){t.onload=n,t.onerror=r.onImageErrorHandler?function(){for(var t=[],e=0;e<arguments.length;e++)t[e]=arguments[e];try{n(r.onImageErrorHandler.apply(r,t))}catch(t){i(t)}}:i;var u=t;u.decode&&(u.decode=n),"lazy"===u.loading&&(u.loading="eager"),e?(t.srcset="",t.src=o):t.href.baseVal=o}))];case 2:return n.sent(),[2]}}))}))}function B(t,r){return e(this,void 0,void 0,(function(){var e,i;return n(this,(function(n){switch(n.label){case 0:return e=o(t.childNodes),i=e.map((function(t){return z(t,r)})),[4,Promise.all(i).then((function(){return t}))];case 1:return n.sent(),[2]}}))}))}function z(t,r){return e(this,void 0,void 0,(function(){return n(this,(function(e){switch(e.label){case 0:return p(t,Element)?[4,j(t,r)]:[3,4];case 1:return e.sent(),[4,O(t,r)];case 2:return e.sent(),[4,B(t,r)];case 3:e.sent(),e.label=4;case 4:return[2]}}))}))}var W={};function $(t){return e(this,void 0,void 0,(function(){var e,r;return n(this,(function(n){switch(n.label){case 0:return null!=(e=W[t])?[2,e]:[4,fetch(t)];case 1:return[4,n.sent().text()];case 2:return r=n.sent(),e={url:t,cssText:r},W[t]=e,[2,e]}}))}))}function G(t,r){return e(this,void 0,void 0,(function(){var i,o,u,c,a=this;return n(this,(function(s){return i=t.cssText,o=/url\\(["']?([^"')]+)["']?\\)/g,u=i.match(/url\\([^)]+\\)/g)||[],c=u.map((function(u){return e(a,void 0,void 0,(function(){var e;return n(this,(function(n){return(e=u.replace(o,"$1")).startsWith("https://")||(e=new URL(e,t.url).href),[2,C(e,r.fetchRequestInit,(function(t){var e=t.result;return i=i.replace(u,"url(".concat(e,")")),[u,e]}))]}))}))})),[2,Promise.all(c).then((function(){return i}))]}))}))}function _(t){if(null==t)return[];for(var e=[],n=t.replace(/(\\/\\*[\\s\\S]*?\\*\\/)/gi,""),r=new RegExp("((@.*?keyframes [\\\\s\\\\S]*?){([\\\\s\\\\S]*?}\\\\s*?)})","gi");;){if(null===(u=r.exec(n)))break;e.push(u[0])}n=n.replace(r,"");for(var i=/@import[\\s\\S]*?url\\([^)]*\\)[\\s\\S]*?;/gi,o=new RegExp("((\\\\s*?(?:\\\\/\\\\*[\\\\s\\\\S]*?\\\\*\\\\/)?\\\\s*?@media[\\\\s\\\\S]*?){([\\\\s\\\\S]*?)}\\\\s*?})|(([\\\\s\\\\S]*?){([\\\\s\\\\S]*?)})","gi");;){var u;if(null===(u=i.exec(n))){if(null===(u=o.exec(n)))break;i.lastIndex=o.lastIndex}else o.lastIndex=i.lastIndex;e.push(u[0])}return e}function J(t,r){return e(this,void 0,void 0,(function(){var e,i;return n(this,(function(n){return e=[],i=[],t.forEach((function(e){if("cssRules"in e)try{o(e.cssRules||[]).forEach((function(t,n){if(t.type===CSSRule.IMPORT_RULE){var o=n+1,u=$(t.href).then((function(t){return G(t,r)})).then((function(t){return _(t).forEach((function(t){try{e.insertRule(t,t.startsWith("@import")?o+=1:e.cssRules.length)}catch(e){console.error("Error inserting rule from remote css",{rule:t,error:e})}}))})).catch((function(t){console.error("Error loading remote css",t.toString())}));i.push(u)}}))}catch(o){var n=t.find((function(t){return null==t.href}))||document.styleSheets[0];null!=e.href&&i.push($(e.href).then((function(t){return G(t,r)})).then((function(t){return _(t).forEach((function(t){n.insertRule(t,n.cssRules.length)}))})).catch((function(t){console.error("Error loading remote stylesheet",t)}))),console.error("Error inlining remote css file",o)}})),[2,Promise.all(i).then((function(){return t.forEach((function(t){if("cssRules"in t)try{o(t.cssRules||[]).forEach((function(t){e.push(t)}))}catch(e){console.error("Error while reading CSS rules from ".concat(t.href),e)}})),e}))]}))}))}function Q(t){return t.filter((function(t){return t.type===CSSRule.FONT_FACE_RULE})).filter((function(t){return V(t.style.getPropertyValue("src"))}))}function X(t,r){return e(this,void 0,void 0,(function(){return n(this,(function(e){switch(e.label){case 0:if(null==t.ownerDocument)throw new Error("Provided element is not within a Document");return[4,J(o(t.ownerDocument.styleSheets),r)];case 1:return[2,Q(e.sent())]}}))}))}function K(t){return t.trim().replace(/["']/g,"")}function Y(t,r){return e(this,void 0,void 0,(function(){var e,i;return n(this,(function(n){switch(n.label){case 0:return[4,X(t,r)];case 1:return e=n.sent(),i=function(t){var e=new Set;return function t(n){(n.style.fontFamily||getComputedStyle(n).fontFamily).split(",").forEach((function(t){e.add(K(t))})),Array.from(n.children).forEach((function(e){e instanceof HTMLElement&&t(e)}))}(t),e}(t),[4,Promise.all(e.filter((function(t){return i.has(K(t.style.fontFamily))})).map((function(t){var e=t.parentStyleSheet?t.parentStyleSheet.href:null;return q(t.cssText,e,r)})))];case 2:return[2,n.sent().join("\\n")]}}))}))}function Z(t,r){return e(this,void 0,void 0,(function(){var e,i,o,u,c;return n(this,(function(n){switch(n.label){case 0:return null==r.fontEmbedCSS?[3,1]:(i=r.fontEmbedCSS,[3,5]);case 1:return r.skipFonts?(o=null,[3,4]):[3,2];case 2:return[4,Y(t,r)];case 3:o=n.sent(),n.label=4;case 4:i=o,n.label=5;case 5:return(e=i)&&(u=document.createElement("style"),c=document.createTextNode(e),u.appendChild(c),t.firstChild?t.insertBefore(u,t.firstChild):t.appendChild(u)),[2]}}))}))}function tt(t,r){return void 0===r&&(r={}),e(this,void 0,void 0,(function(){var e,i,o,u;return n(this,(function(n){switch(n.label){case 0:return e=s(t,r),i=e.width,o=e.height,[4,I(t,r,!0)];case 1:return[4,Z(u=n.sent(),r)];case 2:return n.sent(),[4,z(u,r)];case 3:return n.sent(),function(t,e){var n=t.style;e.backgroundColor&&(n.backgroundColor=e.backgroundColor),e.width&&(n.width="".concat(e.width,"px")),e.height&&(n.height="".concat(e.height,"px"));var r=e.style;null!=r&&Object.keys(r).forEach((function(t){n[t]=r[t]}))}(u,r),[4,v(u,i,o)];case 4:return[2,n.sent()]}}))}))}function et(t,r){return void 0===r&&(r={}),e(this,void 0,void 0,(function(){var e,i,o,u,c,a,f,d,v;return n(this,(function(n){switch(n.label){case 0:return e=s(t,r),i=e.width,o=e.height,[4,tt(t,r)];case 1:return[4,h(n.sent())];case 2:return u=n.sent(),c=document.createElement("canvas"),a=c.getContext("2d"),f=r.pixelRatio||function(){var t,e;try{e=process}catch(t){}var n=e&&e.env?e.env.devicePixelRatio:null;return n&&(t=parseInt(n,10),Number.isNaN(t)&&(t=1)),t||window.devicePixelRatio||1}(),d=r.canvasWidth||i,v=r.canvasHeight||o,c.width=d*f,c.height=v*f,r.skipAutoScale||function(t){(t.width>l||t.height>l)&&(t.width>l&&t.height>l?t.width>t.height?(t.height*=l/t.width,t.width=l):(t.width*=l/t.height,t.height=l):t.width>l?(t.height*=l/t.width,t.width=l):(t.width*=l/t.height,t.height=l))}(c),c.style.width="".concat(d),c.style.height="".concat(v),r.backgroundColor&&(a.fillStyle=r.backgroundColor,a.fillRect(0,0,c.width,c.height)),a.drawImage(u,0,0,c.width,c.height),[2,c]}}))}))}t.getFontEmbedCSS=function(t,r){return void 0===r&&(r={}),e(this,void 0,void 0,(function(){return n(this,(function(e){return[2,Y(t,r)]}))}))},t.toBlob=function(t,r){return void 0===r&&(r={}),e(this,void 0,void 0,(function(){return n(this,(function(e){switch(e.label){case 0:return[4,et(t,r)];case 1:return[4,f(e.sent())];case 2:return[2,e.sent()]}}))}))},t.toCanvas=et,t.toJpeg=function(t,r){return void 0===r&&(r={}),e(this,void 0,void 0,(function(){return n(this,(function(e){switch(e.label){case 0:return[4,et(t,r)];case 1:return[2,e.sent().toDataURL("image/jpeg",r.quality||1)]}}))}))},t.toPixelData=function(t,r){return void 0===r&&(r={}),e(this,void 0,void 0,(function(){var e,i,o,u;return n(this,(function(n){switch(n.label){case 0:return e=s(t,r),i=e.width,o=e.height,[4,et(t,r)];case 1:return u=n.sent(),[2,u.getContext("2d").getImageData(0,0,i,o).data]}}))}))},t.toPng=function(t,r){return void 0===r&&(r={}),e(this,void 0,void 0,(function(){return n(this,(function(e){switch(e.label){case 0:return[4,et(t,r)];case 1:return[2,e.sent().toDataURL()]}}))}))},t.toSvg=tt}));
//# sourceMappingURL=html-to-image.js.map
`,fu=`/**
 * Aero's DOM engine — flatten a document into a numbered map of what's on
 * screen, and act on it the way a user would.
 *
 * ONE copy, TWO hosts, because the logic is fiddly enough that two would
 * drift: which elements are worth an index, hit-testing what is actually on
 * top, the W3C pointer order that makes delegated handlers fire, and the
 * prototype-setter dance that makes React notice a typed value. Fixing any
 * of those in one copy and not the other is a bug nobody would see.
 *
 *   1. The Builder's preview iframe. frontend/src/lib/previewShim.ts imports
 *      this file's source with Vite's \`?raw\` and splices it into the
 *      previewed document as an inline script, wrapping \`act()\` in a
 *      postMessage transport. Nothing in this file may contain the string
 *      that closes a script element, or it would end that script early.
 *      That iframe is sandboxed
 *      WITHOUT allow-same-origin, so the parent cannot touch its document at
 *      all and everything must cross as messages.
 *   2. A real tab. background.js injects this file with
 *      \`chrome.scripting.executeScript({files})\` and then calls \`act()\` in a
 *      second injection. \`executeScript\` is not page eval, so no CSP or
 *      Trusted Types policy applies — which is the only reason this can run
 *      on pages that refuse evaluated source.
 *
 * The two differ in exactly one behaviour, \`mode\`: see \`guards\`.
 *
 * State (\`selectorMap\`, \`generation\`) is closure-scoped in the IIFE below and
 * lasts as long as the document — \`window.__aeroDom\` exposes only \`act\` and
 * \`currentGeneration\`, and is also the re-injection guard. Both hosts inject
 * this more than once into the same document, so re-running it would reset
 * the selector map mid-turn.
 *
 * Indexes come from a map rebuilt on every read, tagged with a \`generation\`;
 * an indexed op carrying a stale generation is refused rather than acted on —
 * without that check a second action in the same model turn would silently
 * hit whatever element inherited that index.
 *
 * Scoped to a single same-realm document on purpose: no cross-frame
 * coordinate translation, and no addressing scheme beyond those indices.
 */
(function(){
// Idempotent: both hosts may inject this more than once into the same
// document, and re-running it would reset the selector map mid-turn.
if(window.__aeroDom)return;

var selectorMap=new Map();
var generation=0;
var seen=new WeakSet();
var firstRead=true;
var BUDGET=5000;
var ATTRS=['id','name','type','role','aria-label','aria-labelledby','placeholder','href','title','alt','for','disabled','required','aria-expanded','aria-checked','aria-selected'];

// Every wait an action makes goes through waitMs, so this is where an action
// stops once its page has been left. Chrome may keep a page it leaves in its
// back/forward cache, frozen, and Back wakes it with the action still
// waiting: the worker answered for that action long ago, so a click carried
// out then would go unreported. A wait the page was left during throws
// instead.
var left=0;
addEventListener('pagehide',function(){left++;});
function waitMs(ms){
  var at=left;
  return new Promise(function(resolve,reject){
    setTimeout(function(){
      if(left===at)resolve();
      else reject(new Error('the page was left before the action finished. Read the page again to see where it stands.'));
    },ms);
  });
}
function clean(s){return String(s==null?'':s).replace(/\\s+/g,' ').trim();}

function hidden(el){
  var cs=getComputedStyle(el);
  if(cs.display==='none')return true;
  if(cs.visibility==='hidden'||cs.visibility==='collapse')return true;
  if(el.getAttribute('aria-hidden')==='true')return true;
  if(el.hasAttribute('inert'))return true;
  return false;
}
function hasBox(el){var r=el.getBoundingClientRect();return r.width>0&&r.height>0;}
function inViewport(el){
  var r=el.getBoundingClientRect();
  return r.bottom>0&&r.right>0&&r.top<innerHeight&&r.left<innerWidth;
}
// Elements buried under a modal/backdrop shouldn't be offered as targets.
function onTop(el){
  var r=el.getBoundingClientRect();
  var x=r.left+r.width/2,y=r.top+r.height/2;
  if(x<0||y<0||x>innerWidth||y>innerHeight)return true;
  var hit=document.elementFromPoint(x,y);
  if(!hit)return true;
  return el.contains(hit)||hit.contains(el);
}
function isScrollable(el){
  var cs=getComputedStyle(el);
  return (/(auto|scroll|overlay)/.test(cs.overflowY)&&el.scrollHeight>el.clientHeight+4)||
         (/(auto|scroll|overlay)/.test(cs.overflowX)&&el.scrollWidth>el.clientWidth+4);
}
var ROLES={button:1,link:1,checkbox:1,radio:1,tab:1,menuitem:1,menuitemcheckbox:1,menuitemradio:1,switch:1,combobox:1,option:1,textbox:1,searchbox:1,slider:1};
// Native controls stay indexable even inside another interactive element
// (an <input> inside a <label>); the fuzzy signals below do not, or every
// <span> inside a button inherits cursor:pointer and gets its own index.
function isNative(el){
  var tag=el.tagName.toLowerCase();
  if(el.disabled)return false;
  if(tag==='a')return el.hasAttribute('href');
  if(tag==='button'||tag==='input'||tag==='textarea'||tag==='select'||tag==='summary')return true;
  if(tag==='label')return el.hasAttribute('for');
  if(el.isContentEditable)return true;
  return false;
}
function isFuzzy(el){
  if(el.disabled)return false;
  var role=el.getAttribute('role');
  if(role&&ROLES[role.toLowerCase()])return true;
  if(el.hasAttribute('onclick'))return true;
  var ti=el.getAttribute('tabindex');
  if(ti!==null&&parseInt(ti,10)>=0)return true;
  if(getComputedStyle(el).cursor==='pointer')return true;
  return false;
}

function attrsOf(el){
  var out='',tag=el.tagName.toLowerCase();
  for(var i=0;i<ATTRS.length;i++){
    var a=ATTRS[i],v=el.getAttribute(a);
    if(v===null||v==='')continue;
    v=clean(v);
    if(v.length>60)v=v.slice(0,60)+'\\u2026';
    out+=' '+a+'="'+v+'"';
  }
  if(tag==='input'||tag==='textarea'||tag==='select'){
    var lv=el.value;
    if(lv)out+=' value="'+clean(lv).slice(0,60)+'"';
    if(el.checked)out+=' checked';
  }
  if(isScrollable(el))out+=' scrollable';
  return out;
}
function ownText(el){
  var s='';
  for(var i=0;i<el.childNodes.length;i++){
    var n=el.childNodes[i];
    if(n.nodeType===3)s+=n.nodeValue;
  }
  return clean(s);
}
function labelOf(el){
  var t=ownText(el);
  if(!t)t=clean(el.textContent);
  return t.length>80?t.slice(0,80)+'\\u2026':t;
}

function buildTree(){
  selectorMap=new Map();
  generation++;
  var entries=[],idx=0;
  function walk(el,depth,inInteractive){
    var tag=el.tagName.toLowerCase();
    if(tag==='script'||tag==='style'||tag==='noscript'||tag==='template'||tag==='head')return;
    if(el.getAttribute('data-aero-shim')==='1')return;
    if(hidden(el))return;
    var act=(isNative(el)||(!inInteractive&&isFuzzy(el))||isScrollable(el))&&hasBox(el)&&onTop(el);
    if(act){
      var i=idx++;
      selectorMap.set(i,el);
      var fresh=!firstRead&&!seen.has(el);
      seen.add(el);
      entries.push({line:(fresh?'*':'')+'['+i+']<'+tag+attrsOf(el)+'>'+labelOf(el),depth:depth,vp:inViewport(el)});
    }else{
      var t=ownText(el);
      if(t)entries.push({line:t.length>120?t.slice(0,120)+'\\u2026':t,depth:depth,vp:inViewport(el)});
    }
    var kids=el.children;
    for(var k=0;k<kids.length;k++)walk(kids[k],depth+1,inInteractive||act);
  }
  if(document.body)walk(document.body,0,false);
  firstRead=false;

  function render(list){
    var out=[];
    for(var i=0;i<list.length;i++){
      var pad='',d=Math.min(list[i].depth,8);
      for(var j=0;j<d;j++)pad+='  ';
      out.push(pad+list[i].line);
    }
    return out.join('\\n');
  }
  var text=render(entries),truncated=false,note;
  if(text.length>BUDGET){
    var vp=[],off=0;
    for(var i=0;i<entries.length;i++){if(entries[i].vp)vp.push(entries[i]);else off++;}
    text=render(vp);
    truncated=true;
    note=off+' off-screen element(s) omitted — scroll to bring them into view';
    if(text.length>BUDGET){
      text=text.slice(0,BUDGET)+'\\n\\u2026(truncated)';
      note='output too large; some on-screen elements omitted too';
    }
  }
  var st={
    title:document.title||'',
    scroll_y:Math.round(scrollY),
    page_height:Math.round(document.documentElement.scrollHeight),
    viewport_height:Math.round(innerHeight),
    interactive_count:idx,
    elements:text
  };
  if(truncated){st.truncated=true;st.note=note;}
  return st;
}

function highlight(el){
  var r=el.getBoundingClientRect();
  var b=document.createElement('div');
  b.setAttribute('data-aero-shim','1');
  b.style.cssText='position:fixed;pointer-events:none;z-index:2147483647;'+
    'border:2px solid #ff5a3c;background:rgba(255,90,60,.14);border-radius:3px;'+
    'box-shadow:0 0 0 2px rgba(255,90,60,.22);transition:opacity .18s ease;'+
    'top:'+r.top+'px;left:'+r.left+'px;width:'+r.width+'px;height:'+r.height+'px;';
  (document.body||document.documentElement).appendChild(b);
  return function(){
    b.style.opacity='0';
    setTimeout(function(){if(b.parentNode)b.parentNode.removeChild(b);},220);
  };
}

// For the duration of one agent action, swap out the things that would
// block this document's JS thread (modal dialogs) — and, in 'record' mode,
// the things that would destroy it (navigation, form submit) — for
// recorders. The agent gets told what would have happened.
//
// 'record' is the preview: navigating there tears down the document the
// agent is building, taking the selector map with it, so it is reported
// instead of performed. 'allow' is a real tab, where navigating IS the
// point and the caller handles the document going away. The dialog
// recorders run in BOTH modes regardless — a real alert() blocks the
// frame's JS thread, which would hang the op rather than merely lose it.
//
// What confirm() answers differs by mode, though. In the preview a yes lets
// the agent exercise the flow it is building. On a real page confirm() is
// the site's own last check before something irreversible — "Delete this
// record?" — and the agent has been told never to take such a step without
// asking the user. So there it answers Cancel: the recoverable outcome. The
// model reads the recorded dialog, tells the user, and asks. prompt() is
// dismissed the same way for the same reason.
//
// The page's own dialogs are kept once, by the first action whose guards go
// up, and put back by the last whose come down. A page Back woke can still
// be cleaning up an old action when a new one starts (see waitMs), and each
// putting back what it found would leave an action's recorders as the page's
// dialogs for good.
var ownDialogs=null,guarded=0;
function guards(mode){
  var real=mode==='allow';
  var fx={dialogs:[]};
  if(!guarded++)ownDialogs={alert:window.alert,confirm:window.confirm,prompt:window.prompt};
  window.alert=function(m){fx.dialogs.push({kind:'alert',message:clean(m).slice(0,300)});};
  window.confirm=function(m){fx.dialogs.push({kind:'confirm',message:clean(m).slice(0,300),answered:!real});return !real;};
  window.prompt=function(m){fx.dialogs.push({kind:'prompt',message:clean(m).slice(0,300),answered:real?null:''});return real?null:'';};
  function onSubmit(e){
    var f=e.target;
    e.preventDefault();
    var fields={};
    try{
      new FormData(f).forEach(function(v,k){fields[k]=typeof v==='string'?v.slice(0,200):'[file]';});
    }catch(err){}
    fx.would_submit={
      action:f.getAttribute('action')||location.href,
      method:(f.getAttribute('method')||'get').toLowerCase(),
      fields:fields
    };
  }
  function onClick(e){
    var a=e.target&&e.target.closest?e.target.closest('a[href]'):null;
    if(!a)return;
    var href=a.getAttribute('href')||'';
    if(!href||href.charAt(0)==='#')return;
    if(href.slice(0,11).toLowerCase()==='javascript:')return;
    e.preventDefault();
    fx.would_navigate={href:a.href,target:a.getAttribute('target')||'_self'};
  }
  var recording=mode!=='allow';
  if(recording){
    document.addEventListener('submit',onSubmit,true);
    document.addEventListener('click',onClick,true);
  }
  return {fx:fx,remove:function(){
    if(recording){
      document.removeEventListener('submit',onSubmit,true);
      document.removeEventListener('click',onClick,true);
    }
    if(--guarded)return;
    window.alert=ownDialogs.alert;window.confirm=ownDialogs.confirm;window.prompt=ownDialogs.prompt;
    ownDialogs=null;
  }};
}

// W3C pointer/mouse order. Dispatching on the hit-tested innermost node is
// what makes delegated handlers (and most component libraries) respond.
async function doClick(el,pause){
  var r=el.getBoundingClientRect();
  var x=r.left+r.width/2,y=r.top+r.height/2;
  var hit=document.elementFromPoint(x,y);
  var t=(hit&&el.contains(hit))?hit:el;
  var po={bubbles:true,cancelable:true,clientX:x,clientY:y,pointerType:'mouse',isPrimary:true};
  var mo={bubbles:true,cancelable:true,clientX:x,clientY:y,button:0};
  t.dispatchEvent(new PointerEvent('pointerover',po));
  t.dispatchEvent(new MouseEvent('mouseover',mo));
  t.dispatchEvent(new PointerEvent('pointerdown',po));
  t.dispatchEvent(new MouseEvent('mousedown',mo));
  try{el.focus({preventScroll:true});}catch(e){}
  t.dispatchEvent(new PointerEvent('pointerup',po));
  t.dispatchEvent(new MouseEvent('mouseup',mo));
  t.click();
  await pause(150);
}

function nativeSetter(el){
  var proto=(el.tagName.toLowerCase()==='textarea')?HTMLTextAreaElement.prototype:HTMLInputElement.prototype;
  var d=Object.getOwnPropertyDescriptor(proto,'value');
  return d&&d.set;
}
async function doInput(el,text,pause){
  var tag=el.tagName.toLowerCase();
  if(tag!=='input'&&tag!=='textarea'&&!el.isContentEditable){
    throw new Error('element at that index is a <'+tag+'>, not a text field');
  }
  // A real wait in a page nobody can see too, where it costs a second: with
  // none between the click and the typing, a field that reformats itself a
  // moment after it takes the click wrote its old value over what was typed.
  await doClick(el,waitMs);
  // The click, or what it set off, may have put another field in this one's
  // place: typing into the old one would do nothing and report success.
  if(!el.isConnected)throw staleError();
  if(el.isContentEditable){
    if(el.dispatchEvent(new InputEvent('beforeinput',{bubbles:true,cancelable:true,inputType:'insertText',data:text}))){
      el.innerText=text;
      el.dispatchEvent(new InputEvent('input',{bubbles:true,inputType:'insertText',data:text}));
    }
    if(el.innerText.trim()!==String(text).trim()){
      // Editors that ignore synthetic events (Slate, Quill) still honour execCommand.
      el.focus();
      var sel=getSelection(),rg=document.createRange();
      rg.selectNodeContents(el);
      sel.removeAllRanges();sel.addRange(rg);
      document.execCommand('delete',false);
      document.execCommand('insertText',false,text);
    }
    el.dispatchEvent(new Event('change',{bubbles:true}));
  }else{
    // React overrides the value setter on the instance; going through the
    // prototype setter is what makes it notice the change.
    var s=nativeSetter(el);
    if(s)s.call(el,text);else el.value=text;
    el.dispatchEvent(new Event('input',{bubbles:true}));
    el.dispatchEvent(new Event('change',{bubbles:true}));
  }
  await pause(100);
}

async function doSelect(el,optionText,pause){
  if(el.tagName.toLowerCase()!=='select'){
    throw new Error('element at that index is a <'+el.tagName.toLowerCase()+'>, not a native <select>. '+
      'For a custom dropdown: click it to open, read the page again, then click the option.');
  }
  var opts=Array.prototype.slice.call(el.options);
  var want=clean(optionText),hit=null;
  for(var i=0;i<opts.length&&!hit;i++)if(clean(opts[i].textContent)===want)hit=opts[i];
  for(var i=0;i<opts.length&&!hit;i++)if(clean(opts[i].textContent).toLowerCase()===want.toLowerCase())hit=opts[i];
  if(!hit){
    var names=opts.map(function(o){return '"'+clean(o.textContent)+'"';}).join(', ');
    throw new Error('no option matching "'+want+'". Options: '+names);
  }
  el.value=hit.value;
  el.dispatchEvent(new Event('input',{bubbles:true}));
  el.dispatchEvent(new Event('change',{bubbles:true}));
  await pause(100);
}

async function doScroll(dir,amount,el){
  var n=(typeof amount==='number'&&isFinite(amount)&&amount>0)?amount:400;
  var dy=dir==='down'?n:dir==='up'?-n:0;
  var dx=dir==='right'?n:dir==='left'?-n:0;
  if(!dy&&!dx)throw new Error('direction must be one of: up, down, left, right');
  if(el){
    var c=el;
    for(var i=0;c&&i<12;i++){
      var cs=getComputedStyle(c);
      var okY=dy&&/(auto|scroll|overlay)/.test(cs.overflowY)&&c.scrollHeight>c.clientHeight;
      var okX=dx&&/(auto|scroll|overlay)/.test(cs.overflowX)&&c.scrollWidth>c.clientWidth;
      if(okY||okX){
        var before=okY?c.scrollTop:c.scrollLeft;
        c.scrollBy({top:okY?dy:0,left:okY?0:dx,behavior:'instant'});
        await waitMs(100);
        var moved=(okY?c.scrollTop:c.scrollLeft)-before;
        return 'scrolled <'+c.tagName.toLowerCase()+'> container by '+Math.round(moved)+'px';
      }
      if(c===document.body||c===document.documentElement)break;
      c=c.parentElement;
    }
    await waitMs(100);
    return 'that element has no scrollable container; nothing scrolled';
  }
  var by=scrollY,bx=scrollX;
  // As in withHighlight: scrolled smoothly, the page had hardly moved by the
  // read below, which then said it was at its end.
  scrollBy({left:dx,top:dy,behavior:'instant'});
  await waitMs(120);
  var moved=dy?scrollY-by:scrollX-bx;
  if(Math.abs(moved)<1){
    return dy>0?'already at the bottom of the page':dy<0?'already at the top of the page':'cannot scroll further that way';
  }
  return 'scrolled page by '+Math.round(moved)+'px';
}

// An action shows itself to whoever watches the page: its element
// highlighted before it acts and for a moment after. A page nobody can see,
// such as the background tab the Helper browses in, gets no show. Chrome
// fires a hidden page's timers about once a second, so each wait cost a
// second there, and a click took six. Unseen, an action has no highlight and
// skips the waits that let a person follow it, and makes its waits for the
// page (fn's pauses, the one here, and act's before its read) as one wait,
// as long as those together, with the guards still up. Its steps then run
// back to back, with no task between them (but after the click of an
// input_text, doInput), so the page can only be left during a wait, where
// waitMs sees it. Its element is scrolled into view
// all the same, so that the click hit-tests where a person's would land.
async function withHighlight(el,fn,mode,shown){
  var owed=0;
  function pause(ms){
    if(shown)return waitMs(ms);
    owed+=ms;
    return Promise.resolve();
  }
  // 'instant': 'auto' takes the page's own scroll-behavior, and one that
  // scrolls smoothly had not moved when an unseen action clicked, so the click
  // landed off the screen.
  el.scrollIntoView({block:'center',inline:'nearest',behavior:'instant'});
  if(shown)await waitMs(90);
  var off=shown?highlight(el):function(){},g,err=null;
  // In finally: a wait throws once the page has been left (waitMs), and the
  // page Back brings back must have its own dialogs and no highlight.
  try{
    if(shown)await waitMs(380);
    g=guards(mode);
    try{
      try{await fn(pause);}catch(e){err=e;}
      await waitMs(shown?120:owed+120+120);
    }finally{g.remove();}
    if(shown)await waitMs(220);
  }finally{off();}
  if(err)throw err;
  var fx=g.fx;
  if(!fx.dialogs.length)delete fx.dialogs;
  return (fx.dialogs||fx.would_submit||fx.would_navigate)?fx:null;
}

function staleError(){
  return new Error('stale_index: the page changed since that snapshot. Read the page again and use a fresh index.');
}
/**
 * Run one op and return its result. Throws on a bad index, a stale
 * generation, or an op the element can't take — the caller reports the
 * message.
 *
 * \`mode\` is 'record' (preview: report navigation instead of performing it)
 * or 'allow' (real tab). \`generation\` is the snapshot the caller pinned; it
 * is required for any op addressing an element by index, and undefined for
 * a plain read.
 */
async function act(op,args,generation_,mode){
  args=args||{};
  // Whether anyone can see the page (see withHighlight), read once, so an
  // action keeps to one course if the page is shown or hidden while it runs.
  var shown=document.visibilityState==='visible';
  var indexed=(op==='click'||op==='input_text'||op==='select_dropdown');
  var wantsIndex=indexed||(op==='scroll'&&typeof args.index==='number');
  var el=null;
  if(wantsIndex){
    // No pinned generation means the caller has not actually seen a page
    // map yet, so any index it supplies is a guess.
    if(typeof generation_!=='number'){
      throw new Error('read the page first — call read_page_state to get element numbers');
    }
    if(generation_!==generation)throw staleError();
    if(typeof args.index!=='number')throw new Error("missing numeric 'index'");
    el=selectorMap.get(args.index);
    if(!el||!el.isConnected)throw staleError();
  }
  var effects=null,note=null;
  if(op==='read_page_state'){
    // nothing to do; snapshot is taken below
  }else if(op==='click'){
    effects=await withHighlight(el,function(pause){return doClick(el,pause);},mode,shown);
  }else if(op==='input_text'){
    effects=await withHighlight(el,function(pause){return doInput(el,String(args.text==null?'':args.text),pause);},mode,shown);
  }else if(op==='select_dropdown'){
    effects=await withHighlight(el,function(pause){return doSelect(el,args.option,pause);},mode,shown);
  }else if(op==='scroll'){
    note=await doScroll(args.direction,args.amount,el);
  }else{
    throw new Error('unknown op: '+op);
  }
  // The page's own timers get a turn before it is read: in a hidden page a
  // wait ends at Chrome's next wake-up, after the page's timers due before
  // it, such as a render put off until after load. Unseen, an action has just
  // had that turn (withHighlight, doScroll), and another wait would cost
  // another second.
  if(shown||op==='read_page_state')await waitMs(120);
  var res={page_state:buildTree()};
  if(effects)res.effects=effects;
  if(note)res.note=note;
  return res;
}

window.__aeroDom={
  act:act,
  /** The current snapshot's generation, for callers reporting staleness. */
  currentGeneration:function(){return generation;},
};
})();
`,pu=`/*
 * What /aero-ai.js and /aero-db.js use instead of fetch in the Builder's
 * preview: they look for \`window.__AeroPreview\` on every request (see
 * aeroFetch in public/aero-ai.js and request in public/aero-db.js).
 *
 * The preview is a sandboxed blob: document (previewShim.ts). It holds no
 * session, and a root-relative path does not even resolve in it, so neither
 * SDK could reach Aero, and every page that used them carried a preview-only
 * branch and showed a "publish to try this" state while it was built. Now:
 *
 *  - /api/app-ai/* is posted to the Builder page around the preview, which
 *    checks each request against an allowlist and sends it with the builder's
 *    own session (previewBridge.ts), and the answer streams back. AeroAI
 *    really runs, as it would on their published page. Only the live
 *    preview's messages are read, so in the history view these answer 501
 *    here instead of hanging.
 *  - /api/db/* is answered here, from memory, in the server's own shapes and
 *    by its rules (src/api/database.rs): the preview must not touch the
 *    page's real tables. Rows last until the preview reloads, which is every
 *    edit: the Builder holds a copy for the document that takes this one's
 *    place without a reload, as when the person has looked at the code. The
 *    first use tells the Builder, which says the data is simulated.
 *  - Anything else answers 404: the SDKs ask for nothing else.
 *
 * Plain script, injected as text ahead of the page's own scripts, with its
 * config set just before it:
 * \`window.__AeroPreviewConfig = { origin, relay, token, replyTag }\`.
 * \`token\` is this load's secret: every message to the Builder carries it, so
 * a site the frame navigates to, which keeps the same window, cannot have
 * requests sent with the builder's session. \`replyTag\` marks the Builder's
 * replies to this load, so a reply meant for the previous document is not
 * taken for one of this one's. It is not the token: replies go to whatever
 * document the frame holds by then, so a reply carrying the token would hand
 * it to a site the frame navigated to while an answer streamed.
 */
(function () {
  'use strict';

  var config = window.__AeroPreviewConfig || {};
  var ORIGIN = String(config.origin || '');
  var RELAY = !!config.relay;
  var TOKEN = String(config.token || '');
  var REPLY_TAG = String(config.replyTag || '');
  // This document's own name among the preview's, on every request and on the
  // goodbye below, so the Builder stops only its relays when it goes. A
  // remounted frame loads the same address with the same secret, so the
  // secret alone cannot tell the two documents apart.
  var DOC = Math.random().toString(36).slice(2) + Date.now().toString(36);
  var BYE = 'aero-preview-bye';
  var FETCH = 'aero-preview-fetch';
  var REPLY = 'aero-preview-fetch-reply';
  var DB_USED = 'aero-preview-db';
  var ROWS = 'aero-preview-rows';
  var ROWS_HELD = 'aero-preview-rows-held';

  function json(status, body) {
    return new Response(JSON.stringify(body), { status: status, headers: { 'Content-Type': 'application/json' } });
  }

  // ── AeroAI: relayed to the Builder ───────────────────────────────────────

  var pending = {};
  var nextId = 1;

  window.addEventListener('message', function (e) {
    if (e.source !== window.parent) return;
    var d = e.data;
    if (d && d.type === ROWS_HELD && d.tag === REPLY_TAG) return takeRows(d.tables);
    if (!d || d.type !== REPLY || d.tag !== REPLY_TAG || !pending[d.id]) return;
    var p = pending[d.id];
    if (d.head) p.head(d.head);
    else if (typeof d.chunk === 'string') p.chunk(d.chunk);
    else if (d.done) p.done();
    else if (d.error !== undefined) p.error(d.error);
  });

  /** One request carried to the Builder; resolves with a Response whose body
   *  streams as the Builder reads Aero's. */
  function relay(path, init) {
    return new Promise(function (resolve, reject) {
      var id = nextId++;
      var controller;
      var answered = false;
      var encoder = new TextEncoder();
      var stream = new ReadableStream({
        start: function (c) {
          controller = c;
        },
      });
      pending[id] = {
        head: function (h) {
          answered = true;
          // These statuses may not carry a body; Response refuses one.
          var empty = h.status === 204 || h.status === 205 || h.status === 304;
          resolve(
            new Response(empty ? null : stream, {
              status: h.status,
              statusText: h.statusText || '',
              headers: h.contentType ? { 'Content-Type': h.contentType } : {},
            }),
          );
        },
        chunk: function (text) {
          try {
            controller.enqueue(encoder.encode(text));
          } catch (_) {
            /* the page stopped reading */
          }
        },
        done: function () {
          delete pending[id];
          try {
            controller.close();
          } catch (_) {
            /* already closed */
          }
        },
        error: function (message) {
          delete pending[id];
          // A network failure, as fetch reports one: a TypeError.
          var err = new TypeError(String(message || 'the Builder could not relay this request'));
          if (!answered) return reject(err);
          try {
            controller.error(err);
          } catch (_) {
            /* already closed */
          }
        },
      };
      window.parent.postMessage(
        {
          type: FETCH,
          token: TOKEN,
          doc: DOC,
          id: id,
          path: String(path),
          method: (init && init.method) || 'GET',
          body: init && typeof init.body === 'string' ? init.body : undefined,
        },
        '*',
      );
    });
  }

  // Going (a navigation, a reload, the frame removed): the Builder stops what
  // this document asked for, which would otherwise stream on into whatever
  // the frame holds next. pagehide fires in every one of those cases; the
  // frame's load event, counted from outside, could not tell a navigation
  // from a remount or from the previous document's late load.
  if (RELAY) {
    window.addEventListener('pagehide', function () {
      try {
        window.parent.postMessage({ type: BYE, token: TOKEN, doc: DOC }, '*');
      } catch (_) {
        /* no Builder around this document */
      }
    });
  }

  // ── AeroDB: simulated, in memory ─────────────────────────────────────────

  var DB = '/api/db/';
  // Who \`whoami\` says the preview's visitor is, and the \`_owner\` its rows get.
  // Plainly not a real account.
  var ME = { kind: 'user', id: 'you (preview)', class: 'owner', isAdmin: false };
  var TABLE = /^[a-z0-9][a-z0-9_-]{0,62}$/;
  var DOC_ID = /^[A-Za-z0-9_-]{1,128}$/;
  var MAX_ROW_BYTES = 256 * 1024;
  var MAX_RADIUS_M = 50000;
  var LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  var tables = {};
  var told = false;
  var sharing = false;

  // The page reads and writes no row until the ones the Builder holds of this
  // load are here: one that fills an empty table would do so again each time
  // it is shown. A second at most, should no Builder answer.
  var ready;
  var held = new Promise(function (resolve) {
    ready = resolve;
  });

  /** The rows a document before this one left, taken once: this one's own may
   *  have changed since. */
  function takeRows(theirs) {
    if (!ready) return;
    if (theirs) tables = theirs;
    ready();
    ready = null;
  }

  /** Give the Builder the rows as they are now, once for all the writes of one
   *  turn: a page may add hundreds in a loop. */
  function shareRows() {
    if (!RELAY || sharing) return;
    sharing = true;
    setTimeout(function () {
      sharing = false;
      window.parent.postMessage({ type: ROWS, token: TOKEN, tables: tables }, '*');
    }, 0);
  }

  if (RELAY) {
    window.parent.postMessage({ type: ROWS, token: TOKEN }, '*');
    setTimeout(takeRows, 1000);
  } else {
    takeRows();
  }

  function tellBuilder() {
    if (told) return;
    told = true;
    try {
      // With this load's secret, so the Builder ignores one from the previous
      // document or from a site the frame navigated to.
      window.parent.postMessage({ type: DB_USED, token: TOKEN }, '*');
    } catch (_) {
      /* no Builder around this document */
    }
  }

  /** Twenty letters and digits, the shape of the ids Firestore gives rows. */
  function newId() {
    var s = '';
    for (var i = 0; i < 20; i++) s += LETTERS.charAt(Math.floor(Math.random() * LETTERS.length));
    return s;
  }

  /** Rows leave as copies, as they would from a server: a page that changes
   *  one it was given changes nothing here. */
  function copy(v) {
    return JSON.parse(JSON.stringify(v));
  }

  /** A write's body as the server reads it: a JSON object within the per-row
   *  cap, else the server's own refusal. */
  function objectBody(init) {
    var raw = init && typeof init.body === 'string' ? init.body : '';
    if (new TextEncoder().encode(raw).length > MAX_ROW_BYTES) return json(413, { error: 'payload_too_large' });
    try {
      var v = JSON.parse(raw);
      if (v !== null && typeof v === 'object' && !Array.isArray(v)) return v;
    } catch (_) {
      /* falls through to the refusal */
    }
    return json(400, { error: 'body_must_be_json_object' });
  }

  /** Server-managed fields a write may not set (\`strip_owner\`, and the geo
   *  index the server keeps beside lat and lng). */
  function stripManaged(body) {
    delete body._owner;
    delete body._geohash;
  }

  /** Store \`value\` under \`key\` as an own field. Defined, not assigned:
   *  assigning a \`__proto__\` field would run the prototype setter instead of
   *  storing a field, as the server stores any name it is sent. */
  function put(obj, key, value) {
    Object.defineProperty(obj, key, { value: value, enumerable: true, writable: true, configurable: true });
  }

  function own(obj, key) {
    return Object.prototype.hasOwnProperty.call(obj, key);
  }

  /** A query value as Rust's \`str::parse::<u32>\` reads it, or null, for which
   *  the server keeps its default. */
  function u32(value) {
    if (value === null || !/^\\+?\\d+$/.test(value)) return null;
    var n = Number(value);
    return n <= 4294967295 ? n : null;
  }

  // Firestore orders values of different types by type first: null, then
  // booleans, numbers, strings, arrays and maps.
  function rank(v) {
    if (v === null) return 0;
    if (typeof v === 'boolean') return 1;
    if (typeof v === 'number') return 2;
    if (typeof v === 'string') return 3;
    return Array.isArray(v) ? 4 : 5;
  }

  /** Strings in Firestore's order, UTF-8 byte order, which is code point
   *  order. \`<\` compares UTF-16 units, which puts a character above U+FFFF
   *  before one from U+E000 to U+FFFF. */
  function compareStrings(a, b) {
    for (var i = 0; i < a.length && i < b.length; ) {
      var x = a.codePointAt(i);
      var y = b.codePointAt(i);
      if (x !== y) return x < y ? -1 : 1;
      i += x > 0xffff ? 2 : 1;
    }
    return Math.sign(a.length - b.length);
  }

  /** Element by element, the shorter first when one runs out. */
  function compareLists(xs, ys, cmp) {
    for (var i = 0; i < xs.length && i < ys.length; i++) {
      var c = cmp(xs[i], ys[i]);
      if (c !== 0) return c;
    }
    return Math.sign(xs.length - ys.length);
  }

  /** Two values in Firestore's order, which the server's \`order_by\` and \`eq\`
   *  get: by type first, then false before true, numbers by value, strings by
   *  code point, arrays element by element, maps key by key in key order
   *  (each key, then its value). Compared as JSON text, \`[10]\` sorted before
   *  \`[9]\` and a map matched an \`eq\` only with its keys in the stored order. */
  function compare(x, y) {
    var rx = rank(x);
    var ry = rank(y);
    if (rx !== ry) return rx < ry ? -1 : 1;
    if (rx === 3) return compareStrings(x, y);
    if (rx === 4) return compareLists(x, y, compare);
    if (rx === 5) {
      return compareLists(Object.keys(x).sort(compareStrings), Object.keys(y).sort(compareStrings), function (kx, ky) {
        return compareStrings(kx, ky) || compare(x[kx], y[ky]);
      });
    }
    if (x === y) return 0;
    return x < y ? -1 : 1;
  }

  function byId(a, b) {
    return compare(a.id, b.id);
  }

  /**
   * The list query, read as \`parse_list_params\` (src/api/database.rs) reads
   * it, so a page cannot behave one way here and another once published. The
   * server walks the pairs in order: a later \`limit\`, \`offset\`, \`order_by\` or
   * \`mine\` replaces an earlier one, a \`limit\` or \`offset\` that is not a whole
   * number leaves the earlier value (else the defaults, 50 and 0), and an
   * empty field name, in \`order_by=-\` or \`eq.=1\`, is ignored. \`limit\` is
   * clamped to 1..200, \`offset\` capped at 10,000, \`mine\` is \`true\` or \`1\`,
   * every \`eq.<field>\` must match, its value read as JSON where it parses, and
   * \`near.*\` is collected for \`near\` below.
   */
  function listParams(q) {
    var p = { limit: 50, offset: 0, mine: false, order: null, eq: [], near: [] };
    q.forEach(function (value, key) {
      if (key === 'limit') {
        var n = u32(value);
        if (n !== null) p.limit = Math.min(200, Math.max(1, n));
      } else if (key === 'offset') {
        var o = u32(value);
        if (o !== null) p.offset = Math.min(10000, o);
      } else if (key === 'order_by') {
        var desc = value.charAt(0) === '-';
        var field = desc ? value.slice(1) : value;
        if (field) p.order = { field: field, desc: desc };
      } else if (key === 'mine') {
        p.mine = value === 'true' || value === '1';
      } else if (key.indexOf('eq.') === 0 && key.length > 3) {
        var want;
        try {
          want = JSON.parse(value);
        } catch (_) {
          want = value;
        }
        p.eq.push({ field: key.slice(3), want: want });
      } else if (key.indexOf('near.') === 0) {
        p.near.push([key.slice(5), value]);
      }
    });
    return p;
  }

  /** Every \`eq\` matched, and \`mine\` when asked: the server's filters. */
  function matches(row, p) {
    if (p.mine && row.data._owner !== ME.id) return false;
    return p.eq.every(function (e) {
      // Equal as Firestore has it: a map with its keys in any order.
      return own(row.data, e.field) && compare(row.data[e.field], e.want) === 0;
    });
  }

  function list(rows, p) {
    var out = rows.filter(function (r) {
      return matches(r, p);
    });
    if (p.order) {
      var f = p.order.field;
      // Firestore leaves out rows without the field it orders by, so the
      // stand-in does too. Own fields only: \`order_by=constructor\` must find
      // no rows, as on the server, not every row's inherited one.
      out = out.filter(function (r) {
        return own(r.data, f) && r.data[f] !== undefined;
      });
      out.sort(function (a, b) {
        var c = compare(a.data[f], b.data[f]);
        return (p.order.desc ? -c : c) || byId(a, b);
      });
    } else {
      // Firestore answers an unordered query in document-id order, which for
      // its random ids is no order a page should rely on: neither does this.
      out.sort(byId);
    }
    return out.slice(p.offset, p.offset + p.limit);
  }

  /** Great-circle distance in meters, as the server's \`geo::haversine_m\`. */
  function haversine(lat1, lng1, lat2, lng2) {
    var rad = Math.PI / 180;
    var dp = (lat2 - lat1) * rad;
    var dl = (lng2 - lng1) * rad;
    var a = Math.sin(dp / 2) * Math.sin(dp / 2) + Math.cos(lat1 * rad) * Math.cos(lat2 * rad) * Math.sin(dl / 2) * Math.sin(dl / 2);
    return 2 * 6371000 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  /**
   * \`near.lat\`, \`near.lng\`, \`near.radius_m\`: as the server checks them
   * (\`parse_near\`, \`near_query\`), strictly, and alone, then the rows within
   * the radius nearest first, each with \`_distanceMeters\`. Every simulated
   * table answers it: the preview has no table settings, so whether the
   * published table has \`geo: true\` is only tested there.
   */
  function near(rows, p) {
    var got = {};
    for (var i = 0; i < p.near.length; i++) {
      var k = p.near[i][0];
      if (k !== 'lat' && k !== 'lng' && k !== 'radius_m') {
        return json(400, { error: 'invalid_near', reason: 'unknown near.* parameter (expected near.lat, near.lng, near.radius_m)' });
      }
      if (own(got, k)) return json(400, { error: 'invalid_near', reason: 'duplicate near.* parameter' });
      // What Rust's \`str::parse::<f64>\` takes: no spaces, no hex.
      var raw = p.near[i][1];
      var n = /^[+-]?(\\d+\\.?\\d*|\\.\\d+)([eE][+-]?\\d+)?$/.test(raw) ? Number(raw) : NaN;
      if (!isFinite(n)) return json(400, { error: 'invalid_near', reason: 'near.* values must be finite numbers' });
      got[k] = n;
    }
    if (!own(got, 'lat') || !own(got, 'lng') || !own(got, 'radius_m')) {
      return json(400, { error: 'invalid_near', reason: 'near requires all of near.lat, near.lng, near.radius_m' });
    }
    if (got.lat < -90 || got.lat > 90) return json(400, { error: 'invalid_near', reason: 'near.lat out of range (-90..90)' });
    if (got.lng < -180 || got.lng > 180) return json(400, { error: 'invalid_near', reason: 'near.lng out of range (-180..180)' });
    if (got.radius_m <= 0) return json(400, { error: 'invalid_near', reason: 'near.radius_m must be positive' });
    if (got.radius_m > MAX_RADIUS_M) return json(400, { error: 'invalid_near', reason: 'near.radius_m too large (max 50000)' });
    if (p.eq.length > 0 || p.mine || p.order) {
      return json(400, {
        error: 'near_exclusive',
        reason: 'near cannot combine with eq, mine, or order_by — filter the returned rows client-side',
      });
    }
    if (p.offset > 0) {
      return json(400, { error: 'invalid_near', reason: 'offset is not supported with near — use a smaller radius_m instead' });
    }
    var hits = [];
    rows.forEach(function (r) {
      var lat = r.data.lat;
      var lng = r.data.lng;
      if (typeof lat !== 'number' || typeof lng !== 'number') return;
      var d = haversine(got.lat, got.lng, lat, lng);
      if (d <= got.radius_m) hits.push({ d: d, row: r });
    });
    hits.sort(function (a, b) {
      return a.d - b.d || byId(a.row, b.row);
    });
    return json(200, {
      rows: hits.slice(0, p.limit).map(function (h) {
        var row = copy(h.row);
        // Top-level, not inside data: data round-trips through PUT.
        row._distanceMeters = Math.round(h.d * 10) / 10;
        return row;
      }),
    });
  }

  /** One /api/db request, answered as the server would: rows are
   *  {id, data, createTime, updateTime}, with \`_owner\` in data. */
  function db(path, init) {
    tellBuilder();
    var url = new URL(path, 'https://preview.invalid');
    var parts = url.pathname.slice(DB.length).split('/').map(decodeURIComponent);
    var table = parts[1];
    var id = parts[2];
    var method = String((init && init.method) || 'GET').toUpperCase();
    if (parts.length > 3 || !table) return json(404, { error: 'not_found' });
    if (table === 'whoami' && id === undefined && method === 'GET') return json(200, ME);
    // Table settings and grants are the published page's: the preview has none.
    if (table === 'tables' || table === 'grants') return json(404, { error: 'not_found' });
    if (!TABLE.test(table)) {
      return json(400, { error: 'invalid_table', reason: 'table name must match ^[a-z0-9][a-z0-9_-]{0,62}$' });
    }
    if (table === 'whoami') return json(400, { error: 'invalid_table', reason: 'table name is reserved' });
    if (id !== undefined && !DOC_ID.test(id)) return json(400, { error: 'invalid_doc_id' });

    var key = parts[0] + '/' + table;
    var rows = tables[key] || (tables[key] = []);
    var now = new Date().toISOString();
    var body;

    if (id === undefined) {
      if (method === 'GET') {
        var p = listParams(url.searchParams);
        if (p.near.length > 0) return near(rows, p);
        return json(200, { rows: list(rows, p).map(copy) });
      }
      if (method !== 'POST') return json(405, { error: 'method_not_allowed' });
      body = objectBody(init);
      if (body instanceof Response) return body;
      stripManaged(body);
      body._owner = ME.id;
      var doc = { id: newId(), data: body, createTime: now, updateTime: now };
      rows.push(doc);
      return json(201, copy(doc));
    }

    var at = -1;
    for (var i = 0; i < rows.length; i++) {
      if (rows[i].id === id) {
        at = i;
        break;
      }
    }
    if (method === 'GET') return at < 0 ? json(404, { error: 'not_found' }) : json(200, copy(rows[at]));
    if (method === 'DELETE') {
      if (at < 0) return json(404, { error: 'not_found' });
      rows.splice(at, 1);
      return json(200, { ok: true });
    }
    if (method !== 'PUT' && method !== 'PATCH') return json(405, { error: 'method_not_allowed' });
    body = objectBody(init);
    if (body instanceof Response) return body;
    stripManaged(body);
    if (method === 'PUT') {
      // A replace keeps the row's owner; only a create takes the caller's.
      body._owner = at < 0 ? ME.id : rows[at].data._owner;
      if (at < 0) {
        rows.push({ id: id, data: body, createTime: now, updateTime: now });
        return json(200, copy(rows[rows.length - 1]));
      }
      rows[at] = { id: id, data: body, createTime: rows[at].createTime, updateTime: now };
      return json(200, copy(rows[at]));
    }
    // The server reads and checks the body before it looks for the row.
    if (Object.keys(body).length === 0) return json(400, { error: 'empty_patch' });
    if (at < 0) return json(404, { error: 'not_found' });
    for (var k in body) put(rows[at].data, k, body[k]);
    rows[at].updateTime = now;
    return json(200, copy(rows[at]));
  }

  window.__AeroPreview = {
    origin: ORIGIN,
    fetch: function (input, init) {
      var path = String(input);
      if (path.indexOf(DB) === 0) {
        return held
          .then(function () {
            var res = db(path, init);
            if (res.ok && ((init && init.method) || 'GET') !== 'GET') shareRows();
            return res;
          })
          .catch(function (e) {
            return json(400, { error: String((e && e.message) || e) });
          });
      }
      if (path.indexOf('/api/app-ai/') === 0) {
        if (!RELAY) {
          return Promise.resolve(
            json(501, { error: 'AeroAI runs in the live preview and on the published page, not in this view of an older version.' }),
          );
        }
        return relay(path, init);
      }
      return Promise.resolve(json(404, { error: 'the builder preview answers only AeroAI and AeroDB requests' }));
    },
  };
})();
`,mu=`/**
 * AeroAI — tiny AI client for aero-hosted pages.
 *
 * Include from any hosted page:
 *
 *   <script src="/aero-ai.js"><\/script>
 *   <script>
 *     const { models } = await AeroAI.models();
 *     const res = await AeroAI.generateContent({ model: models[0], contents: 'Write a haiku about the ocean.' });
 *     console.log(res.text);
 *   <\/script>
 *
 * There is NO API key here and no config: requests go same-origin to aero's
 * /api/app-ai/* and ride the VISITOR's own session cookie — every call uses
 * the models of the person currently looking at the page, their own
 * Antigravity models and their Code Assist ones, and their own quota, never
 * the page author's and never aero's own. If they aren't signed in, any
 * AeroAI call redirects the browser to /login and back to the current page
 * automatically — the page author doesn't need to handle that case. A
 * signed-in visitor with no model to run (neither connected) lands on the
 * same page, which tells them what is missing and links back here.
 *
 * \`AeroAI.decide\` is the one exception: it answers closed-set questions about
 * one input (a yes/no, a pick from a list, a score on a rubric) fast, with a
 * probability for each, and writes no text. Neither of those models serves a
 * decision model, so it runs on a free tier shared by every page and costs the
 * visitor none of their quota. See \`decide\` below.
 *
 * \`systemInstruction\` is NOT overridden server-side for this endpoint (only
 * the builder's own agent gets that) — set it yourself to shape the
 * assistant's behavior for your page.
 *
 * In the Builder's preview it works too, on the builder's own session: see
 * aeroFetch below.
 *
 * \`AeroAI.agent\` runs a model over the tools the page offers AI agents through
 * WebMCP (\`document.modelContext\`, and \`toolname\` forms): see \`agent\` below.
 * Where the browser has no WebMCP, loading this file puts a stand-in there
 * first (\`installWebMcpStandIn\`), so the page's tools and its own agent work in
 * every browser. An agent outside the page (Chrome's, an extension's, Aero's
 * Chat) needs the browser's real API, which only that sees.
 */
(function () {
  'use strict';

  /**
   * Every request to aero goes through here. On a published page it is plain
   * fetch. In the Builder's preview, a sandboxed blob: document with no
   * session, where a root-relative URL does not even resolve, the preview code
   * (frontend/src/lib/previewAero.js) puts \`window.__AeroPreview\` in place
   * first: it carries the request to the Builder page around the preview,
   * which checks it against an allowlist and sends it with the builder's own
   * session. Read on every call, not once, so the order the scripts load in
   * does not matter.
   */
  function aeroFetch(url, init) {
    var preview = window.__AeroPreview;
    return preview ? preview.fetch(url, init) : fetch(url, init);
  }

  // The address this page was loaded at, read once as the script runs. An app
  // that routes with the history API moves its own address afterwards
  // (pushState to /dashboard, or to /), and aero serves the page at its
  // /p/{slug} address alone, so sending a visitor back to the moved address
  // after sign-in left the page.
  var LOADED_PATH = window.location.pathname;
  var LOADED_AT = LOADED_PATH + window.location.search + window.location.hash;

  /**
   * Aero answered that the visitor must sign in, or connect the account the
   * model needs (\`res\`, a 401 or 409). On a page aero serves: send them to sign-in and
   * back, and never resolve, since the navigation replaces the page; the login
   * page then says what is missing. In the Builder's preview there is no page
   * to send: reject with what aero answered instead, read from its body.
   * Callers \`return\` it either way.
   */
  function redirectToLogin(res) {
    if (window.__AeroPreview) {
      var status = res.status;
      return res
        .json()
        .catch(function () {
          return null;
        })
        .then(function (data) {
          throw new Error('AeroAI in the builder preview: aero answered ' + status + ': ' + previewSignInAdvice(status, data && data.error));
        });
    }
    // Include the hash too — a hosted page may use hash-based routing or
    // stash in-page state there (e.g. \`#/chat/123\`), and losing it would
    // strand the visitor on the page's root after signing back in. The page's
    // own address when the app has moved it (see LOADED_PATH).
    var next =
      window.location.pathname === LOADED_PATH
        ? window.location.pathname + window.location.search + window.location.hash
        : LOADED_AT;
    window.location.href = '/login?next=' + encodeURIComponent(next);
    return new Promise(function () {});
  }

  /** What a sign-in answer means in the preview, where the builder is signed in to aero around it. */
  function previewSignInAdvice(status, reason) {
    if (reason === 'not_connected') return "the account this model needs isn't connected. Connect Antigravity or Code Assist on aero's Settings tab, then reload the preview.";
    if (reason === 'no_project') return "your Code Assist has no project chosen. Choose one on aero's Settings tab, then reload the preview.";
    if (reason === 'reauth_required') return "your Code Assist login has expired or is invalid. Reconnect it on aero's Settings tab, then reload the preview.";
    return 'your aero session has ended. Sign in to aero again, then reload the preview.';
  }

  /** Statuses that mean "not signed in", or the model's account not connected / no project chosen. */
  function needsLogin(status) {
    return status === 401 || status === 409;
  }

  var RETRYABLE = { 429: true, 503: true };
  var MAX_RETRIES = 3;
  var DEFAULT_RETRY_DELAY_SECS = 10;
  var MAX_RETRY_DELAY_SECS = 30;

  function sleep(ms) {
    return new Promise(function (resolve) {
      setTimeout(resolve, ms);
    });
  }

  /**
   * Pull Google's suggested retry delay out of the forwarded error body, if
   * present. \`detail\` is Google's body as it came, and because this route
   * streams (\`?alt=sse\`) that can be a one-element array \`[{"error":{…}}]\` as
   * well as a bare object; reading only the object form silently fell back to
   * the default delay for every array.
   */
  function retryDelaySecs(body) {
    try {
      var detail = Array.isArray(body.detail) ? body.detail[0] : body.detail;
      var details = detail.error.details;
      for (var i = 0; i < details.length; i++) {
        var d = details[i];
        if (typeof d['@type'] === 'string' && d['@type'].indexOf('RetryInfo') !== -1) {
          var m = /^(\\d+(?:\\.\\d+)?)s$/.exec(d.retryDelay || '');
          if (m) return Math.min(Math.ceil(Number(m[1])), MAX_RETRY_DELAY_SECS);
        }
      }
    } catch (_) {
      /* shape not present */
    }
    return null;
  }

  /** GET /api/app-ai/models, redirecting to login first if needed. */
  async function models() {
    for (;;) {
      var res = await aeroFetch('/api/app-ai/models', { credentials: 'same-origin' });
      if (res.ok) return res.json();
      if (needsLogin(res.status)) return redirectToLogin(res);
      var data = await res.json().catch(function () { return null; });
      var err = new Error((data && data.error) || 'request failed (' + res.status + ')');
      err.status = res.status;
      err.body = data;
      throw err;
    }
  }

  /**
   * One non-streaming generateContent call — internally consumes the
   * server's SSE stream and resolves once it's complete.
   *
   * opts: {
   *   model: string,                                 required
   *   contents: string | Array<{role, parts}>,        required — a plain
   *                                                    string is shorthand
   *                                                    for a single user turn
   *   systemInstruction?: string | { role, parts },
   *   tools?: unknown[],
   *   generationConfig?: object,
   *   onText?: (delta: string) => void,               progressive text, if
   *                                                    you want to render
   *                                                    while it streams
   *   onThought?: (delta: string) => void,
   * }
   *
   * Resolves: { text, parts, functionCalls, usageMetadata, finishReason }
   *   - text: all non-thought text, concatenated
   *   - parts: raw response parts (text + functionCall), in order
   *   - functionCalls: [{name, args}], convenience extract of parts
   *   - usageMetadata: token counts, if Google reported them
   *   - finishReason: why it stopped ('STOP', 'MAX_TOKENS', ...), if reported.
   *                   'MAX_TOKENS' is an answer cut off at the model's limit
   *
   * Rejects, rather than resolving with half an answer, when the answer breaks
   * off partway (err.status 502): aero ends such a stream with an error event,
   * or it closes without saying how the answer ended. What arrived before has
   * already gone to onText.
   */
  async function generateContent(opts) {
    if (!opts || !opts.model) throw new Error('AeroAI.generateContent: opts.model is required');
    if (!opts.contents) throw new Error('AeroAI.generateContent: opts.contents is required');

    var contents =
      typeof opts.contents === 'string'
        ? [{ role: 'user', parts: [{ text: opts.contents }] }]
        : opts.contents;
    var systemInstruction =
      typeof opts.systemInstruction === 'string'
        ? { role: 'user', parts: [{ text: opts.systemInstruction }] }
        : opts.systemInstruction;

    var body = {
      model: opts.model,
      request: Object.assign(
        { contents: contents },
        systemInstruction ? { systemInstruction: systemInstruction } : {},
        opts.tools ? { tools: opts.tools } : {},
        opts.generationConfig ? { generationConfig: opts.generationConfig } : {},
      ),
    };

    var res;
    for (var attempt = 0; ; attempt++) {
      res = await aeroFetch('/api/app-ai/v1internal:streamGenerateContent', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      if (res.ok && res.body) break;
      if (needsLogin(res.status)) return redirectToLogin(res);

      var data = await res.json().catch(function () { return null; });
      // The Builder preview's own refusal (its cap on calls a minute) is not
      // retried: no wait lifts it while the page keeps calling, and the
      // retries would only hold back the message that says why.
      var fromPreview = !!(data && data.from === 'builder-preview');
      if (RETRYABLE[res.status] && !fromPreview && attempt < MAX_RETRIES) {
        await sleep((retryDelaySecs(data) || DEFAULT_RETRY_DELAY_SECS) * 1000);
        continue;
      }
      var err = new Error((data && data.error) || res.status + ' ' + res.statusText);
      err.status = res.status;
      err.body = data;
      throw err;
    }

    var parts = [];
    var textAcc = '';
    var thoughtAcc = '';

    function flushText() {
      if (textAcc) {
        parts.push({ text: textAcc });
        textAcc = '';
      }
    }
    function flushThought() {
      if (thoughtAcc) {
        parts.push({ text: thoughtAcc, thought: true });
        thoughtAcc = '';
      }
    }

    var usageMetadata;
    // The most an event has counted: a later one may leave the counts out.
    var written = 0;
    var failure;
    // How the answer ended, and whether the stream said so (a finish reason) or
    // that the request was refused (a block reason).
    var finishReason;
    var ended = false;
    function handleEvent(payload) {
      var v;
      try {
        v = JSON.parse(payload);
      } catch (_) {
        return;
      }
      // A failure after the 200, which aero's relay sends when the model's
      // stream breaks off partway. Without it the stream just ended, and half
      // an answer came back as a whole one. The first is kept: the relay's
      // can follow the model's own, which says why.
      if (v && v.error) {
        if (!failure) failure = v.error;
        return;
      }
      var response = v.response || v;
      var usage = response.usageMetadata;
      if (usage) {
        usageMetadata = usage;
        written = Math.max(written, (usage.candidatesTokenCount || 0) + (usage.thoughtsTokenCount || 0));
      }
      var candidate = response.candidates && response.candidates[0];
      if (candidate && candidate.finishReason) finishReason = candidate.finishReason;
      if (finishReason || (response.promptFeedback && response.promptFeedback.blockReason)) ended = true;
      var chunkParts = candidate && candidate.content ? candidate.content.parts : null;
      if (!chunkParts) return;
      for (var i = 0; i < chunkParts.length; i++) {
        var p = chunkParts[i];
        if (p.functionCall) {
          flushThought();
          flushText();
          parts.push(p);
        } else if (p.thought) {
          flushText();
          if (p.text) {
            thoughtAcc += p.text;
            if (opts.onThought) opts.onThought(p.text);
          }
        } else if (p.text !== undefined) {
          flushThought();
          textAcc += p.text;
          if (opts.onText) opts.onText(p.text);
        }
      }
    }

    var reader = res.body.getReader();
    var decoder = new TextDecoder();
    var buf = '';
    // Why the body broke on its way here (the visitor's connection dropped),
    // if it did. Kept rather than thrown, so a failure the stream reported
    // first still wins. Nothing aborts this read: the request carries no
    // signal.
    var broke;
    for (;;) {
      var chunk;
      try {
        chunk = await reader.read();
      } catch (e) {
        broke = (e && e.message) || String(e);
        break;
      }
      if (chunk.done) break;
      buf += decoder.decode(chunk.value, { stream: true });
      for (;;) {
        var nl = buf.indexOf('\\n');
        if (nl < 0) break;
        var line = buf.slice(0, nl).replace(/\\r$/, '');
        buf = buf.slice(nl + 1);
        if (line.indexOf('data:') === 0) handleEvent(line.slice(5).trimStart());
      }
    }
    var rest = buf.trim();
    if (rest.indexOf('data:') === 0) handleEvent(rest.slice(5).trimStart());
    if (failure) {
      var cut = new Error(
        (typeof failure === 'string' ? failure : failure.message) || 'the answer failed partway through',
      );
      cut.status = typeof failure.code === 'number' ? failure.code : 502;
      cut.body = { error: failure };
      throw cut;
    }
    // One Gemini 4 call writes at most 65,536 tokens, thinking included, and
    // can end there without saying so (GEMINI_CALL_TOKENS in lib/ai.ts): that
    // answer stopped at the output limit, it did not break off.
    if (!ended && written >= 65536) {
      finishReason = 'MAX_TOKENS';
      ended = true;
    }
    // Google's other name for the output limit, sent with a token to carry on
    // from, which nothing here sends back.
    if (finishReason === 'CONTINUATION') finishReason = 'MAX_TOKENS';
    // A body that broke was cut off too, and so was a stream that closed
    // without saying how the answer ended, unless it carried a function call,
    // which arrives whole: the app's own readers read both the same way
    // (consumeSse and readGenerateContent in lib/ai.ts).
    var called = parts.some(function (p) {
      return p.functionCall;
    });
    if (broke !== undefined || (!ended && !called)) {
      var closed = new Error(
        "The model's answer was cut off: " +
          (broke !== undefined ? broke : 'the stream closed before the model finished'),
      );
      closed.status = 502;
      closed.body = { error: { code: 502, message: closed.message } };
      throw closed;
    }
    flushThought();
    flushText();

    var text = '';
    var functionCalls = [];
    for (var j = 0; j < parts.length; j++) {
      if (parts[j].functionCall) functionCalls.push(parts[j].functionCall);
      else if (!parts[j].thought && parts[j].text) text += parts[j].text;
    }

    return {
      text: text,
      parts: parts,
      functionCalls: functionCalls,
      usageMetadata: usageMetadata,
      finishReason: finishReason,
    };
  }

  /* webmcp-standin:start */
  /**
   * WebMCP where the browser has none: \`document.modelContext\`, with Chrome's
   * own behaviour as measured in Chrome 158 (Nov 2026), for the page's own
   * agent (\`AeroAI.agent\`) to use. \`bun scripts/webmcp-conformance.ts\` measures
   * it against Chrome again: run it after changing this, or when Chrome
   * changes WebMCP. Chrome 157 differs in two ways: every error is an
   * UnknownError with its own message, and a tool without an inputSchema or
   * annotations lacks the member instead of having it null.
   *
   * The Builder's preview runs these same bytes, spliced in by
   * frontend/src/lib/previewShim.ts from between the two marker comments
   * around this function. So the function must stand alone: it may use nothing
   * else in this file, and nothing else here may rely on it.
   *
   * What it mirrors, so a page that works here works in Chrome and the other
   * way round:
   *   - registerTool: \`description\` and \`execute\` required (TypeError), a
   *     name of 1-128 of [A-Za-z0-9_.-] (InvalidStateError "Invalid tool
   *     name"), unique ("Duplicate tool name"), unregistered by aborting
   *     \`options.signal\`; \`toolchange\` fires on every change.
   *   - getTools: imperative tools and every \`<form toolname tooldescription>\`,
   *     sorted by name, with \`inputSchema\` and \`annotations\` null where there
   *     are none. A form's schema is built from its controls the way Chrome
   *     builds it (\`formSchema\`).
   *   - executeTool: an object input (TypeError otherwise); the tool runs in a
   *     later task, never during the call; the result as text, a string as it
   *     is and anything else as JSON. Failures are the draft's errors with
   *     Chrome's generic messages (\`failure\`): a tool no longer registered is a
   *     NotFoundError, and a throw or an unserializable result an
   *     OperationError, what was thrown kept on \`.thrown\` for the preview to
   *     show the builder. Cancelling rejects with the signal's reason and fires
   *     \`toolcancel\`. \`toolactivated\` fires once the tool has run, or the form
   *     been filled and submitted, even when that failed.
   *   - a form: unknown parameters and invalid values are a DataError; failed
   *     constraint validation, no submit button to wait on, preventDefault()
   *     without respondWith(), and a response that rejects are an
   *     OperationError. The submit event carries \`agentInvoked\` and
   *     \`respondWith\`; a submit nothing handles navigates and resolves null.
   *     Without \`toolautosubmit\`, the form is filled and waits for the visitor
   *     to submit it, and a reset or removal meanwhile is an AbortError.
   *
   * What it leaves out: tools in other frames, \`exposedTo\` beyond checking it,
   * the \`:tool-form-active\` CSS states, and anything Chrome adds later.
   *
   * opts.force   replace the browser's own: the Builder preview, a sandboxed
   *              frame where Chrome's refuses every tool (permissions policy).
   * opts.preview never navigate: a form submit nothing handles calls
   *              opts.onFormNavigate(form) and resolves null, and a form
   *              without \`toolautosubmit\` is submitted at once rather than
   *              waiting for a visitor, since the builder testing it is the
   *              only one there.
   */
  function installWebMcpStandIn(opts) {
    opts = opts || {};
    if (!opts.force && 'modelContext' in document) return null;

    var NAME = /^[A-Za-z0-9_.-]{1,128}$/;
    var NAVIGATED = {};
    var registered = new Map();
    var mc = new EventTarget();

    var handlers = {};
    ['toolchange', 'toolactivated', 'toolcancel'].forEach(function (type) {
      Object.defineProperty(mc, 'on' + type, {
        enumerable: true,
        configurable: true,
        get: function () {
          return handlers[type] || null;
        },
        set: function (fn) {
          if (handlers[type]) mc.removeEventListener(type, handlers[type]);
          handlers[type] = typeof fn === 'function' ? fn : null;
          if (handlers[type]) mc.addEventListener(type, handlers[type]);
        },
      });
    });

    function fire(type, toolName) {
      var ev = new Event(type);
      if (toolName !== undefined) ev.toolName = toolName;
      mc.dispatchEvent(ev);
    }
    function changed() {
      setTimeout(function () {
        fire('toolchange');
      }, 0);
    }
    // Chrome 158's: one fixed message for each of the draft's error names.
    var FAILED = {
      NotFoundError: 'The requested tool was not found or is not accessible.',
      DataError: 'Failed to parse tool input arguments.',
      OperationError: 'Tool execution failed.',
      AbortError: 'Tool execution aborted.',
    };
    function failure(name) {
      return new DOMException(FAILED[name], name);
    }
    function copy(v) {
      return v === undefined ? undefined : JSON.parse(JSON.stringify(v));
    }
    function encode(v) {
      return typeof v === 'string' ? v : String(JSON.stringify(v));
    }
    function secureOrigin(o) {
      try {
        var u = new URL(String(o));
        return (
          u.protocol === 'https:' ||
          (u.protocol === 'http:' && /^(localhost|127\\.0\\.0\\.1|\\[::1\\])$/.test(u.hostname))
        );
      } catch (e) {
        return false;
      }
    }
    function checkOrigins(list, message) {
      if (list === undefined) return;
      for (var i = 0; i < list.length; i++) {
        if (!secureOrigin(list[i])) throw new DOMException(message, 'SecurityError');
      }
    }
    // An attribute as written, '' when absent. Chrome passes the page's own
    // wording through untouched, spaces and line breaks included.
    function attr(el, name) {
      var v = el.getAttribute(name);
      return v === null ? '' : v;
    }

    // ---- forms ----

    function forms() {
      var out = [];
      var seen = {};
      Array.prototype.forEach.call(document.querySelectorAll('form[toolname]'), function (f) {
        // Not trimmed: " add " is an invalid name, as in Chrome. A description
        // need only be there, even empty.
        var name = attr(f, 'toolname');
        if (!NAME.test(name) || !f.hasAttribute('tooldescription') || seen[name] || registered.has(name)) return;
        seen[name] = true;
        out.push({ name: name, description: attr(f, 'tooldescription'), form: f });
      });
      return out;
    }

    // A label's text without the controls inside it, trimmed at the ends only:
    // "Name" for <label>Name <input name="name"></label>.
    function labelText(c) {
      var label = c.labels && c.labels[0];
      if (!label) return '';
      var copyOf = label.cloneNode(true);
      Array.prototype.forEach.call(
        copyOf.querySelectorAll('input, select, textarea, button, meter, output, progress'),
        function (el) {
          el.remove();
        },
      );
      return copyOf.textContent.trim();
    }
    // One control: its own toolparamdescription, else its label, else its
    // aria-description.
    function describe(c) {
      return attr(c, 'toolparamdescription') || labelText(c) || attr(c, 'aria-description');
    }
    // A group of radios or checkboxes: its fieldset's toolparamdescription,
    // and nothing else. A lone radio or checkbox is described as one control.
    function describeGroup(controls) {
      if (controls.length === 1) return describe(controls[0]);
      var set = controls[0].closest('fieldset[toolparamdescription]');
      return set ? set.getAttribute('toolparamdescription') : '';
    }
    // Each choice titled with its text: an option's own, however empty, and a
    // radio's or checkbox's label, which it goes without when it has none.
    function choice(pairs, fromLabels) {
      return {
        type: 'string',
        anyOf: pairs.map(function (p) {
          var option = { type: 'string', const: p[0] };
          if (p[1] || !fromLabels) option.title = p[1];
          return option;
        }),
        enum: pairs.map(function (p) {
          return p[0];
        }),
      };
    }

    var SKIP = { hidden: 1, file: 1, submit: 1, reset: 1, button: 1, image: 1 };
    var DATE_NOTE = "Dates MUST be provided in 'YYYY-MM-DD' format.";
    var FORMATS = {
      time: '^([01][0-9]|2[0-3]):[0-5][0-9]$',
      'datetime-local': '^[0-9]{4}-(0[1-9]|1[0-2])-[0-9]{2}T([01][0-9]|2[0-3]):[0-5][0-9]$',
      color: '^#[0-9a-zA-Z]{6}$',
    };

    function formSchema(form) {
      var fields = {};
      var order = [];
      Array.prototype.forEach.call(form.elements, function (c) {
        var tag = c.tagName;
        if (tag !== 'INPUT' && tag !== 'SELECT' && tag !== 'TEXTAREA') return;
        if (!c.name || c.disabled) return;
        var type = tag === 'INPUT' ? String(c.type || 'text').toLowerCase() : tag.toLowerCase();
        if (SKIP[type]) return;
        if (!fields[c.name]) {
          fields[c.name] = { type: type, controls: [] };
          order.push(c.name);
        }
        fields[c.name].controls.push(c);
      });
      var properties = {};
      var required = [];
      order.forEach(function (name) {
        var f = fields[name];
        var c = f.controls[0];
        var p;
        var description = describe(c);
        if (f.type === 'radio') {
          f.kind = 'radio';
          p = choice(
            f.controls.map(function (r) {
              return [r.value, labelText(r)];
            }),
            true,
          );
          description = describeGroup(f.controls);
        } else if (f.type === 'checkbox' && f.controls.length > 1) {
          f.kind = 'checkboxes';
          p = {
            type: 'array',
            items: choice(
              f.controls.map(function (b) {
                return [b.value, labelText(b)];
              }),
              true,
            ),
            uniqueItems: true,
          };
          description = describeGroup(f.controls);
        } else if (f.type === 'checkbox') {
          f.kind = 'checkbox';
          p = { type: 'boolean' };
        } else if (f.type === 'select') {
          var options = Array.prototype.map.call(c.options, function (o) {
            return [o.value, o.textContent];
          });
          f.kind = c.multiple ? 'multiselect' : 'select';
          p = c.multiple ? { type: 'array', items: choice(options), uniqueItems: true } : choice(options);
        } else if (f.type === 'number' || f.type === 'range') {
          f.kind = 'value';
          p = { type: 'number' };
          var min = c.getAttribute('min');
          var max = c.getAttribute('max');
          var step = c.getAttribute('step');
          if (min !== null && min !== '' && isFinite(min)) p.minimum = Number(min);
          if (max !== null && max !== '' && isFinite(max)) p.maximum = Number(max);
          if (step === null || step === '') p.multipleOf = 1;
          else if (step.toLowerCase() !== 'any' && isFinite(step)) p.multipleOf = Number(step);
        } else if (f.type === 'date') {
          f.kind = 'value';
          p = { type: 'string', format: 'date' };
          description = description ? description + ' (' + DATE_NOTE + ')' : DATE_NOTE;
        } else {
          f.kind = 'value';
          p = { type: 'string' };
          if (FORMATS[f.type]) p.format = FORMATS[f.type];
          var pattern = c.getAttribute('pattern');
          if (pattern) p.pattern = pattern;
        }
        if (description) p.description = description;
        if (
          f.controls.some(function (x) {
            return x.required;
          })
        ) {
          required.push(name);
        }
        properties[name] = p;
      });
      return { schema: { type: 'object', properties: properties, required: required }, fields: fields };
    }

    function touched(c) {
      c.dispatchEvent(new Event('input', { bubbles: true }));
      c.dispatchEvent(new Event('change', { bubbles: true }));
    }

    function fill(fields, args) {
      Object.keys(args).forEach(function (key) {
        var f = fields[key];
        var v = args[key];
        var bad = failure('DataError');
        if (f.kind === 'radio') {
          var hit = f.controls.filter(function (r) {
            return r.value === String(v);
          })[0];
          if (!hit) throw bad;
          hit.checked = true;
          touched(hit);
        } else if (f.kind === 'checkbox') {
          if (typeof v !== 'boolean') throw bad;
          f.controls[0].checked = v;
          touched(f.controls[0]);
        } else if (f.kind === 'checkboxes') {
          if (!Array.isArray(v)) throw bad;
          var all = f.controls.map(function (b) {
            return b.value;
          });
          var want = v.map(String);
          if (
            want.some(function (w) {
              return all.indexOf(w) < 0;
            })
          ) {
            throw bad;
          }
          f.controls.forEach(function (b) {
            var on = want.indexOf(b.value) >= 0;
            if (b.checked !== on) {
              b.checked = on;
              touched(b);
            }
          });
        } else if (f.kind === 'select' || f.kind === 'multiselect') {
          var s = f.controls[0];
          var offered = Array.prototype.map.call(s.options, function (o) {
            return o.value;
          });
          var list = f.kind === 'select' ? [String(v)] : Array.isArray(v) ? v.map(String) : null;
          if (
            !list ||
            list.some(function (w) {
              return offered.indexOf(w) < 0;
            })
          ) {
            throw bad;
          }
          Array.prototype.forEach.call(s.options, function (o) {
            o.selected = list.indexOf(o.value) >= 0;
          });
          touched(s);
        } else {
          f.controls[0].value = v === null || v === undefined ? '' : String(v);
          touched(f.controls[0]);
        }
      });
    }

    // The submit event a form tool sends: Chrome's agentInvoked and
    // respondWith(), which only works while the event is being dispatched.
    function agentEvent(ev, respond) {
      var open = true;
      Object.defineProperty(ev, 'agentInvoked', { value: true, configurable: true });
      Object.defineProperty(ev, 'respondWith', {
        configurable: true,
        value: function (p) {
          if (!open) throw new DOMException('respondWith() was called after the submit event was dispatched', 'InvalidStateError');
          respond(
            Promise.resolve(p).then(null, function () {
              throw failure('OperationError');
            }),
          );
        },
      });
      return function () {
        open = false;
      };
    }
    function settle(ev, responded) {
      if (responded) return responded;
      // preventDefault() without respondWith(): nothing will answer.
      if (ev.defaultPrevented) throw failure('OperationError');
      return NAVIGATED;
    }
    function navigate(form) {
      if (opts.preview) {
        if (opts.onFormNavigate) opts.onFormNavigate(form);
      } else {
        HTMLFormElement.prototype.submit.call(form);
      }
      return NAVIGATED;
    }

    function submitNow(form) {
      var responded = null;
      var ev =
        typeof SubmitEvent === 'function'
          ? new SubmitEvent('submit', { bubbles: true, cancelable: true })
          : new Event('submit', { bubbles: true, cancelable: true });
      var close = agentEvent(ev, function (p) {
        responded = p;
      });
      try {
        form.dispatchEvent(ev);
      } finally {
        close();
      }
      var out = settle(ev, responded);
      return out === NAVIGATED ? navigate(form) : out;
    }

    // Without \`toolautosubmit\` the visitor submits: the form is filled, and
    // their own submit event is the one the page answers.
    function awaitVisitor(form, signal) {
      return new Promise(function (resolve, reject) {
        function onSubmit(ev) {
          var responded = null;
          var close = agentEvent(ev, function (p) {
            responded = p;
          });
          done();
          setTimeout(function () {
            close();
            try {
              resolve(settle(ev, responded));
            } catch (e) {
              reject(e);
            }
          }, 0);
        }
        function onAbort() {
          done();
          reject(signal.reason);
        }
        // Chrome cancels the call when the form is reset or leaves the page.
        function onReset(ev) {
          if (ev.defaultPrevented) return;
          done();
          reject(failure('AbortError'));
        }
        var removal = new MutationObserver(function () {
          if (form.isConnected) return;
          done();
          reject(failure('AbortError'));
        });
        function done() {
          form.removeEventListener('submit', onSubmit, true);
          form.removeEventListener('reset', onReset);
          signal.removeEventListener('abort', onAbort);
          removal.disconnect();
        }
        form.addEventListener('submit', onSubmit, true);
        form.addEventListener('reset', onReset);
        signal.addEventListener('abort', onAbort);
        removal.observe(document, { childList: true, subtree: true });
      });
    }

    function runForm(form, args, signal) {
      var built = formSchema(form);
      Object.keys(args).forEach(function (k) {
        if (!Object.prototype.hasOwnProperty.call(built.fields, k)) throw failure('DataError');
      });
      var auto = form.hasAttribute('toolautosubmit') || opts.preview;
      // Without toolautosubmit the visitor submits, so there must be a button.
      if (
        !auto &&
        !Array.prototype.some.call(form.elements, function (e) {
          return e.type === 'submit' || e.type === 'image';
        })
      ) {
        throw failure('OperationError');
      }
      fill(built.fields, args);
      if (!form.checkValidity()) throw failure('OperationError');
      return auto ? submitNow(form) : awaitVisitor(form, signal);
    }

    // ---- the API ----

    mc.registerTool = function (tool, options) {
      return new Promise(function (resolve) {
        var prefix = "Failed to execute 'registerTool' on 'ModelContext': ";
        if (!tool || typeof tool !== 'object') throw new TypeError(prefix + 'parameter 1 is not of type ModelContextTool.');
        ['name', 'description'].forEach(function (k) {
          if (tool[k] === undefined) {
            throw new TypeError(prefix + "Failed to read the '" + k + "' property from 'ModelContextTool': Required member is undefined.");
          }
        });
        if (typeof tool.execute !== 'function') {
          throw new TypeError(prefix + "Failed to read the 'execute' property from 'ModelContextTool': The provided value is not a function.");
        }
        var name = String(tool.name);
        if (!NAME.test(name)) throw new DOMException('Invalid tool name', 'InvalidStateError');
        var taken =
          registered.has(name) ||
          forms().some(function (f) {
            return f.name === name;
          });
        if (taken) throw new DOMException('Duplicate tool name', 'InvalidStateError');
        checkOrigins(options && options.exposedTo, 'Only secure origins are allowed in the exposedTo list.');
        var signal = options && options.signal;
        if (signal && signal.aborted) return resolve();
        // Chrome lists annotations only for a tool registered with some, and
        // then all four.
        var a = tool.annotations;
        var entry = {
          name: name,
          title: tool.title === undefined ? '' : String(tool.title),
          description: String(tool.description),
          inputSchema: copy(tool.inputSchema),
          annotations:
            a === undefined || a === null
              ? undefined
              : {
                  consequentialHint: !!a.consequentialHint,
                  debugging: !!a.debugging,
                  readOnlyHint: !!a.readOnlyHint,
                  untrustedContentHint: !!a.untrustedContentHint,
                },
          execute: tool.execute,
        };
        registered.set(name, entry);
        if (signal) {
          signal.addEventListener('abort', function () {
            if (registered.get(name) !== entry) return;
            registered.delete(name);
            changed();
          });
        }
        changed();
        resolve();
      });
    };

    mc.getTools = function (options) {
      return new Promise(function (resolve) {
        checkOrigins(options && options.fromOrigins, 'Only secure origins are allowed in the fromOrigins list.');
        var list = [];
        registered.forEach(function (t) {
          list.push({
            name: t.name,
            title: t.title,
            description: t.description,
            inputSchema: t.inputSchema === undefined ? null : copy(t.inputSchema),
            annotations: t.annotations ? copy(t.annotations) : null,
          });
        });
        forms().forEach(function (f) {
          list.push({
            name: f.name,
            title: '',
            description: f.description,
            inputSchema: formSchema(f.form).schema,
            annotations: null,
          });
        });
        list.forEach(function (row) {
          row.origin = location.origin;
          row.window = window;
        });
        list.sort(function (x, y) {
          return x.name < y.name ? -1 : x.name > y.name ? 1 : 0;
        });
        resolve(list);
      });
    };

    mc.executeTool = function (tool, input, options) {
      return new Promise(function (resolve, reject) {
        if (input === null || typeof input !== 'object' || Array.isArray(input)) {
          throw new TypeError("Failed to execute 'executeTool' on 'ModelContext': parameter 2 is not of type 'object'.");
        }
        var outer = options && options.signal;
        if (outer && outer.aborted) throw outer.reason;
        var name = tool && tool.name;
        var args = copy(input);
        var ctl = new AbortController();
        var finished = false;
        function finish(ok, value) {
          if (finished) return;
          finished = true;
          if (outer) outer.removeEventListener('abort', onAbort);
          (ok ? resolve : reject)(value);
        }
        function onAbort() {
          ctl.abort(outer.reason);
          fire('toolcancel', name);
          finish(false, outer.reason);
        }
        if (outer) outer.addEventListener('abort', onAbort);
        // Chrome runs the tool in a later task, never during executeTool().
        setTimeout(function () {
          if (finished) return;
          var entry = registered.get(name);
          var form = entry
            ? null
            : forms().filter(function (f) {
                return f.name === name;
              })[0];
          if (!entry && !form) return finish(false, failure('NotFoundError'));
          var run;
          try {
            run = entry ? entry.execute(args, { signal: ctl.signal }) : runForm(form.form, args, ctl.signal);
          } catch (e) {
            run = Promise.reject(e);
          }
          // Once the tool has run, or the form been filled and submitted,
          // whether or not that worked.
          fire('toolactivated', name);
          Promise.resolve(run).then(
            function (v) {
              var text;
              try {
                text = v === NAVIGATED ? null : encode(v);
              } catch (e) {
                return finish(false, failure('OperationError'));
              }
              finish(true, text);
            },
            function (e) {
              if (ctl.signal.aborted) return finish(false, ctl.signal.reason);
              if (form) return finish(false, e);
              var err = failure('OperationError');
              err.thrown = e;
              finish(false, err);
            },
          );
        }, 0);
      });
    };

    try {
      Object.defineProperty(document, 'modelContext', { value: mc, configurable: true, enumerable: true });
    } catch (e) {
      return null;
    }
    return mc;
  }
  /* webmcp-standin:end */

  // Before the page's own scripts, which register their tools after loading
  // this file: where the browser has WebMCP this does nothing.
  installWebMcpStandIn();

  /** Up to 64 of [A-Za-z0-9_-], starting with a letter or \`_\`: what every model behind AeroAI accepts as a function name. */
  function functionName(name, used) {
    var base = String(name).replace(/[^A-Za-z0-9_-]/g, '_');
    if (!/^[A-Za-z_]/.test(base)) base = '_' + base;
    base = base.slice(0, 64);
    var out = base;
    for (var n = 2; used[out]; n++) out = base.slice(0, 64 - String(n).length - 1) + '_' + n;
    used[out] = true;
    return out;
  }

  /** A tool's result for the model: the JSON it holds, or the text as it came. */
  function parseResult(raw) {
    if (typeof raw !== 'string') return raw;
    try {
      return JSON.parse(raw);
    } catch (_) {
      return raw;
    }
  }

  function aborted(signal) {
    return signal.reason !== undefined ? signal.reason : new DOMException('The operation was aborted.', 'AbortError');
  }

  /**
   * A model that can use the page: it answers the conversation, calling the
   * tools the page registered with WebMCP, and every form with \`toolname\`, as
   * it needs to, then resolves with its answer.
   *
   * opts: {
   *   model, contents, systemInstruction?, generationConfig?   as generateContent
   *   onText?, onThought?                                       for each round
   *   onToolCall?:   ({ name, args }) => void                   as a tool starts
   *   onToolResult?: ({ name, args, result?, error? }) => void  as it ends
   *   confirm?: ({ name, args, title, description }) => boolean | Promise<boolean>
   *                  asked before a tool marked consequentialHint runs; the
   *                  default is the browser's confirm()
   *   maxSteps?: number                                         model rounds, default 10
   *   signal?: AbortSignal                                      stops between steps and cancels a running tool
   * }
   *
   * Resolves: { text, contents, toolCalls, finishReason, stopped? }
   *   - contents: the conversation with this turn's calls and results, to
   *     pass back as \`contents\` with the visitor's next message
   *   - toolCalls: [{ name, args, result } | { name, args, error }]
   *   - finishReason: why the last round stopped, as generateContent's
   *   - stopped: 'max_steps' when the model still wanted tools at the limit;
   *     those calls are answered with an error, so \`contents\` stays valid
   *
   * The tools are read again each round, so one that appears after an action
   * is there for the next. A tool's error comes back to the model as a value,
   * for it to recover from.
   */
  async function agent(opts) {
    if (!opts || !opts.model) throw new Error('AeroAI.agent: opts.model is required');
    if (!opts.contents) throw new Error('AeroAI.agent: opts.contents is required');
    var contents =
      typeof opts.contents === 'string'
        ? [{ role: 'user', parts: [{ text: opts.contents }] }]
        : opts.contents.slice();
    var maxSteps = opts.maxSteps > 0 ? Math.floor(opts.maxSteps) : 10;
    var signal = opts.signal;
    var toolCalls = [];
    var mc = document.modelContext;

    for (var step = 1; ; step++) {
      if (signal && signal.aborted) throw aborted(signal);
      var tools = mc && typeof mc.getTools === 'function' ? await mc.getTools() : [];
      var byName = {};
      var used = {};
      var declarations = tools.map(function (t) {
        var fn = functionName(t.name, used);
        byName[fn] = t;
        return {
          name: fn,
          description: t.title ? t.title + ': ' + t.description : t.description,
          parametersJsonSchema: t.inputSchema || { type: 'object', properties: {} },
        };
      });
      var res = await generateContent({
        model: opts.model,
        contents: contents,
        systemInstruction: opts.systemInstruction,
        generationConfig: opts.generationConfig,
        tools: declarations.length ? [{ functionDeclarations: declarations }] : undefined,
        onText: opts.onText,
        onThought: opts.onThought,
      });
      contents.push({ role: 'model', parts: res.parts });
      if (res.functionCalls.length === 0) {
        return { text: res.text, contents: contents, toolCalls: toolCalls, finishReason: res.finishReason };
      }

      var last = step >= maxSteps;
      var responses = [];
      for (var i = 0; i < res.functionCalls.length; i++) {
        var call = res.functionCalls[i];
        var tool = byName[call.name];
        var args = call.args || {};
        // Assigned here, not just declared: \`var\` keeps the last call's value.
        var outcome = null;
        if (last) {
          outcome = { error: 'Stopped: this turn reached its limit of ' + maxSteps + ' steps. Answer with what you have.' };
        } else if (!tool) {
          outcome = { error: 'There is no tool called ' + call.name + ' on this page.' };
        } else {
          if (tool.annotations && tool.annotations.consequentialHint) {
            var ask = { name: tool.name, args: args, title: tool.title || '', description: tool.description };
            var ok = opts.confirm
              ? await opts.confirm(ask)
              : window.confirm('Let the assistant do this?\\n\\n' + (tool.title || tool.name) + ': ' + tool.description);
            if (!ok) outcome = { error: 'The visitor declined this action. Do not try it again unless they ask.' };
          }
          if (!outcome) {
            if (opts.onToolCall) opts.onToolCall({ name: tool.name, args: args });
            try {
              outcome = { result: parseResult(await mc.executeTool(tool, args, signal ? { signal: signal } : undefined)) };
            } catch (e) {
              if (signal && signal.aborted) throw aborted(signal);
              outcome = { error: (e && e.message) || String(e) };
            }
            if (opts.onToolResult) opts.onToolResult(Object.assign({ name: tool.name, args: args }, outcome));
          }
        }
        toolCalls.push(Object.assign({ name: tool ? tool.name : call.name, args: args }, outcome));
        responses.push({ functionResponse: { name: call.name, response: outcome } });
      }
      contents.push({ role: 'user', parts: responses });
      if (last) {
        return { text: res.text, contents: contents, toolCalls: toolCalls, finishReason: res.finishReason, stopped: 'max_steps' };
      }
    }
  }

  // ── decide: yes/no, choice and score answers, on a free tier ────────────
  //
  // Unlike every call above, this one does not run on the visitor's models: neither Antigravity nor Code Assist serves a decision model, so aero asks Jev on opencode zen's free tier (src/api/decide.rs) and the visitor spends none of their own quota. That tier is shared by every page and has a daily allowance, so a call can fail for that alone; its message says so.

  /** Statuses worth waiting out: a rate limit, and TypeSafe's "overloaded" (529). */
  var DECIDE_RETRYABLE = { 429: true, 503: true, 529: true };

  /** zen's answer for a spent free allowance: daily, so hours rather than a busy moment, and not worth the short retries. */
  function isFreeLimit(data) {
    return !!(data && data.error && typeof data.error === 'object' && data.error.type === 'FreeUsageLimitError');
  }

  /** The words for a spent allowance, with how long it lasts when aero passed on \`Retry-After\` (the Builder preview does not). */
  function freeLimitMessage(res) {
    var secs = Number(res.headers.get('retry-after'));
    var hours = Math.max(1, Math.round(secs / 3600));
    var wait = !(secs > 0)
      ? ''
      : secs < 90
        ? ' It resets in a minute.'
        : secs < 3600
          ? ' It resets in about ' + Math.round(secs / 60) + ' minutes.'
          : ' It resets in about ' + hours + (hours === 1 ? ' hour.' : ' hours.');
    return "the free decision model's daily limit is used up." + wait;
  }

  /**
   * The words to show for a failed call. aero's own errors are a string; zen's
   * own are an object with a message; what it passes on from TypeSafe comes as
   * \`detail\`, a string, a list that names each field refused, or an object with
   * an \`error_type\` and sometimes a message. Measured 16 Nov 2026 through zen:
   * an input past the context limit answered \`{ error_type: 'max_tokens_exceeded' }\`
   * and nothing else, and a question TypeSafe refused answered "Invalid request."
   * or a bare "Upstream request failed: Endpoint is unavailable." with no field
   * named, which is why \`questionProblem\` checks the questions before sending.
   */
  function decideErrorText(data, res) {
    if (data && typeof data.error === 'string') return data.error;
    if (data && data.error && typeof data.error.message === 'string') return data.error.message;
    var detail = data && data.detail;
    if (typeof detail === 'string') return detail;
    if (Array.isArray(detail)) {
      var lines = detail
        .map(function (e) {
          var where = e && Array.isArray(e.loc) ? e.loc.filter(function (p) { return p !== 'body'; }).join('.') : '';
          return (where ? where + ': ' : '') + ((e && e.msg) || '');
        })
        .filter(Boolean);
      if (lines.length) return lines.join('; ');
    }
    if (detail && typeof detail === 'object') {
      if (detail.error_type === 'max_tokens_exceeded') {
        return 'the input is too long. The model reads about 32,000 tokens (roughly 120,000 characters) of input and any one question together, and 64,000 for the input and all the questions.';
      }
      if (typeof detail.message === 'string') return detail.message + (detail.error_type ? ' (' + detail.error_type + ')' : '');
      if (typeof detail.error_type === 'string') return detail.error_type;
    }
    return res.status + ' ' + res.statusText;
  }

  /**
   * What a question may not be, by TypeSafe's published schema (its OpenAPI,
   * 16 Nov 2026), or null. Said here because refused over the wire it reaches
   * the page as "Invalid request." with no field named. \`box\` is left out: it
   * finds things in an image, and no image goes through \`decide\`.
   */
  function questionProblem(id, q) {
    var where = 'questions.' + id + ': ';
    if (!q || typeof q !== 'object' || Array.isArray(q)) return where + 'a question is an object with a type';
    var c = q.criteria;
    if (q.type === 'noul') {
      return c == null || (typeof c === 'object' && !Array.isArray(c))
        ? null
        : where + 'a yes/no question\\'s criteria is an object with "true" and "false"';
    }
    if (q.type === 'choice') {
      var options = c && typeof c === 'object' && !Array.isArray(c) ? Object.keys(c).length : 0;
      return options >= 1 && options <= 255 ? null : where + 'a choice takes 1 to 255 options, as an object in criteria';
    }
    if (q.type === 'score') {
      return Array.isArray(c) && c.length >= 1 && c.length <= 10 ? null : where + 'a score takes 1 to 10 levels, as an array in criteria';
    }
    return where + 'type must be "noul", "choice" or "score"';
  }

  /** Text, or a JSON object or array, and not empty. */
  function hasInput(input) {
    if (typeof input === 'string') return input.trim() !== '';
    return !!input && typeof input === 'object' && Object.keys(input).length > 0;
  }

  /**
   * Answer closed-set questions about one input, in one call that usually takes under a second. It writes no text.
   *
   * opts: {
   *   input: string | object | array,               required, not empty. Text, or JSON for structured state, whose
   *                                                 fields a question can name in backticks
   *   questions: { [id: string]: Question },        required, at least one
   * }
   * Question:
   *   { type: 'noul', instructions, criteria?: { true, false } }              yes/no; criteria say what counts as each
   *   { type: 'choice', instructions, criteria: { [option]: description } }   1 to 255 options
   *   { type: 'score', instructions, criteria: [level0, level1, ...] }        1 to 10 levels, level 0 first
   *
   * Resolves with the model's own answer: { model, answers: { [id]: Answer }, usage }
   *   noul:   { type, noul }                                      noul is P(yes), from 0 to 1. No confidence: the value is it
   *   choice: { type, choice, probabilities, confidence }
   *   score:  { type, score, probabilities, legend, confidence }  score is the expected level and can fall between two
   * An answer can also be { type: 'refusal', message } for a question the model declined: check \`type\`.
   */
  async function decide(opts) {
    if (!opts || !hasInput(opts.input)) {
      throw new Error('AeroAI.decide: opts.input is required, as text or a JSON object or array, and not empty');
    }
    var questions = opts.questions;
    if (!questions || typeof questions !== 'object' || Array.isArray(questions) || Object.keys(questions).length === 0) {
      throw new Error('AeroAI.decide: opts.questions must be an object of questions keyed by id, with at least one');
    }
    var ids = Object.keys(questions);
    for (var i = 0; i < ids.length; i++) {
      var problem = questionProblem(ids[i], questions[ids[i]]);
      if (problem) throw new Error('AeroAI.decide: ' + problem);
    }
    var body = JSON.stringify({ input: opts.input, questions: questions });
    for (var attempt = 0; ; attempt++) {
      var res = await aeroFetch('/api/app-ai/decide', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: body,
      });
      // Only a 401 sends the visitor to sign in: the call uses no account of theirs, so there is no 409 to read as "connect one".
      if (res.status === 401) return redirectToLogin(res);
      var data = await res.json().catch(function () { return null; });
      if (res.ok && data) return data;
      // A success with no JSON body is something in between answering for aero (a proxy's page, say): say so rather than hand the page a null.
      if (res.ok) {
        var bare = new Error('AeroAI.decide: aero answered ' + res.status + ' without a JSON body; something between the page and aero may have answered instead.');
        bare.status = res.status;
        throw bare;
      }
      var free = isFreeLimit(data);
      // The Builder preview's own refusal (its cap on calls a minute) is not retried either, as for generateContent.
      var fromPreview = !!(data && data.from === 'builder-preview');
      if (DECIDE_RETRYABLE[res.status] && !free && !fromPreview && attempt < MAX_RETRIES) {
        var asked = Number(res.headers.get('retry-after'));
        await sleep((asked > 0 ? Math.min(Math.ceil(asked), MAX_RETRY_DELAY_SECS) : DEFAULT_RETRY_DELAY_SECS) * 1000);
        continue;
      }
      var err = new Error('AeroAI.decide: ' + (free ? freeLimitMessage(res) : decideErrorText(data, res)));
      err.status = res.status;
      err.body = data;
      throw err;
    }
  }

  window.AeroAI = { models: models, generateContent: generateContent, agent: agent, decide: decide };
})();
`,gu=`<script>(function(){
function memoryStorage(){
  var m=new Map();
  return {
    getItem:function(k){return m.has(k)?m.get(k):null;},
    setItem:function(k,v){m.set(String(k),String(v));},
    removeItem:function(k){m.delete(k);},
    clear:function(){m.clear();},
    key:function(i){return Array.from(m.keys())[i]??null;},
    get length(){return m.size;}
  };
}
function shim(name){
  try{ window[name].length; return; }catch(e){}
  try{ Object.defineProperty(window,name,{value:memoryStorage(),configurable:true}); }catch(e){}
}
shim('localStorage');
shim('sessionStorage');
})();<\/script>`,wu=`<script>(function(){
document.addEventListener('click',function(e){
  if(e.defaultPrevented)return;
  var t=e.target;
  var a=t&&t.closest?t.closest('a[href]'):null;
  if(!a)return;
  var href=a.getAttribute('href');
  if(!href||href.charAt(0)!=='#')return;
  e.preventDefault();
  if(href==='#'){window.scrollTo({top:0,behavior:'smooth'});return;}
  var id=href.slice(1);
  try{id=decodeURIComponent(id);}catch(err){}
  var el=document.getElementById(id);
  if(!el){try{el=document.querySelector('a[name="'+CSS.escape(id)+'"]');}catch(err){}}
  if(el)el.scrollIntoView({behavior:'smooth',block:'start'});
});
})();<\/script>`,ds=1e3;function vu(t,n){const a=typeof t.ts=="number"&&Number.isFinite(new Date(t.ts).getTime())?t.ts:Date.now();return a<n?null:{level:t.level==="info"||t.level==="warn"||t.level==="error"?t.level:"log",text:typeof t.text=="string"?t.text.slice(0,ds):"",ts:a}}const bu=`<script>(function(){
function send(level,text){
  try{parent.postMessage({type:'aero-console',level:level,text:String(text).slice(0,${ds}),ts:Date.now()},'*');}catch(e){}
}
function ser(a){
  if(typeof a==='string')return a;
  if(a instanceof Error)return a.stack||String(a);
  if(typeof Element!=='undefined'&&a instanceof Element){
    var h=a.outerHTML;return h?(h.length>200?h.slice(0,200)+'\\u2026':h):'<'+a.tagName.toLowerCase()+'>';
  }
  if(a===window)return '[window]';
  if(a===document)return '[document]';
  if(typeof Event!=='undefined'&&a instanceof Event)return '[Event '+a.type+']';
  try{
    var s=JSON.stringify(a);
    if(s!==undefined&&s!=='{}')return s;
  }catch(e){}
  return Object.prototype.toString.call(a);
}
function fmt(args){
  var out=[];
  for(var i=0;i<args.length;i++){out.push(ser(args[i]));}
  return out.join(' ');
}
['log','info','warn','error','debug'].forEach(function(m){
  var orig=console[m]&&console[m].bind(console);
  console[m]=function(){send(m==='debug'?'log':m,fmt(arguments));if(orig)orig.apply(null,arguments);};
});
window.addEventListener('error',function(e){
  var t=e.target;
  if(t&&t!==window&&(t.src||t.href)){send('error','Failed to load resource: '+(t.src||t.href));return;}
  send('error',(e.message||'Script error')+(e.filename?' ('+e.filename+':'+e.lineno+')':''));
},true);
window.addEventListener('unhandledrejection',function(e){
  var r=e.reason;
  send('error','Unhandled promise rejection: '+(r&&r.stack?r.stack:String(r)));
});
})();<\/script>`;function yu(t,n,a,i){return`<script>window.__AeroPreviewConfig=${JSON.stringify({origin:t,relay:n,token:a,replyTag:i}).replace(/</g,"\\u003c")};<\/script><script>${pu.replace(/<\/script/gi,"<\\/script")}<\/script>`}const xr="/* webmcp-standin:start */",xu="/* webmcp-standin:end */";function ku(t){const n=t.indexOf(xr),a=t.indexOf(xu);if(n<0||a<n||t.indexOf(xr,n+1)>=0)throw new Error("aero-ai.js must hold exactly one webmcp-standin:start … end block");return t.slice(n+xr.length,a)}const Su=`<script>(function(){
`+ku(mu).replace(/<\/script/gi,"<\\/script")+`
var navigation=null;
installWebMcpStandIn({force:true,preview:true,onFormNavigate:function(f){
  navigation={action:f.getAttribute('action')||location.href,method:(f.getAttribute('method')||'get').toLowerCase()};
}});
var MAX_TOOLS=100,MAX_TEXT=2000,MAX_RESULT=12000;
function clip(s,n){s=String(s);return s.length>n?s.slice(0,n)+'... ['+(s.length-n)+' more chars]':s;}
function api(){
  var m=document.modelContext;
  return m&&typeof m.getTools==='function'&&typeof m.executeTool==='function'?m:null;
}
var GONE='The page replaced document.modelContext, so its tools cannot be reached.';
function formOf(name){
  var all=document.querySelectorAll('form[toolname]');
  for(var i=0;i<all.length;i++){if(all[i].getAttribute('toolname')===name)return all[i];}
  return null;
}
async function list(){
  var m=api();
  if(!m)return {tools:[],note:GONE};
  var tools=await m.getTools();
  var out={tools:tools.slice(0,MAX_TOOLS).map(function(t){
    var row={name:t.name};
    if(t.title)row.title=t.title;
    row.description=clip(t.description,MAX_TEXT);
    if(t.inputSchema!=null)row.input_schema=t.inputSchema;
    var f=formOf(t.name);
    if(f)row.form={autosubmit:f.hasAttribute('toolautosubmit')};
    else if(t.annotations)row.annotations=t.annotations;
    return row;
  })};
  if(tools.length>MAX_TOOLS)out.note='Showing '+MAX_TOOLS+' of '+tools.length+' tools.';
  if(!tools.length)out.note='The page offers no tools: it registers none with document.modelContext.registerTool and has no <form> with both toolname and tooldescription.';
  return out;
}
async function call(a){
  var m=api();
  if(!m)return {error:GONE};
  var name=String(a.name||'');
  var tools=await m.getTools();
  var tool=tools.filter(function(t){return t.name===name;})[0];
  if(!tool)return {error:'The page has no tool named "'+name+'".',available:tools.map(function(t){return t.name;})};
  var input=a.args==null?{}:a.args;
  var timeout=Number(a.timeout)||30000;
  var form=formOf(name);
  var dialogs=[];
  var oa=window.alert,oc=window.confirm,op=window.prompt;
  window.alert=function(x){dialogs.push({kind:'alert',message:clip(x,300)});};
  window.confirm=function(x){dialogs.push({kind:'confirm',message:clip(x,300),answered:true});return true;};
  window.prompt=function(x){dialogs.push({kind:'prompt',message:clip(x,300),answered:''});return '';};
  navigation=null;
  var ctl=new AbortController(),timer,res;
  try{
    var raw=await Promise.race([
      m.executeTool(tool,input,{signal:ctl.signal}),
      new Promise(function(_,reject){timer=setTimeout(function(){
        ctl.abort();
        reject(new Error('the tool did not finish within '+Math.round(timeout/1000)+'s, so the call was cancelled'));
      },timeout);})
    ]);
    var value=raw;
    if(typeof raw==='string'){try{value=JSON.parse(raw);}catch(e){}}
    var text=typeof value==='string'?value:JSON.stringify(value);
    res=text!==undefined&&text.length>MAX_RESULT?{ok:true,result:clip(text,MAX_RESULT)}:{ok:true,result:value};
  }catch(e){
    res={error:(e&&e.message)||String(e)};
    if(e&&e.name&&e.name!=='Error')res.error_name=e.name;
    if(e&&e.thrown!==undefined){
      res.thrown=clip((e.thrown&&(e.thrown.stack||e.thrown.message))||String(e.thrown),1500);
      res.hint='The tool threw. An agent gets only the generic error above, never what was thrown: return { error: "..." } from execute for a failure the agent should read.';
    }
  }finally{
    clearTimeout(timer);
    window.alert=oa;window.confirm=oc;window.prompt=op;
  }
  if(navigation){
    res.would_submit=navigation;
    res.note='Nothing handled the submit, so on the published page the form submits for real and the agent gets null. Handle it: event.preventDefault() and event.respondWith(result) in a submit listener, when event.agentInvoked.';
  }else if(form&&!form.hasAttribute('toolautosubmit')){
    res.note='No toolautosubmit: on the published page the browser fills this form and waits for the visitor to submit it. The preview submitted it for you.';
  }
  if(dialogs.length)res.dialogs=dialogs;
  return res;
}
window.__aeroPageTools=function(op,args){return op==='list_page_tools'?list():call(args||{});};
})();<\/script>`,Tu=`<script>(function(){
var module={exports:{}};var exports=module.exports;
`+hu.replace(/<\/script/gi,"<\\/script")+`
var h2i=module.exports;
// A WebGL canvas drops its picture once the browser has shown it, and
// html-to-image, which reads it later, got a blank: a page with a 3D view was
// captured as one with an empty box, and an agent told to look at its work
// would have rewritten a page that was fine. So here every WebGL canvas keeps
// its last frame. Not on the published page, where it would only cost the
// viewer. Accepted: a page that never clears its canvas, and counts on the
// browser to between frames, smears in the preview and not when published.
// three.js and the like clear it themselves.
var getContext=HTMLCanvasElement.prototype.getContext;
HTMLCanvasElement.prototype.getContext=function(type,options){
  if(/webgl/.test(type))options=Object.assign({},options,{preserveDrawingBuffer:true});
  return getContext.call(this,type,options);
};
var PNG_CEILING=1400000;
function pageBg(){
  // The browser paints the viewport with html's background, falling back to
  // body's (CSS background propagation). Mirror that for the areas of the
  // canvas the document doesn't cover, instead of hardcoding white.
  var b=getComputedStyle(document.documentElement).backgroundColor;
  if(!b||b==='transparent'||b==='rgba(0, 0, 0, 0)')b=getComputedStyle(document.body).backgroundColor;
  if(!b||b==='transparent'||b==='rgba(0, 0, 0, 0)')b='#ffffff';
  return b;
}
function aeroCaptureSize(vw,vh,person,dpr){
  var long=Math.max(vw,vh);
  var ratio=person?Math.min(2,dpr||1,2560/long):Math.min(1,1024/long);
  return {width:Math.max(1,Math.round(vw*ratio)),height:Math.max(1,Math.round(vh*ratio))};
}
// The children html-to-image clones for a node, so a walk of the live page sees
// what the picture does.
function aeroKids(el){
  if(el.shadowRoot)return el.shadowRoot.childNodes;
  if(el.localName==='slot'&&el.assignedNodes().length)return el.assignedNodes();
  return el.childNodes;
}
// What makes an element the containing block of the fixed elements inside it,
// which are then not fixed to the viewport.
function aeroHoldsFixed(cs,isRoot){
  var props=['transform','translate','rotate','scale','perspective'];
  // A filter on the root element holds nothing.
  if(!isRoot)props=props.concat('filter','backdropFilter');
  return props.some(function(p){return cs[p]&&cs[p]!=='none';})||
    /paint|layout|strict|content/.test(cs.contain||'')||(isRoot?/transform|perspective/:/transform|perspective|filter/).test(cs.willChange||'');
}
function aeroCut(a,b){
  return {l:Math.max(a.l,b.l),t:Math.max(a.t,b.t),r:Math.min(a.r,b.r),b:Math.min(a.b,b.b)};
}
function aeroLine(s){
  return Array.from(String(s||'').replace(/\\s+/g,' ').trim()).slice(0,80).join('');
}
// What an element says. Never what was typed into it, a password least of all:
// only a button's value is its label.
function aeroPartText(el){
  var tag=el.localName;
  var own='';
  if(tag!=='textarea'){
    for(var i=0;i<el.childNodes.length;i++){if(el.childNodes[i].nodeType===3)own+=el.childNodes[i].nodeValue+' ';}
  }
  var text=aeroLine(own);
  if(!text&&/^(button|a|label|th|td|li|h[1-6]|p|option)$/.test(tag))text=aeroLine(el.innerText);
  if(!text&&tag==='input'&&/^(button|submit|reset)$/.test(el.type))text=aeroLine(el.value);
  return text||aeroLine(el.getAttribute('aria-label'))||aeroLine(el.getAttribute('alt'))||aeroLine(el.getAttribute('placeholder'));
}
// Not the property, which on a form is its field named "id".
function aeroId(el){return el.getAttribute('id')||'';}
function aeroPartName(el){
  var id=aeroId(el);
  var name=el.localName+(id?'#'+id:'');
  var classes=(el.getAttribute('class')||'').split(/\\s+/).filter(Boolean).slice(0,2);
  return name+classes.map(function(c){return '.'+c;}).join('');
}
// Candidates come in document order, each {id, keen, rect, box:{l,t,r,b}, up}:
// rect is the element's own, box what of it shows, up its parent element's
// candidate. A wrapper and its only content have one box, and naming both would
// be noise: the one with an id stays, else the inner one. Over the cap, the
// ones a person is likely to mean stay (an id, words of their own, a control),
// then the biggest.
function aeroPickParts(all,cap){
  all.forEach(function(c){
    var p=c.up;
    while(p&&p.alias)p=p.alias;
    if(!p||p.dropped)return;
    if(['l','t','r','b'].some(function(k){return Math.abs(p.rect[k]-c.rect[k])>1;}))return;
    if(p.id&&!c.id){c.dropped=true;c.alias=p;}else p.dropped=true;
  });
  var kept=all.filter(function(c){return !c.dropped;});
  if(kept.length<=cap)return kept;
  var area=function(c){return (c.box.r-c.box.l)*(c.box.b-c.box.t);};
  var top=new Set(kept.slice().sort(function(a,b){return (b.keen-a.keen)||(area(b)-area(a));}).slice(0,cap));
  return kept.filter(function(c){return top.has(c);});
}
// One synchronous walk of the live page, before anything is cloned: how far
// each fixed or sticky element must move in the clone to sit where it does on
// screen (moves), which boxes are scrolled and how far (scrolled), and for a
// person the elements in view.
function aeroPlanCapture(vw,vh,sx,sy,person){
  var moves=new Map(),scrolled=new Map(),sticky=[],found=[];
  var view={l:0,t:0,r:vw,b:vh};
  var root=document.documentElement;
  var rootClips=getComputedStyle(root).overflow!=='visible';
  function move(el,dx,dy){
    var m=moves.get(el)||{dx:0,dy:0,position:getComputedStyle(el).position};
    m.dx+=dx;m.dy+=dy;
    moves.set(el,m);
  }
  function walk(el,ctx){
    var tag=el.localName;
    if(/^(script|style|link|meta|head|br|template|noscript)$/.test(tag))return;
    var cs=getComputedStyle(el);
    if(cs.display==='none')return;
    var pos=cs.position;
    var holds=aeroHoldsFixed(cs,el===root);
    var stuckIn=ctx.sticky;
    var rect=el.getBoundingClientRect();
    if(pos==='fixed'){
      stuckIn=null;
      // Held by a scrolled box, it scrolls with what is in it.
      if(ctx.held)move(el,-ctx.held.x,-ctx.held.y);else move(el,sx,sy);
    }
    if(pos==='sticky'){
      var s={el:el,up:stuckIn};
      sticky.push(s);
      stuckIn=s;
    }
    if(el!==root&&el!==document.scrollingElement&&!/^(textarea|input|select)$/.test(tag)&&(el.scrollLeft||el.scrollTop)){
      // The strip a scroll bar takes from the content, if it takes one. Under a
      // pixel is the rounding of these sizes.
      var bar=function(all,one,two){var w=all-parseFloat(one)-parseFloat(two);return w>1?w:0;};
      scrolled.set(el,{
        x:el.scrollLeft,y:el.scrollTop,places:pos!=='static'||holds,width:el.offsetWidth,height:el.offsetHeight,
        barW:bar(el.offsetWidth-el.clientWidth,cs.borderLeftWidth,cs.borderRightWidth),
        barH:bar(el.offsetHeight-el.clientHeight,cs.borderTopWidth,cs.borderBottomWidth)
      });
    }
    var clip=ctx.flow;
    if(pos==='fixed')clip=ctx.fixed;
    if(pos==='absolute')clip=ctx.abs;
    var opacity=Number(cs.opacity);
    var cand=null;
    // What a closed details or content-visibility hides still has a box and a
    // visibility of visible; only checkVisibility knows.
    if(person&&opacity!==0&&el!==root&&el.getAttribute('data-aero-shim')!=='1'&&cs.visibility!=='hidden'&&rect.width>=4&&rect.height>=4&&(!el.checkVisibility||el.checkVisibility())){
      var box=aeroCut({l:rect.left,t:rect.top,r:rect.right,b:rect.bottom},clip);
      if(box.r-box.l>=1&&box.b-box.t>=1){
        var text=aeroPartText(el);
        var control=el.matches('a,button,input,select,textarea,summary,label,[onclick],[tabindex],[role=button],[role=link],[role=tab],[role=menuitem],[role=checkbox],[role=radio],[role=switch],[role=option]');
        var id=aeroId(el);
        cand={el:el,id:id,text:text,keen:id||text||control?1:0,rect:{l:rect.left,t:rect.top,r:rect.right,b:rect.bottom},box:box,up:ctx.up};
        found.push(cand);
      }
    }
    if(tag==='svg')return;
    var inner=clip;
    // body's overflow is the viewport's own unless html has one.
    if(el!==root&&!(el===document.body&&!rootClips)&&cs.display!=='inline'&&cs.display!=='contents'&&(cs.overflowX!=='visible'||cs.overflowY!=='visible')){
      inner=aeroCut(clip,{l:rect.left+el.clientLeft,t:rect.top+el.clientTop,r:rect.left+el.clientLeft+el.clientWidth,b:rect.top+el.clientTop+el.clientHeight});
    }
    var next={
      sticky:stuckIn,
      up:cand,
      held:holds?scrolled.get(el)||{x:0,y:0}:ctx.held,
      flow:inner,
      abs:pos!=='static'||holds?inner:ctx.abs,
      fixed:holds?inner:ctx.fixed
    };
    // Nothing inside a see-through element shows, but it still has to be moved:
    // it keeps its place in the layout.
    if(opacity===0)next.flow=next.abs=next.fixed={l:0,t:0,r:0,b:0};
    var kids=aeroKids(el);
    for(var i=0;i<kids.length;i++){if(kids[i].nodeType===1)walk(kids[i],next);}
  }
  walk(root,{sticky:null,up:null,held:null,flow:view,abs:view,fixed:view});
  // Where each sticky element would lie unstuck can only be measured: all are
  // made relative at once, read, and put back before the browser paints or any
  // page script runs. A page's MutationObserver can see the style attribute
  // change and change back; nothing else can.
  if(sticky.length){
    var stuck=sticky.map(function(s){return s.el.getBoundingClientRect();});
    var styles=sticky.map(function(s){return s.el.getAttribute('style');});
    try{
      sticky.forEach(function(s){
        ['top','right','bottom','left'].forEach(function(p){s.el.style.setProperty(p,'auto','important');});
        s.el.style.setProperty('position','relative','important');
      });
      sticky.forEach(function(s,i){
        var r=s.el.getBoundingClientRect();
        s.dx=stuck[i].left-r.left;s.dy=stuck[i].top-r.top;
      });
    }finally{
      sticky.forEach(function(s,i){
        if(styles[i]===null)s.el.removeAttribute('style');else s.el.setAttribute('style',styles[i]);
      });
    }
    // A sticky element inside another already moves with it, so only the rest
    // is its own.
    sticky.forEach(function(s){move(s.el,s.dx-(s.up?s.up.dx:0),s.dy-(s.up?s.up.dy:0));});
  }
  var parts=person?aeroPickParts(found,500).map(function(c){
    var part={el:aeroPartName(c.el),x:c.box.l/vw,y:c.box.t/vh,w:(c.box.r-c.box.l)/vw,h:(c.box.b-c.box.t)/vh};
    if(c.text)part.text=c.text;
    return part;
  }):undefined;
  return {moves:moves,scrolled:scrolled,parts:parts};
}
// Shows a clone's content from where the live box is scrolled to: all of it
// goes into one box inside, which has the layout (padding, flex, grid) and is
// pulled back by negative margins. Moving the children themselves took relative
// positions, and a positioned element paints over the ones that are not: rows
// came out on top of the header they had scrolled under.
function aeroShowScrolled(clone,at){
  var st=clone.style;
  var own=function(p){return st.getPropertyValue(p);};
  var px=function(p){return parseFloat(own(p))||0;};
  var pad={t:px('padding-top'),r:px('padding-right'),b:px('padding-bottom'),l:px('padding-left')};
  var display=own('display');
  var inside=/flex/.test(display)?'flex':/grid/.test(display)?'grid':'flow-root';
  var css={all:'unset',display:inside,'box-sizing':'border-box',
    width:'calc(100% + '+(pad.l+pad.r-at.barW)+'px)',height:'calc(100% + '+(pad.t+pad.b-at.barH)+'px)',
    // Left to right ignores the right margin of a box whose width is set, right
    // to left the left one.
    'margin-top':-pad.t-at.y+'px','margin-left':-pad.l-at.x+'px','margin-right':-pad.r+at.x+'px'};
  ['padding-top','padding-right','padding-bottom','padding-left','flex-direction','flex-wrap','justify-content','justify-items','align-content','align-items','row-gap','column-gap','grid-template-columns','grid-template-rows','grid-template-areas','grid-auto-columns','grid-auto-rows','grid-auto-flow','column-count','column-width'].forEach(function(p){if(own(p))css[p]=own(p);});
  // What the box placed, this places: absolute children scroll with it.
  if(at.places)css.position='relative';
  var inner=clone.ownerDocument.createElementNS('http://www.w3.org/1999/xhtml','aero-scroll');
  // The page's own style elements are in the clone too. Its rules for the box's
  // children, and html-to-image's for its ::before and ::after, are to find
  // them where they are now.
  ['class','id'].forEach(function(a){if(clone.hasAttribute(a)){inner.setAttribute(a,clone.getAttribute(a));clone.removeAttribute(a);}});
  inner.setAttribute('style',Object.keys(css).map(function(p){return p+':'+css[p]+'!important';}).join(';'));
  while(clone.firstChild)inner.appendChild(clone.firstChild);
  clone.appendChild(inner);
  // A bar in a still picture sits at its start, which is not where the box is.
  st.setProperty('overflow','hidden','important');
  if(inside!=='flow-root')st.setProperty('display',/^inline/.test(display)?'inline-block':'block','important');
  if(at.barW||at.barH){
    st.setProperty('box-sizing','border-box','important');
    st.setProperty('width',at.width+'px','important');
    st.setProperty('height',at.height+'px','important');
  }
}
// Pairs the clone with the live page and applies the plan. kids holds, for each
// live element, the children html-to-image actually cloned, in order: they are
// the first element children of its clone, ahead of any style or symbols it
// appends. canvas and video come out as img, so pairs are by position, not by
// name.
function aeroCorrectClone(live,clone,plan,kids){
  var m=plan.moves.get(live);
  if(m){
    var st=clone.style;
    // The page's own style elements are in the clone too, and an !important
    // there beats a plain inline value.
    var set=function(p,v){st.setProperty(p,v,'important');};
    var stuck=m.position==='sticky';
    if(stuck)set('position','relative');
    if(stuck&&(!st.zIndex||st.zIndex==='auto'))set('z-index','0');
    set('left',((!stuck&&parseFloat(st.left))||0)+m.dx+'px');
    set('top',((!stuck&&parseFloat(st.top))||0)+m.dy+'px');
    set('right','auto');set('bottom','auto');
  }
  // Taken before a scrolled box's content is wrapped, which leaves it no
  // children of its own.
  var theirs=Array.from(clone.children);
  var at=plan.scrolled.get(live);
  if(at)aeroShowScrolled(clone,at);
  var mine=kids.get(live)||[];
  // Web fonts go in as a style element ahead of the root's own children.
  var skip=live===document.documentElement&&theirs[0]&&theirs[0].localName==='style'?1:0;
  for(var i=0;i<mine.length&&theirs[i+skip];i++)aeroCorrectClone(mine[i],theirs[i+skip],plan,kids);
}
// The page as html-to-image wrote it out, read back as XML, which refuses what
// HTML lets through: an attribute named @click or x-on:click (Alpine), a
// control character in the text, two hyphens in a comment inside an inline svg,
// which is cloned whole and so never meets the filter below. One of any failed
// every capture of the page. They draw nothing, so where the text does not
// parse they are taken out. Tags and attributes can be matched as text here
// because the serializer has escaped every < and > inside a value. The comment's
// opening is spelled with a count: whole, in an inline script, it is markup.
function aeroParseSvg(text){
  var parse=function(t){
    var doc=new DOMParser().parseFromString(t,'image/svg+xml');
    // It does not throw: the error comes as an element, beside as much of the
    // page as was read before it.
    return doc.querySelector('parsererror')?null:doc.documentElement;
  };
  var svg=parse(text)||parse(text.replace(/[\\x00-\\x08\\x0b\\x0c\\x0e-\\x1f\\ufffe\\uffff]/g,'').replace(/<!-{2}[\\s\\S]*?-{2}>/g,'').replace(/<[a-zA-Z][^>]*>/g,function(tag){
    return tag.replace(/\\s([^\\s=]+)="[^"]*"/g,function(attr,name){return /^((xmlns|xlink|xml):)?[a-zA-Z_][\\w.-]*$/.test(name)?attr:'';});
  }));
  if(!svg)throw new Error('the page has markup that cannot be drawn as a picture');
  return svg;
}
// html-to-image reads every stylesheet's rules to embed the page's web fonts,
// and a sheet from another origin (a CDN's font or library CSS) cannot be
// read from this opaque-origin document. It says so through console.error,
// which the console shim hands to the agent's console tool and the observer,
// and both took the sheet for broken. So its notes about such sheets are
// dropped while a capture runs, and nothing else is. Each is matched whole,
// and the one naming a sheet only when it names one of the document's: matched
// by their opening words, a page's own console.error that began the same way
// was dropped too. Installed once, with a count, rather than swapped in and
// out per capture: two captures that overlapped would restore each other's
// function and leave the filter on for good. The wording is html-to-image's
// own, pinned by previewShim.test.ts.
var capturing=0;
var H2I_SHEET_NOTES=['Error inlining remote css file','Error loading remote stylesheet','Error loading remote css'];
var H2I_SHEET_READ='Error while reading CSS rules from ';
function h2iSheetNote(m){
  if(H2I_SHEET_NOTES.indexOf(m)>=0)return true;
  if(m.indexOf(H2I_SHEET_READ)!==0)return false;
  var href=m.slice(H2I_SHEET_READ.length);
  for(var i=0;i<document.styleSheets.length;i++){if(document.styleSheets[i].href===href)return true;}
  return false;
}
var consoleError=console.error;
console.error=function(m){
  if(capturing>0&&typeof m==='string'&&h2iSheetNote(m))return;
  return consoleError.apply(console,arguments);
};
function shown(){
  if(document.visibilityState==='hidden'){
    throw new Error('cannot capture while the browser tab is in the background — the page only renders when visible. Continue without the screenshot, or ask the user to bring the tab forward first.');
  }
}
window.__aeroCaptureScreenshot=async function(args){
  shown();
  // Asked for as the page opens, as when the camera is pressed over the code:
  // its styles, pictures and modules are there with its load event. No longer
  // than it takes to tell that one of them is not coming.
  if(document.readyState!=='complete'){
    await new Promise(function(r){window.addEventListener('load',r,{once:true});setTimeout(r,5000);});
    // What a script draws as it loads is on screen a frame later.
    await new Promise(function(r){requestAnimationFrame(function(){requestAnimationFrame(r);});setTimeout(r,300);});
  }
  shown();
  var person=!!(args&&args.person===true);
  var bg=pageBg();
  var de=document.documentElement;
  var docW=Math.max(de.scrollWidth,de.clientWidth);
  var docH=Math.max(de.scrollHeight,de.clientHeight);
  var ww=Math.max(1,window.innerWidth),wh=Math.max(1,window.innerHeight);
  var vw=Math.max(1,Math.min(ww,docW));
  var vh=Math.max(1,Math.min(wh,docH));
  var sx=Math.max(0,Math.min(window.scrollX,docW-vw));
  var sy=Math.max(0,Math.min(window.scrollY,docH-vh));
  var size=aeroCaptureSize(vw,vh,person,window.devicePixelRatio);
  var plan=aeroPlanCapture(vw,vh,sx,sy,person);
  var kids=new Map();
  var failedImages=0;
  var img=new Image();
  capturing++;
  try{
    // The whole document (width/height override html-to-image's default
    // viewport sizing). The filter drops nothing: it notes what gets cloned, so
    // the clone can be paired with the page even if the page changes meanwhile.
    var url=await h2i.toSvg(de,{
      backgroundColor:bg,
      width:docW,
      height:docH,
      filter:function(node){
        // Two hyphens inside a comment are not XML either, and people rule off
        // their sections with them.
        if(node.nodeType===8)return false;
        if(node.nodeType===1){
          var up=node.assignedSlot||node.parentNode;
          // By its type: a link and a form can have a host property too.
          if(up&&up.nodeType===11)up=up.host;
          if(!kids.has(up))kids.set(up,[]);
          kids.get(up).push(node);
        }
        return true;
      },
      onImageErrorHandler:function(){failedImages++;}
    });
    var svg=aeroParseSvg(decodeURIComponent(url.slice(url.indexOf(',')+1)));
    var frame=svg.firstElementChild;
    aeroCorrectClone(de,frame.firstElementChild,plan,kids);
    // Only the viewport is drawn. The SVG is the window's size, not the
    // picture's: it is what the page's @media rules see, and at 1024 wide they
    // hid a sidebar that was on screen. They count a scroll bar as part of the
    // window too, so its strip is in the SVG and falls outside the picture.
    // Drawn larger it stays sharp, as it is no bitmap yet.
    frame.setAttribute('width',docW);
    frame.setAttribute('height',docH);
    svg.setAttribute('viewBox',sx+' '+sy+' '+ww+' '+wh);
    svg.setAttribute('width',ww);
    svg.setAttribute('height',wh);
    svg.setAttribute('preserveAspectRatio','none');
    img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(svg));
    await img.decode();
    await new Promise(requestAnimationFrame);
  }catch(e){
    // html-to-image can reject with a raw Event, which stringifies to the
    // useless '[object Event]'.
    throw new Error((e&&e.message)||(e&&e.type&&('capture failed on a page resource ('+e.type+' event)'))||String(e));
  }finally{
    capturing--;
  }
  var out=document.createElement('canvas');
  out.width=size.width;out.height=size.height;
  var ctx=out.getContext('2d');
  ctx.fillStyle=bg;ctx.fillRect(0,0,size.width,size.height);
  ctx.drawImage(img,0,0,size.width*ww/vw,size.height*wh/vh);
  var dataUrl;
  if(person){
    // A browser that cannot write WebP answers with another type.
    dataUrl=out.toDataURL('image/webp',0.92);
    if(dataUrl.indexOf('data:image/webp')!==0)dataUrl=out.toDataURL('image/png');
  }else{
    dataUrl=out.toDataURL('image/png');
    if(dataUrl.length>PNG_CEILING)dataUrl=out.toDataURL('image/jpeg',0.85);
  }
  var res={image:{mimeType:dataUrl.slice(5,dataUrl.indexOf(';')),data:dataUrl.slice(dataUrl.indexOf(',')+1),width:size.width,height:size.height}};
  if(person){res.view={width:vw,height:vh};res.frame={width:ww,height:wh};res.parts=plan.parts;}
  if(failedImages>0)res.note=failedImages+' <img> element(s) on the page failed to load into the capture and appear blank (broken URL, or a host that does not send CORS headers). CSS background images can fail the same way without being counted. This is a capture limit, not a page bug.';
  return res;
};
})();<\/script>`,Eu="<script>"+fu+`
`+Wi+`
(function(){
// Transport only. The DOM work lives in chrome-extension/dom-engine.js,
// which the line above has already installed as window.__aeroDom.
async function handle(msg){
  var out;
  try{
    if(msg.op==='screenshot'){
      // Replies with its own result shape: no page_state, and — deliberately
      // — no read, which would bump the generation and strand any element
      // indices the model pinned earlier this turn. Preview-only; a real tab
      // is captured by the browser, not from inside the page.
      if(!window.__aeroCaptureScreenshot)throw new Error('screenshot capture is not available in this preview');
      out={type:'aero-dom-op-result',id:msg.id,ok:true,result:await window.__aeroCaptureScreenshot(msg.args),generation:window.__aeroDom.currentGeneration()};
      try{parent.postMessage(out,'*');}catch(e){}
      return;
    }
    if(msg.op==='bash'){
      // Preview-only, like screenshot, and for the same reason it replies with
      // its own shape: it must not read the page, which would bump the
      // generation and strand the element indices the model already holds.
      // msg.generation is ignored for that reason too. A code error is a
      // successful op — the error IS the result — so only a misuse of the
      // call itself falls through to the catch below.
      if(!window.__aeroExec)throw new Error('code execution is not available in this preview');
      var a=msg.args||{};
      // json: the sandbox's page.evaluate, which computes with the value.
      out={type:'aero-dom-op-result',id:msg.id,ok:true,result:await window.__aeroExec.run(a.command,a.timeout,{json:a.json===true}),generation:window.__aeroDom.currentGeneration()};
      try{parent.postMessage(out,'*');}catch(e){}
      return;
    }
    if(msg.op==='list_page_tools'||msg.op==='call_page_tool'){
      // The page's WebMCP tools (WEBMCP_SHIM). Like bash: preview-only, and
      // no read of the page, which would strand the element indices the
      // model holds.
      if(!window.__aeroPageTools)throw new Error('page tools are not available in this preview');
      out={type:'aero-dom-op-result',id:msg.id,ok:true,result:await window.__aeroPageTools(msg.op,msg.args||{}),generation:window.__aeroDom.currentGeneration()};
      try{parent.postMessage(out,'*');}catch(e){}
      return;
    }
    var res=await window.__aeroDom.act(msg.op,msg.args,msg.generation,'record');
    out={type:'aero-dom-op-result',id:msg.id,ok:true,result:res,generation:window.__aeroDom.currentGeneration()};
  }catch(e){
    out={type:'aero-dom-op-result',id:msg.id,ok:false,error:(e&&e.message)||String(e),generation:window.__aeroDom.currentGeneration()};
  }
  try{parent.postMessage(out,'*');}catch(e){}
}

window.addEventListener('message',function(e){
  if(e.source!==parent)return;
  var d=e.data;
  if(!d||d.type!=='aero-dom-op')return;
  handle(d);
});
try{parent.postMessage({type:'aero-dom-ready'},'*');}catch(e){}
})();<\/script>`;function Lo(t,n){const a=(n==null?void 0:n.origin)??(typeof location>"u"?void 0:location.origin);a&&(t=dc(t,a));const i=bu+gu+Su+yu(a??"",(n==null?void 0:n.relay)===!0,(n==null?void 0:n.relayToken)??"",(n==null?void 0:n.replyTag)??"")+wu+(n!=null&&n.screenshot?Tu:"")+Eu,o=t.match(/<head[^>]*>/i);if(!o)return i+t;const u=o.index+o[0].length;return t.slice(0,u)+i+t.slice(u)}const ju="aero-preview-fetch",Au="aero-preview-fetch-reply",Cu="aero-preview-bye",Nu="aero-preview-db",Ru="aero-preview-rows",Mu="aero-preview-rows-held",hs=40;function _u(t,n,a){if(typeof n!="string"||!n.startsWith("/")||n.startsWith("//"))return null;let i;try{i=new URL(n,a)}catch{return null}if(i.origin!==a)return null;const o=i.pathname;return t==="GET"&&o==="/api/app-ai/models"||t==="POST"&&o==="/api/app-ai/v1internal:streamGenerateContent"||t==="POST"&&o==="/api/app-ai/decide"?i.href:null}function Lu(t,n,a){const i=t;if((i==null?void 0:i.type)!==Cu)return!1;if(i.token!==n)return!0;const o=String(i.doc??"");for(const[u,h]of a)h===o&&(u.abort(),a.delete(u));return!0}function Pu(){let t=null;return(n,a)=>{const i=n;return(i==null?void 0:i.type)!==Ru||i.token!==a?null:i.tables&&typeof i.tables=="object"?(t={token:a,tables:i.tables},null):(t==null?void 0:t.token)===a?t.tables:{}}}function Ou(t=hs){const n=[];return a=>{for(;n.length>0&&a-n[0]>=6e4;)n.shift();return n.length>=t?!1:(n.push(a),!0)}}async function Du(t,n,a){const i=x=>{try{t.postMessage({type:Au,id:n.id,tag:a.replyTag,...x},"*")}catch{}},o=(x,p)=>{i({head:{status:x,statusText:"",contentType:"application/json"}}),i({chunk:JSON.stringify({error:p,from:"builder-preview"})}),i({done:!0})},u=String(n.method||"GET").toUpperCase();if(n.body!==void 0&&typeof n.body!="string")return o(400,"The Builder preview sends a request body only as a string of JSON.");const h=_u(u,n.path,a.origin);if(!h)return o(403,`The Builder preview sends only AeroAI's own requests to Aero, and ${u} ${String(n.path).slice(0,80)} is not one.`);if(!a.allow(Date.now()))return o(429,`The Builder preview sends at most ${hs} AeroAI requests a minute. Is the page calling AI on every load, or in a loop?`);let f;try{f=await(a.fetchImpl??fetch)(h,{method:u,credentials:"same-origin",headers:u==="POST"&&n.body!==void 0?{Accept:"application/json","Content-Type":"application/json"}:{Accept:"application/json"},body:u==="POST"?n.body:void 0,signal:a.signal})}catch(x){return i({error:x instanceof Error?x.message:String(x)})}if(i({head:{status:f.status,statusText:f.statusText,contentType:f.headers.get("content-type")??""}}),!f.body)return i({done:!0});const g=f.body.getReader(),w=new TextDecoder;try{for(;;){const{done:p,value:c}=await g.read();if(p)break;const v=w.decode(c,{stream:!0});v&&i({chunk:v})}const x=w.decode();x&&i({chunk:x}),i({done:!0})}catch(x){g.cancel().catch(()=>{}),i({error:x instanceof Error?x.message:String(x)})}}function Iu({url:t,isNew:n,visibility:a,waiting:i=!1,onClose:o}){const u=s.useRef(null),h=s.useRef(null);s.useEffect(()=>{const g=h.current;g&&!g.contains(document.activeElement)&&g.focus()},[]);function f(g){if(g.key==="Escape"){o();return}Fo(g,u.current)}return qo.createPortal(e.jsx("div",{ref:h,tabIndex:-1,className:"fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-ink/45 pt-[calc(env(safe-area-inset-top)+1rem)] pb-[calc(env(safe-area-inset-bottom)+1rem)] pl-[calc(env(safe-area-inset-left)+1rem)] pr-[calc(env(safe-area-inset-right)+1rem)] backdrop-blur-sm focus:outline-none",role:"dialog","aria-modal":"true","aria-labelledby":"publish-success-title",onKeyDown:f,onMouseDown:g=>{Io(g)&&o()},children:e.jsxs("div",{ref:u,className:"w-full max-w-md rounded-lg border border-border bg-surface shadow-lg",children:[e.jsxs("div",{className:"flex flex-col items-center gap-2 px-6 pt-6 text-center",children:[e.jsx(Wo,{className:"h-10 w-10 text-success"}),e.jsx("div",{id:"publish-success-title",className:"text-[15px] font-semibold text-fg",children:i?"Sent for review":n?"Page published":"Update published"}),e.jsx("p",{className:"text-[12px] text-fg-2",children:i?"An admin reviews every app, and every change to one, before it goes live. It opens at this address once they approve it, and the Builder shows what they decide.":n?a==="private"?"Your page is live. Only you and the people you added can open it.":"Your page is live. Anyone with the link can view it.":"The live page now shows your latest changes."})]}),e.jsx("div",{className:"px-6 py-4",children:e.jsx(hc,{url:t})}),e.jsx("div",{className:"flex justify-end border-t border-border px-6 py-3",children:e.jsx(re,{autoFocus:!0,onClick:o,children:"Done"})})]})}),document.body)}function Fu({initialAlias:t,busy:n,error:a,review:i=!1,onCancel:o,onPublish:u}){const[h,f]=s.useState(t),[g,w]=s.useState("public"),[x,p]=s.useState([]),c=s.useRef(null),v=s.useRef(null);s.useEffect(()=>{const k=v.current;k&&!k.contains(document.activeElement)&&k.focus()},[]),s.useLayoutEffect(()=>{const k=v.current;if(!n||!k)return;const E=document.activeElement;E===k||E!=null&&E.closest('[role="dialog"]')&&!k.contains(E)||k.focus()},[n]);function T(k){if(!(oi(k)||k.defaultPrevented)){if(k.key==="Escape"){n||o();return}Fo(k,c.current)}}return qo.createPortal(e.jsx("div",{ref:v,tabIndex:-1,className:"fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-ink/45 pt-[calc(env(safe-area-inset-top)+1rem)] pb-[calc(env(safe-area-inset-bottom)+1rem)] pl-[calc(env(safe-area-inset-left)+1rem)] pr-[calc(env(safe-area-inset-right)+1rem)] backdrop-blur-sm focus:outline-none",role:"dialog","aria-modal":"true","aria-labelledby":"pre-publish-title",onKeyDown:T,onMouseDown:k=>{Io(k)&&!n&&o()},children:e.jsxs("div",{ref:c,className:"w-full max-w-md rounded-lg border border-border bg-surface shadow-lg",children:[e.jsxs("div",{className:"border-b border-border px-6 py-4",children:[e.jsx("div",{id:"pre-publish-title",className:"text-[15px] font-semibold text-fg",children:i?"Send app for review":"Publish app"}),e.jsx("p",{className:"mt-1 text-[12px] text-fg-2",children:"Choose the address and who can open it. You can change both later from Apps."})]}),e.jsxs("div",{className:"space-y-4 px-6 py-4",children:[e.jsxs("div",{children:[e.jsx(ko,{htmlFor:"publish-alias",hint:"optional — leave blank for a UUID URL",children:"Alias"}),e.jsx(Cc,{id:"publish-alias",autoFocus:!0,value:h,disabled:n,onChange:k=>f(k.target.value.toLowerCase()),placeholder:"my-app"}),e.jsxs("div",{className:"mt-1 font-mono text-[11px] text-fg-3",children:["/p/",h.trim()||"<uuid>"]})]}),e.jsxs("div",{children:[e.jsx(ko,{children:"Who can open it"}),e.jsx(fc,{visibility:g,onVisibilityChange:w,grants:x,onGrantsChange:p,disabled:n})]}),a?e.jsx("div",{role:"alert",className:"break-words rounded-md border border-no/30 bg-no-soft px-3 py-2 text-[12px] text-no-strong",children:a}):null]}),e.jsxs("div",{className:"flex justify-end gap-2 border-t border-border px-6 py-3",children:[e.jsx(re,{variant:"secondary",onClick:o,disabled:n,children:"Cancel"}),e.jsxs(re,{onClick:()=>u({alias:h.trim(),visibility:g,grants:x}),disabled:n,children:[e.jsx(Tr,{className:"h-3.5 w-3.5"}),i?n?"Sending…":"Send for review":n?"Publishing…":"Publish"]})]})]})}),document.body)}function $u(t,n){return _r({queryKey:["page-history",t],queryFn:()=>Ie.getPageHistory(t).then(a=>a.versions),enabled:n,retry:!1})}function Po(t,n){return _r({queryKey:["page-history-version",t,n],queryFn:()=>Ie.getPageHistoryVersion(t,n).then(a=>a.html),enabled:n!==null,retry:!1})}function Hu({entries:t,isLoading:n,isError:a,isFetching:i,selectedSha:o,onSelect:u,onRefresh:h}){return e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"flex items-center gap-1.5 border-b border-border px-3 py-2.5 text-[12px] font-semibold text-fg",children:[e.jsx(Er,{className:"h-3.5 w-3.5 text-fg-3"}),e.jsx("span",{className:"flex-1",children:"Version history"}),e.jsx("button",{type:"button",onClick:h,disabled:i,title:"Refresh — GitHub sync runs in the background, so a just-published version can take a moment to appear",className:"font-normal text-fg-3 hover:text-fg disabled:opacity-50",children:"Refresh"})]}),e.jsxs("div",{className:"flex-1 overflow-y-auto p-1.5",children:[n?e.jsx("div",{className:"px-2 py-2 text-[12px] text-fg-3",children:"Loading…"}):null,a?e.jsx("div",{className:"px-2 py-2 text-[12px] text-no-strong",children:"Failed to load history."}):null,t&&t.length===0?e.jsx("div",{className:"px-2 py-2 text-[12px] text-fg-3",children:"No published versions yet."}):null,(t??[]).map(f=>{const g=f.sha===o;return e.jsxs("button",{type:"button",onClick:()=>u(f),className:I("block w-full rounded-md px-2.5 py-2 text-left",g?"bg-ink":"hover:bg-surface-muted"),children:[e.jsx("div",{className:I("text-[12px] font-medium",g?"text-white":"text-fg"),children:new Date(f.committed_at).toLocaleString()}),e.jsxs("div",{className:I("truncate text-[11px]",g?"text-white/70":"text-fg-3"),children:[f.message,f.author_email?` — ${f.author_email}`:""]})]},f.sha)})]})]})}function Bu({entry:t,canRestore:n,onRestore:a,onExit:i}){const o=Mr();return e.jsxs("div",{className:"flex flex-wrap items-center gap-2 border-b border-border bg-surface-muted px-3 py-2 text-[12px]",children:[e.jsx("div",{className:"min-w-0 flex-1 truncate text-fg-2 max-md:basis-full",children:t?e.jsxs(e.Fragment,{children:["Viewing version from ",new Date(t.committed_at).toLocaleString(),t.author_email?` (${t.author_email})`:""," — read-only"]}):"Select a version from the list to preview it"}),e.jsxs(re,{variant:"secondary",size:"sm",onClick:i,children:[e.jsx(ki,{className:"h-3.5 w-3.5"})," Back to current draft"]}),e.jsx(re,{size:"sm",disabled:!n,onClick:async()=>{await o({title:"Restore this version",body:"This replaces your current editor content. Unsaved changes will be lost. The page stays unpublished until you publish again.",confirmLabel:"Restore",variant:"danger"})&&a()},children:"Restore this version"})]})}const Uu=s.lazy(()=>$o(()=>import("./CodeEditor-CBcep-Yp.js"),__vite__mapDeps([0,1,2,3,4,5,6]),import.meta.url).then(t=>({default:t.CodeEditor}))),Ht=[],qu=.75,Wu=.85,kr=[{name:"compact",aliases:["compress"],hint:"[focus instructions]",description:"Summarize the conversation to free up context"},{name:"export",aliases:[],hint:"",description:"Save the conversation as a Markdown file"}];function zu(t){switch(t==null?void 0:t.split(" ")[0]){case"read":case"list":return"reading the app's notes…";case"write":case"edit":case"delete":return"saving the app's notes…";default:return"using the app's notes…"}}function Vu({detail:t}){const[n="",...a]=(t??"").split(" "),i=a.join(" "),o=n==="read"?"read":n==="list"?"listed":n==="delete"?"removed":n==="write"||n==="edit"?"saved":"used";return e.jsxs("span",{children:[o," ",i?e.jsx("span",{className:"font-medium text-fg-2",children:i}):"the app's notes"]})}function Gu(t,n,a){if(a){const i=Math.max(0,Math.ceil((a.deadline-Date.now())/1e3));return`rate-limited — retry ${a.attempt} of ${a.max} in ${i}s…`}if(t&&Zo.includes(t.name))return Tl(t.name,t.detail);if(t)switch(t.name){case"write":return"writing the page…";case"edit":return"editing the page…";case"read":return`reading the page${t.detail?` (${t.detail})`:""}…`;case"grep":return`searching the page${t.detail?` for “${t.detail}”`:""}…`;case"console":return"checking the console…";case"skill":{const{skill:i,guides:o}=es(t.detail);return o?`reading the ${o} guide${o.includes(",")?"s":""}…`:i?`loading the ${i} skill…`:"loading a skill…"}case"action":return`running ${t.detail??"an action"}…`;case"web_search":return t.detail?`searching the web for “${t.detail}”…`:"searching the web…";case"read_url":return t.detail?`reading ${t.detail}…`:"reading a web page…";case"database":return"updating the database…";case"notes":return zu(t.detail);case"bash":return"running code in a sandbox…";case"list_page_tools":return"listing the page’s tools…";case"call_page_tool":return t.detail?`calling the page’s ${t.detail} tool…`:"calling a page tool…";default:return`using ${t.name}…`}return n>=10?`working… (${n}s — large edits can take a minute)`:n>=3?`working… (${n}s)`:"working…"}function Yu(t,n,a,i=()=>a){if(Zo.includes(t.name))return e.jsx(ec,{name:t.name,detail:t.detail,result:n});if(t.name===Sl)return e.jsx(zc,{detail:t.detail,imageUrl:t.imageUrl,args:a,argsAsRun:i,result:n});const{skill:o,guides:u}=t.name==="skill"?es(t.detail):{};return e.jsxs("div",{children:[e.jsx("div",{className:"flex items-center gap-1.5 text-[11px] text-fg-3",children:t.name==="screenshot"?e.jsxs(e.Fragment,{children:[e.jsx(Vo,{className:"h-3 w-3 text-fg-3"}),e.jsx("span",{children:"looked at the page"})]}):t.name==="write"||t.name==="edit"?e.jsxs(e.Fragment,{children:[e.jsx(Ar,{className:"h-3 w-3 text-fg-3"}),e.jsx("span",{children:"edited the page"})]}):u===""?e.jsxs(e.Fragment,{children:[e.jsx(oo,{className:"h-3 w-3 text-fg-3"}),e.jsxs("span",{children:["read no ",e.jsx("span",{className:"font-medium text-fg-2",children:o})," guides"]})]}):u?e.jsxs(e.Fragment,{children:[e.jsx(oo,{className:"h-3 w-3 text-fg-3"}),e.jsxs("span",{children:["read the ",e.jsx("span",{className:"font-medium text-fg-2",children:u})," guide",u.includes(",")?"s":""]})]}):t.name==="skill"?e.jsxs(e.Fragment,{children:[e.jsx(Li,{className:"h-3 w-3 text-fg-3"}),e.jsxs("span",{children:["loaded the ",e.jsx("span",{className:"font-medium text-fg-2",children:t.detail??"unknown"})," skill"]})]}):t.name==="action"?e.jsxs(e.Fragment,{children:[e.jsx(lr,{className:"h-3 w-3 text-fg-3"}),e.jsxs("span",{children:["ran ",e.jsx("span",{className:"font-medium text-fg-2",children:t.detail??"an action"})]})]}):t.name==="console"?e.jsxs(e.Fragment,{children:[e.jsx(lr,{className:"h-3 w-3 text-fg-3"}),e.jsx("span",{children:"checked the console"})]}):t.name==="bash"?e.jsxs(e.Fragment,{children:[e.jsx(lr,{className:"h-3 w-3 text-fg-3"}),e.jsxs("span",{children:["ran code in a sandbox",t.detail?e.jsxs(e.Fragment,{children:[": ",e.jsx("span",{className:"max-w-[16rem] truncate font-medium text-fg-2",children:t.detail})]}):null]})]}):t.name==="list_page_tools"||t.name==="call_page_tool"?e.jsxs(e.Fragment,{children:[e.jsx(Pi,{className:"h-3 w-3 text-fg-3"}),e.jsx("span",{children:t.name==="list_page_tools"?"listed the page’s tools":e.jsxs(e.Fragment,{children:["called the page’s"," ",e.jsx("span",{className:"max-w-[16rem] truncate font-medium text-fg-2",children:t.detail??"a"})," ","tool"]})})]}):t.name==="grep"?e.jsxs(e.Fragment,{children:[e.jsx(Oi,{className:"h-3 w-3 text-fg-3"}),e.jsxs("span",{children:["searched the page",t.detail?e.jsxs(e.Fragment,{children:[" for ",e.jsx("span",{className:"max-w-[16rem] truncate font-medium text-fg-2",children:t.detail})]}):null]})]}):t.name==="database"?e.jsxs(e.Fragment,{children:[e.jsx(Bo,{className:"h-3 w-3 text-fg-3"}),e.jsxs("span",{children:["updated the database",t.detail?` (${t.detail})`:""]})]}):t.name==="notes"?e.jsxs(e.Fragment,{children:[e.jsx(Cr,{className:"h-3 w-3 text-fg-3"}),e.jsx(Vu,{detail:t.detail})]}):t.name==="read"?e.jsxs(e.Fragment,{children:[e.jsx(jr,{className:"h-3 w-3 text-fg-3"}),e.jsxs("span",{children:["read the page",t.detail?` (${t.detail})`:""]})]}):e.jsxs(e.Fragment,{children:[e.jsx(zo,{className:"h-3 w-3"}),e.jsxs("span",{children:["used ",e.jsx("span",{className:"font-medium text-fg-2",children:t.name}),t.detail?` (${t.detail})`:""]})]})}),t.name==="bash"?e.jsx(tc,{result:n}):null,t.name==="screenshot"&&t.imageUrl?e.jsx(Yo,{src:t.imageUrl,name:"Screenshot of the live preview",className:"max-h-48 max-w-full rounded-md border border-border",buttonClassName:"mt-1.5 block max-w-full cursor-zoom-in"}):null]})}function Oo(t){return t instanceof wt?`Publish failed: ${t.message}`:"Publish failed."}const Ku=s.lazy(()=>$o(()=>import("./image-GAAHSSAO-CND7AAVz.js").then(t=>t.A),__vite__mapDeps([7,1,3,4,5,6,8,2,9]),import.meta.url).catch(()=>({default:Xu})));function Xu({onClose:t}){return e.jsxs("div",{className:"flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center text-[13px] text-fg-2",children:["The canvas could not be loaded. Aero may have been updated since this page was opened: reload the page and try again.",e.jsx(re,{size:"sm",variant:"secondary",onClick:t,children:"Back to the preview"})]})}const Do="The preview's AeroDB data is simulated, and starts over at every edit or reload. The published page uses the page's real tables.";function Ju(){var h;const{id:t}=Rc(),n=Mc(),a=((h=n.state)==null?void 0:h.publishContinuation)===!0,i=s.useRef(0),o=s.useRef(t);!a&&t!==o.current&&(i.current+=1),o.current=t;const u=ns();return s.useEffect(()=>{a&&u({pathname:n.pathname,search:n.search,hash:n.hash},{replace:!0,state:null})},[a,u,n.pathname,n.search,n.hash]),e.jsx(Qu,{pageId:t??null},i.current)}function Qu({pageId:t}){var Ha,Ba,Ua,qa;const n=t??"draft",a=`builder:${n}`,i=Ul(a),o=Hc(t),u=ns(),h=Go(),f=Mr(),[g,w]=s.useState(!1),[x,p]=s.useState("draft"),[c,v]=s.useState("ok"),[T,k]=s.useState(null),E=s.useRef(T);E.current=T;const[C,_]=s.useState(Re),[S,U]=s.useState(Ht),G=zi(),te=rc(),F=ac(),P=oc(),ae=s.useSyncExternalStore(si,ii),oe=s.useMemo(()=>li(ae),[ae]),L=sc(),V={browseAvailable:P,workspaceAvailable:!!i.folder,mcpAvailable:L===null},{model:y,setModel:N,thinking:R,restoreThinking:K,preferredThinkingRef:Y,zenModels:fe,zenModelInfo:le,modelsSettled:Fe,searchModel:yt,readUrlModel:Ut,codeAssistModels:Sn,aeroModels:Or,anthropicModels:Dr,claudeCodeModels:Ir,antigravityModels:Fr,modelOffered:$r,modelLabel:Tn,modelReady:se,aiUnavailable:ce,googleUnavailable:Hr,fallbackNote:fs,googleReason:xt,zenInfoFor:ps}=G,[pe,Br]=s.useState(()=>[...Vi]),[et,En]=s.useState(""),tt=s.useRef(null),ms=r=>{if(go(r)==="zen")return tt.current??(tt.current=vi()),tt.current},Ee=s.useRef(null),[nt,$e]=s.useState(""),[gs,jn]=s.useState(!1),[O,qt]=s.useState(!1),[ws,kt]=s.useState(""),[vs,St]=s.useState(""),[Ur,An]=s.useState(null),[bs,qr]=s.useState(0),[Wt,H]=s.useState(null);s.useEffect(()=>{o.flushMessage&&H(o.flushMessage)},[o.flushMessage]);const[Wr,Cn]=s.useState(null),[ys,He]=s.useState(null),[zr,Nn]=s.useState(null),[_e,Rn]=s.useState(!1),[je,Tt]=s.useState(!1),[zt,Vr]=s.useState("desktop"),[Mn,_n]=s.useState("code"),[Gr,Et]=s.useState(null),Ln=t!=null&&Gr!=null,[Yr,rt]=s.useState(null);s.useEffect(()=>{_e||_n("code")},[_e]);const[xs,ks]=s.useState(""),[jt,Vt]=s.useState(null),[Ss,Pn]=s.useState("public"),[at,On]=s.useState(null),[ot,At]=s.useState(null),Gt=s.useRef(null),Yt=((Ha=h.getQueryData(["me"]))==null?void 0:Ha.roles.includes("aero_admin"))??!1,[Ts,Kt]=s.useState(!1),[Kr,Xr]=s.useState(!1),[me,st]=s.useState(null),[Es,Dn]=s.useState(!1),Xt=s.useRef(null);s.useEffect(()=>{Xt.current===null||C===Xt.current||(Xt.current=null,st(null))},[C]);const ie=s.useRef(0),Be=s.useRef(null),Ct=s.useRef(!0);s.useEffect(()=>(Ct.current=!0,()=>{Ct.current=!1}),[]);const[it,Nt]=s.useState(0),[Jr,Jt]=s.useState(!1),[Qr,Zr]=s.useState(0),[In,Qt]=s.useState("live"),Zt=s.useRef(0),Fn=s.useRef([]),{previewUrl:Ue,relayToken:$n,replyTag:Hn}=s.useMemo(()=>{const r=crypto.randomUUID(),l=crypto.randomUUID(),d=URL.createObjectURL(new Blob([Lo(C,{screenshot:!0,relay:!0,relayToken:r,replyTag:l})],{type:"text/html"}));return Fn.current.push(d),{previewUrl:d,relayToken:r,replyTag:l}},[C,Qr]);s.useEffect(()=>{for(const r of Fn.current)r!==Ue&&URL.revokeObjectURL(r);Fn.current=[Ue]},[Ue]);const[j,Bn]=s.useState(!1),[Q,en]=s.useState(null),ne=$u(t??"",!!t),Z=Po(t??"",j?(Q==null?void 0:Q.sha)??null:null);s.useEffect(()=>{!j||!ne.data||(Q&&!ne.data.some(r=>r.sha===Q.sha)?en(ne.data[0]??null):!Q&&ne.data.length>0&&en(ne.data[0]))},[j,Q,ne.data]);function qe(){Bn(!1),en(null),Un("preview"),qn("previous")}const[We,Un]=s.useState("preview"),[Le,qn]=s.useState("previous"),ea=j&&Q&&ne.data?ne.data.findIndex(r=>r.sha===Q.sha):-1,Rt=ea>=0?((Ba=ne.data)==null?void 0:Ba[ea+1])??null:null,tn=Po(t??"",j&&We==="diff"&&Le==="previous"?(Rt==null?void 0:Rt.sha)??null:null),[ta,na]=s.useState(!1),Wn=s.useRef(null);s.useEffect(()=>()=>{Wn.current&&clearTimeout(Wn.current)},[]);function js(){ta||(na(!0),ne.refetch().finally(()=>{Wn.current=setTimeout(()=>na(!1),2e3)}))}const zn=s.useRef([]),lt=s.useMemo(()=>{if(Z.data===void 0)return null;const r=URL.createObjectURL(new Blob([Lo(Z.data)],{type:"text/html"}));return zn.current.push(r),r},[Z.data]);s.useEffect(()=>{for(const r of zn.current)r!==lt&&URL.revokeObjectURL(r);zn.current=lt?[lt]:[]},[lt]);const Mt=s.useRef(null),[ze]=s.useState(()=>new Map),[ra]=s.useState(()=>Ou()),[aa]=s.useState(()=>Pu()),[oa,sa]=s.useState(!1),_t=s.useRef($n),Vn=s.useRef(Hn);s.useLayoutEffect(()=>{_t.current=$n,Vn.current=Hn,sa(!1)},[$n,Hn]);const nn=s.useRef([]),ia=s.useRef(0);s.useEffect(()=>{nn.current=[],ia.current=Date.now()},[Ue]);const As=s.useRef(0),Lt=s.useRef(new Map),Ve=s.useRef(!1),la=s.useRef(j);s.useEffect(()=>{la.current=j},[j]),s.useEffect(()=>{Ve.current=!1;const r=Lt.current;return r.forEach(l=>{window.clearTimeout(l.timer),l.reject(new Error("the live preview reloaded — read the page again before acting on it"))}),r.clear(),()=>{for(const l of ze.keys())l.abort();ze.clear()}},[Ue,_e,je,j,In,ze]);function Cs(){Ve.current=!1;const r=++Zt.current,l=d=>new Promise(m=>window.setTimeout(m,d));(async()=>{for(let d=0;d<5;d++){if(Qt("restarting"),await l(2e3),Zt.current!==r)return;Zr(m=>m+1),Qt("live");for(let m=0;m<3e3&&!Ve.current;m+=100)await l(100);if(Zt.current!==r||Ve.current||!Mt.current)return}Qt("stuck")})()}s.useEffect(()=>{function r(l){var W;if(Lu(l.data,_t.current,ze))return;const d=aa(l.data,_t.current);if(l.source!==((W=Mt.current)==null?void 0:W.contentWindow))return;const m=l.data;if(!m)return;if(m.type===ju&&typeof m.id=="number"){if(m.token!==_t.current)return;const $=new AbortController;ze.set($,String(m.doc??"")),Du(l.source,l.data,{origin:window.location.origin,allow:ra,replyTag:Vn.current,signal:$.signal}).finally(()=>ze.delete($));return}if(d){l.source.postMessage({type:Mu,tag:Vn.current,tables:d},"*");return}if(m.type===Nu){m.token===_t.current&&sa(!0);return}if(m.type==="aero-dom-ready"){Ve.current=!0;return}if(m.type==="aero-dom-op-result"&&typeof m.id=="number"){const $=Lt.current.get(m.id);if(!$)return;Lt.current.delete(m.id),window.clearTimeout($.timer);const D=typeof m.generation=="number"?m.generation:null;$.resolve(m.ok?{ok:!0,result:m.result,generation:D}:{ok:!1,error:m.error||"the action failed",generation:D});return}if(m.type!=="aero-console")return;const A=vu(m,ia.current);if(!A)return;const b=nn.current;b.push(A),b.length>300&&b.splice(0,b.length-300)}return window.addEventListener("message",r),()=>window.removeEventListener("message",r)},[ze,ra,aa]);async function ca(r,l,d){var $;la.current&&qe(),Rn(!1),Tt(!1);const m=Date.now()+1e4;for(;!Ve.current||!(($=Mt.current)!=null&&$.contentWindow);){if(Date.now()>m)return{ok:!1,error:"the live preview did not finish loading",generation:null};await new Promise(D=>setTimeout(D,50))}const A=Mt.current.contentWindow,b=++As.current,W=r==="bash"?Ol+5e3:r==="call_page_tool"?Dl(l.timeout)+5e3:r==="screenshot"?3e4:15e3;return new Promise(D=>{const M=window.setTimeout(()=>{if(Lt.current.delete(b),r==="bash"){Cs(),D({ok:!1,error:"the page stopped responding while running the command — most likely a loop that never yields. The preview is being restarted, which takes a few seconds, and anything the page held in memory is reset. Run something smaller, or fix the loop.",generation:null});return}D({ok:!1,error:"the live preview did not respond — read the page again and retry",generation:null})},W);Lt.current.set(b,{resolve:D,reject:z=>D({ok:!1,error:z.message,generation:null}),timer:M}),A.postMessage({type:"aero-dom-op",id:b,op:r,args:l,generation:d},"*")})}const X=s.useRef(C),ge=r=>{X.current=r,_(r)},we=tu({folderKey:a,folder:i.folder,access:i.access,html:C,htmlRef:X,setHtml:ge,isBlank:()=>X.current===Re,busy:O,onError:H}),Ae=s.useRef(Re),ve=s.useRef(null),rn=s.useRef(Ht),ct=s.useRef(null),ua=s.useRef(null),da=s.useRef(null),be=s.useRef(null),Ge=s.useRef(!1),ue=s.useRef(!1),Ye=s.useRef(0),Gn=s.useRef(!1),Yn=s.useRef(ql);s.useEffect(()=>{let r=!0;return ci().then(l=>wo(l).then(d=>{r&&(Yn.current=d)})).catch(()=>{}),ui().then(l=>wo(l).then(d=>{r&&(Yn.current=d)})).catch(()=>{}),()=>{r=!1}},[]);const ha=Wl(y,le),{attachLabel:Ns,requestLimit:ut,inlineSent:Pt}=ha,{attachments:dt,converting:Kn,stage:an,remove:Xn,restore:fa}=zl(r=>H(r),r=>nc(r,ha,Tn(y))),ee=Vl(),de=Lc(),q=di(),[ye,xe]=s.useState("chat"),[Rs,Ot]=s.useState(!1),[Ms,on]=s.useState(!1),pa=s.useRef(O);pa.current=O;const ma=s.useRef(ye);ma.current=ye;const ga=s.useRef(q);ga.current=q,s.useEffect(()=>{ga.current&&pa.current&&ma.current==="chat"&&on(!0)},[Ue]),s.useEffect(()=>{Ot(!1),on(!1)},[q]),s.useEffect(()=>{ye==="preview"&&!j&&!je&&on(!1)},[ye,j,je]);const wa=hi();Gl((q||wa)&&O);const Ke=!j&&(_e||je),Jn=_e?"code":je?"notes":"preview",Qn=r=>{Rn(r==="code"&&Jn!=="code"),Tt(r==="notes"&&Jn!=="notes")},B=du({sessionKey:n,capture:async()=>{var l;const r=await ca("screenshot",{person:!0},null);if(!r.ok)throw new Error(((l=r.error)==null?void 0:l.split(" — ")[0])??"the preview did not answer");return r.result},onError:H}),va=B.mode!=="pick"&&!Ke&&(!j||We==="preview"),Zn=B.mode==="open"&&(!q||ye==="preview"),ba=()=>{if(B.mode==="open")return B.close();j&&qe(),Rn(!1),Tt(!1),q&&xe("preview"),B.open()},ya=()=>{q&&xe("preview"),B.pick()},{close:xa}=B;s.useEffect(()=>{(Ke||j)&&xa()},[Ke,j,xa]);const er=de.hidden&&!j,Xe=Gi(y,le),_s=()=>{if(!et)return"Same as builder";const r=Tn(et);return!Fe||$r(et)?r:`${r} — unavailable`};s.useEffect(()=>{let r=!1;return Et(null),rt(null),At(null),Gt.current=null,st(null),Dn(!1),Be.current=null,ie.current=0,En(""),Ee.current=null,tt.current=null,ve.current=null,k(null),v("ok"),p("draft"),(async()=>{var m;let l;try{l=await Qa(n)}catch(A){r||(k(A instanceof Error?A.message:String(A)),w(!0));return}if(r)return;let d=Ht;if(l&&(ge(l.html),Ae.current=l.html,d=Yi(l.contents),U(d),rn.current=d,Nt(Ki(d)),Jt(!1),l.model&&N(l.model),K(l.thinking,l.model??y),Br(Xi(l.disabledTools,l.knownTools)),En(l.observerModel??""),Ee.current=l.zenSessionId??null),t)try{p("app");const A=await Ie.getPage(t);if(r)return;Vt(A.url),Pn(Za(A.visibility)),Et(A.html),ve.current=A.updated_at,At(A.submission??null),Gt.current=((m=A.submission)==null?void 0:m.status)==="pending"?A.submission.html??null:null;const{html:b,supersededLocal:W}=Jc(l,{html:yo(A)??Re,updated_at:A.updated_at});ge(b),Ae.current=b,l&&W!==null&&(rt(W),dn({...l,html:b,contents:d,basedOnUpdatedAt:A.updated_at,updatedAt:0}).catch(()=>{}))}catch{r||(v("failed"),ve.current=(l==null?void 0:l.basedOnUpdatedAt)??null)}r||w(!0)})(),()=>{r=!0}},[n]);const Je=s.useRef(Date.now());s.useEffect(()=>{if(!O)return;Je.current=Date.now(),qr(0);const r=setInterval(()=>qr(Math.round((Date.now()-Je.current)/1e3)),1e3);return()=>clearInterval(r)},[O]);const ka=()=>{if(go(y)==="zen")return Ee.current=wi(Ee.current),Ee.current},Ce=(r,l=J.current.disabledTools,d=J.current.observerModel)=>{if(T!==null||ue.current)return Promise.resolve();const m=X.current;return dn({key:n,pageId:t,html:m,contents:r,model:y||null,thinking:Y.current,disabledTools:l,knownTools:cr(),observerModel:d||void 0,zenSessionId:Ee.current??void 0,basedOnUpdatedAt:ve.current??void 0,updatedAt:0}).then(()=>{Ae.current=m,rn.current=r}).catch(()=>{})},Sa={sessionKey:n,pageId:t,contents:S,model:y,thinking:R,disabledTools:pe,observerModel:et,modelsSettled:Fe,modelOffered:$r,zenInfoFor:ps},J=s.useRef(Sa);J.current=Sa;const Ta=s.useRef(O);Ta.current=O,s.useEffect(()=>()=>{if(E.current!==null||ue.current||X.current===Ae.current&&J.current.contents===rn.current)return;const{sessionKey:r,pageId:l,contents:d,model:m,thinking:A,disabledTools:b,observerModel:W}=J.current;dn({key:r,pageId:l,html:X.current,contents:d,model:m||null,thinking:A,disabledTools:b,knownTools:cr(),observerModel:W||void 0,zenSessionId:Ee.current??void 0,basedOnUpdatedAt:ve.current??void 0,updatedAt:0}).catch(()=>{})},[]);const Ls=dt.length>0||ee.queued.some(r=>r.attachments.length>0)||Ji(S,Pt),sn=Kr||ee.queued.some(Yl),ht=s.useMemo(()=>{const r=sn?Kl(ee.queued):ee.queued;return ur(sn?[]:S,[...r.flatMap(l=>l.attachments),...dt],vo([...r.map(l=>l.text),nt]),Pt)},[sn,S,ee.queued,dt,nt,Pt]),Ea=ht>ut,ja=ht/ut>=qu,Aa=it/Xe>=Wu,Ca=Math.max(0,100-Math.round(it/Xe*100)),Na=wl(Xe),Ra=Jr?it:void 0,ln=io(Ra,Xe);async function Dt(r){var Ya,Ka,Xa;const l=r===void 0,d=((r==null?void 0:r.text)??nt).trim(),m=r?r.attachments??[]:dt;if(l&&wc(d))return $e(""),_a(),!0;if(!d&&m.length===0||!se||l&&Kn.length>0||Ge.current||ue.current)return!1;const A=O||be.current!==null,b=hl(d),W=b?ur(S,[],"",Pt):l&&A?ht:ur(S,m,d,Pt);if(W>ut)return H(`This message is too large to send (~${Ze(W)} — the limit for ${Tn(y)} is ~${Ze(ut)}). `+(b?"Delete some of the history first.":m.length>0?"Remove an attachment, or run /compact first.":"Run /compact first.")),!1;if(d.startsWith("/")){const Ne=d.split(/\s+/)[0];if(!fl(kr,Ne))return H(`Unknown command: ${Ne} — available: ${kr.map(Qs=>`/${Qs.name}`).join(", ")}`),!1}if(b&&d.includes(`
`))return H("/compact takes its instructions on one line. Send it on its own, then the rest."),!1;if(!b&&ln&&!(A&&sn))return H(ln),!1;if(A){if(ee.enqueue(d,b?[]:m),H(null),l&&($e(""),!b)){for(const Ne of m)Xn(Ne.id);i.folder&&i.access!=="granted"?i.allow().finally(pr):pr()}return(Ya=ct.current)==null||Ya.followOutput(),!0}if(b)return l&&$e(""),Fs(b.instructions);Ge.current=!0;let $,D;const M=!J.current.disabledTools.includes("notes"),z=Ye.current,he=()=>ue.current||Ye.current!==z;try{if($=await i.forTurn(),he())return!1;$&&await we.sync($),D=$?await pl($,(Ka=we.current())==null?void 0:Ka.path):null,M&&await o.whenLoaded()}finally{Ge.current=!1}if(he())return!1;const Se=we.takeOutsideEdit(),ar=J.current.contents,Wa=fo(ar,D),za=M?ml(ar,o.current()):null,Te=[mi()];r!=null&&r.fromReview&&Te.push(bi()),Wa&&Te.push(Wa),za&&Te.push(za),Se&&Te.push(hn(`The page was changed outside Aero since your last turn: \`${Se.path}\`, the file it is linked to, was edited, and the page now holds that version. What changed:
\`\`\`diff
${Se.changes}
\`\`\`
Read the page before you edit it.`)),Te.push(...gl(m)),d&&Te.push({text:d});const Va=/\b(slides?|decks?|presentations?|powerpoint|pptx?|pitch(?:es)?)\b/i.test(d),Js=/\bdeck-container\b|class="slide slide--/.test(X.current);X.current===Re?Te.push(hn(`The HTML document is still the untouched blank starter template — it contains no user content. Do not call \`read\` on it. If this message is a change request, ${Va?"load the `aero-slides` skill":"load the `aero-app-style` and `modern-web-guidance` skills and read the guides the page needs"}, then write the first draft directly with \`write\`.`)):Js?Te.push(hn("The current document is an aero slide deck. Load the `aero-slides` skill (if not already loaded in this conversation) and follow its layout catalogue and navigation engine when editing.")):Va&&Te.push(hn("This request is about a slide deck / presentation. Load the `aero-slides` skill before making changes, and follow its layout catalogue and navigation engine."));const Ga=[...gi(ar),{role:"user",parts:Te}];if((Xa=ct.current)==null||Xa.followOutput(),U(Ga),l){$e(Ne=>Ne.trim()===d?"":Ne);for(const Ne of m)Xn(Ne.id)}return pr(),r!=null&&r.fromReview||(ie.current=0),await Ma(Ga,$),!0}async function Ma(r,l){const d=new AbortController;be.current=d,qt(!0),kt(""),St(""),H(null),Cn(null),He(null);const m=J.current.sessionKey;st(null);const A=X.current,b=Date.now(),W=ka();let $=r;try{const D=await Al({model:y,contents:r,html:()=>X.current,skills:Yn.current,pageId:t,consoleLogs:()=>nn.current,domOp:ca,browse:te,confirmTool:F,workspace:l?{root:l,owner:`builder:${m}`,log:jc}:void 0,notes:o.session,generationConfig:po(R,y),thinking:R,zenModelInfo:le,zenSession:W,searchModel:yt,readUrlModel:Ut,disabledTools:pe,takeQueued:()=>{const M=ee.takeForTurn();return M&&(ie.current=0),M},signal:d.signal,callbacks:{onText:M=>{Je.current=Date.now(),He(null),kt(z=>z+M)},onThought:M=>{Je.current=Date.now(),He(null),St(z=>z+M)},onUsage:M=>{const z=M.totalTokenCount??M.promptTokenCount;typeof z=="number"&&(Nt(z),Jt(!0))},onTool:(M,z)=>{Je.current=Date.now(),He(null),An({name:M,detail:z})},onHtml:M=>{M!==X.current&&(Ve.current=!1),ge(M)},onContents:M=>{$=M,Je.current=Date.now(),An(null),U(M),kt(""),St("")},onStreamReset:()=>{kt(""),St(""),He(null)},onRetry:(M,z,he)=>{Je.current=Date.now(),He({attempt:M,max:z,deadline:Date.now()+he*1e3})}}});dr(D)||Pe(),U(D),await Ce(D),Date.now()-b>1e4&&!ee.waiting()&&bo({ok:!0});try{await Is(D,A,m,d.signal)}catch{}d.signal.aborted&&(Pe(),Os())}catch(D){if(D instanceof DOMException&&D.name==="AbortError")Pe(),await Ce($);else{const M=D instanceof wt?Cl(D.body):null,z=Nl(D,Xe);z!==void 0&&(Nt(z),Jt(!0));const he=z===void 0?null:io(z,Xe),Se=D instanceof wt?D.message==="reauth_required"?"Your Code Assist login has expired or is invalid. Reconnect it in Settings.":M?M.message:`AI request failed: ${D.message}${he?` ${he}`:""}`:"AI request failed.";M&&Nn(M),H(Se),Cn(D instanceof wt&&D.message==="reauth_required"?null:Se),bo({ok:!1,error:Se}),Pe(),await Ce($)}}finally{be.current===d&&(be.current=null),qt(!1),kt(""),St(""),An(null),He(null)}}function Ps(){var r;(r=be.current)==null||r.abort()}function Os(){Be.current&&(ie.current=Math.max(0,ie.current-1)),Be.current=null}function Pe(r=[]){const l=[...r,...ee.takeAll()];l.length!==0&&($e(d=>Zl(l,d)),fa(l.flatMap(d=>d.attachments)))}function Ds(r){const l=ee.take(r);l&&($e(d=>vo([l.text,d])),fa(l.attachments))}s.useEffect(()=>{if(O||be.current||Ge.current)return;const r=ee.takeAfterTurn(),l=Be.current;if(Be.current=null,!r){if(!l||l.sessionKey!==J.current.sessionKey||!Ct.current)return;const d=()=>{ie.current=Math.max(0,ie.current-1)};Dt({text:lo(l.findings),fromReview:!0}).then(m=>{m||d()}).catch(d);return}l&&(ie.current=Math.max(0,ie.current-1)),Dt(r).then(d=>{d||Pe([r])}).catch(()=>Pe([r]))},[O]),s.useEffect(()=>()=>{ee.takeAll()},[]);async function cn(){var d;if(O||be.current||!se||S.length===0||ue.current)return;if(ln){H(ln);return}if(Ge.current)return;Ge.current=!0;let r;const l=Ye.current;try{if((d=ct.current)==null||d.followOutput(),r=await i.forTurn(),r&&await we.sync(r),J.current.disabledTools.includes("notes")||await o.whenLoaded(),ue.current||Ye.current!==l||J.current.contents!==S)return;let m=null;const A=we.pendingOutsideEdit();if(A?m=`${A} was edited outside Aero since the last turn`:!r&&fo(S,null)&&(m="Aero no longer has the workspace folder"),m){H(`${m}. Send a message instead of retrying, so Aero is told.`);return}}finally{Ge.current=!1}await Ma(S,r)}async function Is(r,l,d,m){if(!Ct.current||J.current.sessionKey!==d||J.current.disabledTools.includes(fr)||m.aborted||ee.waiting()||X.current===l||!dr(r))return;const{observerModel:A,model:b,modelsSettled:W,modelOffered:$,zenInfoFor:D}=J.current,M=A&&(!W||$(A))?A:b,z=X.current;Dn(!0);try{const he=await Ml({model:M,request:_l(r),html:z,consoleEntries:nn.current,zenModelInfo:D(M),zenSession:ms(M),signal:m});if(he&&J.current.sessionKey===d&&X.current===z){Xt.current=z,st(he);const Se=Ll(he,{fixOn:!J.current.disabledTools.includes(Pl),rounds:ie.current});Se&&!m.aborted&&!ee.waiting()&&Ct.current&&(ie.current+=1,Be.current={sessionKey:d,findings:Se})}}finally{Dn(!1)}}async function Fs(r){if(O||!se)return!1;if(S.length===0)return H("Nothing to compact — the conversation is empty."),!1;const l=new AbortController;be.current=l,qt(!0),Xr(!0),H(null);try{const d=await El({model:y,profile:mo,contents:S,instructions:r||void 0,limit:Xe,tokens:Ra,generationConfig:po("off",y),zenSession:ka(),signal:l.signal});return await ft(jl(d,mo)),l.signal.aborted&&Pe(),!0}catch(d){return d instanceof DOMException&&d.name==="AbortError"||H(d instanceof wt?`Compaction failed: ${d.message}`:"Compaction failed."),Pe(),!1}finally{be.current===l&&(be.current=null),qt(!1),Xr(!1)}}function _a(){if(pt.length===0){H("Nothing to export — the conversation is empty.");return}H(null);const r=new DOMParser().parseFromString(X.current,"text/html").title.trim()||"Builder conversation",l=new Date;vc(yc(pt,S,{title:r,exportedAt:l}),bc(r,l))}async function ft(r){U(r),Nt(Rl(it,Jr,S,r)),await Ce(r)}async function $s(r){if(O)return;const l=S;if(!(!await f({title:"Delete from history?",body:r.kind==="tool"||r.kind==="grouped-search"?`Removes ${r.refs.length===1?"this tool call and its result":`these ${r.refs.length} tool calls and their results`} from the context sent to the model. The page itself is not affected.`:r.kind==="thought"?"Clears this reasoning from the context sent to the model. The page itself is not affected.":"Removes this record from the context sent to the model. The page itself is not affected.",confirmLabel:"Delete",variant:"danger"})||Ta.current||J.current.contents!==l))switch(r.kind){case"user":case"compact":await ft(xl(S,r.contentIndex));break;case"thought":await ft(yl(S,r.refs));break;case"tool":case"grouped-search":await ft(bl(S,r.refs));break;case"assistant":await ft(vl(S,r.refs));break}}async function Hs(r,l){O||r.kind!=="user"&&r.kind!=="assistant"||J.current.contents===S&&await ft(kl(S,r.refs,l))}const ke=Di({mutationFn:async r=>{const l=X.current;if(t){const m=await Ie.patchPage(t,{html:l});return{id:t,isNew:!1,url:null,html:l,visibility:Ss,updatedAt:m.updated_at,submitted:m.submission??null}}const d=await Ie.createPage(l,{alias:(r==null?void 0:r.alias)||null,visibility:(r==null?void 0:r.visibility)??"public",grants:(r==null?void 0:r.grants)??[]});return{id:d.id,isNew:!0,url:d.url,html:l,visibility:(r==null?void 0:r.visibility)??"public",updatedAt:d.updated_at,submitted:d.submission??null}},onSuccess:async({id:r,isNew:l,url:d,html:m,visibility:A,updatedAt:b,submitted:W})=>{if(H(null),Kt(!1),Pn(A),Ae.current=m,W?(At(W),Gt.current=m):Et(m),ve.current=b??ve.current,rt(null),h.invalidateQueries({queryKey:["pages"]}),h.invalidateQueries({queryKey:["page",r]}),h.invalidateQueries({queryKey:["page-history",r]}),l)await dn({key:r,pageId:r,html:X.current,contents:S,model:y||null,thinking:R,disabledTools:pe,knownTools:cr(),observerModel:et||void 0,zenSessionId:Ee.current??void 0,basedOnUpdatedAt:ve.current??void 0,updatedAt:0}).then(()=>!0,()=>!1)?await sr("draft").catch(()=>{}):H(`${W?"Sent for review":"Published"}, but this browser could not save the chat under the new app. It is kept as the unfinished draft.`),await Sc("builder:draft",`builder:${r}`).catch(()=>{}),await Tc("builder:draft",`builder:${r}`).catch(()=>{}),await B.moveTo(r).catch(()=>{}),o.holdDraftFor(r),Vt(d),On({url:d??`/p/${r}`,id:r,isNew:!0,visibility:A,waiting:!!W});else{const $=jt??`/p/${r}`;Vt($),W||On({url:$,id:r,isNew:!1,visibility:A})}},onError:r=>H(Oo(r)),onSettled:()=>{Gn.current=!1}}),La=(ot==null?void 0:ot.status)==="pending"?ot.id:null;s.useEffect(()=>{if(!t||!La)return;let r=!1;const l=setInterval(()=>{Ie.getPage(t).then(d=>{if(r)return;const m=d.submission??null;At(m),(m==null?void 0:m.status)!=="pending"&&(Et(d.html),d.html!==null&&d.html===Gt.current&&(ve.current=d.updated_at),h.invalidateQueries({queryKey:["pages"]}),h.invalidateQueries({queryKey:["page-history",t]}))},()=>{})},15e3);return()=>{r=!0,clearInterval(l)}},[t,La]);const It=pc(ot),tr=mc(ot);function nr(r){ue.current||(Gn.current=!0,ke.mutate(r))}async function Bs(){if(await f({title:"Reset builder",body:t?"Clears the conversation and its canvas, and restores the HTML from the published page. The app's notes stay.":"Clears the conversation, its canvas, the draft HTML and its notes. This cannot be undone.",confirmLabel:"Reset",variant:"danger"})){if(Gn.current){H("A publish is on its way: reset once it is done.");return}ue.current=!0,Ye.current+=1;try{await Us()}finally{ue.current=!1}}}async function Us(){if(t&&v("reloading"),await sr(n).catch(()=>{}),await xo(a).catch(()=>{}),await B.clear().catch(()=>{}),U(Ht),rn.current=Ht,Nt(0),Jt(!1),H(null),Cn(null),on(!1),st(null),Be.current=null,ie.current=0,Ee.current=null,tt.current=null,t)try{const r=await Ie.getPage(t),l=yo(r)??Re;ge(l),Ae.current=l,ve.current=r.updated_at,At(r.submission??null),rt(null),Vt(r.url),Pn(Za(r.visibility)),Et(r.html),v("ok")}catch{v("failed")}else ge(Re),Ae.current=Re,o.clearDraft()}async function qs(){if(X.current!==Ae.current){if(!await f({title:"Unpublished changes",body:"You have unpublished changes to this page. Publish them first, or discard them and start a new page.",confirmLabel:"Discard & start new",variant:"danger"}))return;Ae.current=X.current}const r=await Qa("draft").catch(()=>{});r&&(r.contents.length>0||r.html!==Re)&&await f({title:"Unfinished draft",body:"You have an unfinished draft. Start fresh and discard it, or resume where you left off?",confirmLabel:"Start fresh",cancelLabel:"Resume draft",variant:"danger"})&&(await sr("draft").catch(()=>{}),await Ec("builder:draft").catch(()=>{}),await xo("builder:draft").catch(()=>{}),await ts("draft").catch(()=>{}),o.clearDraft()),u("/")}async function Ws(r){var A;const l=(A=r.target.files)==null?void 0:A[0];if(r.target.value="",!l||ue.current)return;const d=Ye.current,m=await l.text();ue.current||Ye.current!==d||(ge(m),H(null),Ce(J.current.contents),q&&(Tt(!1),xe("preview")))}function zs(r){const l=Array.from(r.target.files??[]);r.target.value="",an(l)}const pt=s.useMemo(()=>Qi(S),[S]),Ft=S[S.length-1],Vs=(Ft==null?void 0:Ft.role)==="user"&&Ft.parts.some(Zi),Pa=!O&&!!Ft&&!dr(S)&&!Vs,Gs=((Ua=pt[pt.length-1])==null?void 0:Ua.kind)==="user";function Oa(){Zt.current++,Qt("live"),Zr(r=>r+1)}const Da=r=>q?e.jsxs("div",{className:"flex min-h-0 flex-1 flex-col",children:[e.jsx("div",{className:"flex shrink-0 items-center border-b border-border bg-bg/80 px-1.5 pb-1 pt-[calc(env(safe-area-inset-top)+0.25rem)] backdrop-blur",children:e.jsx(eo,{})}),e.jsx("div",{className:"min-h-0 flex-1 overflow-y-auto p-4 pb-[calc(env(safe-area-inset-bottom)+1rem)]",children:r})]}):r;if(!g)return Da(e.jsx(yi,{step:x}));if(T!==null)return Da(e.jsx(Il,{what:"This page's chat and draft",reason:T}));const Ia=c==="failed"?"The page did not load, so the editor may not hold its latest version. Reload to publish.":c==="reloading"?"Reloading the page…":void 0,Ys=r=>r==="chat"?j?"Versions":"Chat":j?"Preview":B.mode==="open"?"Canvas":_e?"Code":je?"Notes":"Preview",un=Yt?t?"Publish update":"Publish":"Send for review",Fa=Yt?t?"Update":"Publish":"For review",Ks=q?e.jsxs("div",{className:"flex shrink-0 items-center gap-1 border-b border-border bg-bg/80 px-1.5 pb-1 pt-[calc(env(safe-area-inset-top)+0.25rem)] backdrop-blur",children:[e.jsx(eo,{}),e.jsx("div",{role:"group","aria-label":"Show",className:"flex items-center rounded-md border border-border bg-surface p-0.5 text-[13px]",children:["chat","preview"].map(r=>e.jsxs("button",{type:"button","aria-pressed":ye===r,onClick:()=>xe(r),className:I("relative rounded-sm px-3 py-1",ye===r?"bg-ink font-medium text-white":"text-fg-2"),children:[Ys(r),r==="preview"&&Ms&&!j&&!je?e.jsx("span",{"aria-label":"changed",className:"absolute right-0.5 top-0.5 h-1.5 w-1.5 rounded-full bg-action"}):null]},r))}),e.jsxs("div",{className:"ml-auto flex items-center gap-1",children:[j?e.jsx(re,{size:"sm",variant:"secondary",onClick:qe,children:"Done"}):e.jsxs(re,{size:"sm",onClick:()=>t?nr(void 0):Kt(!0),disabled:O||ke.isPending||c!=="ok",title:Ia??un,children:[ke.isPending?e.jsx(Sr,{className:"h-3.5 w-3.5 animate-spin"}):e.jsx(Tr,{className:"h-3.5 w-3.5"}),Yt?Fa:un]}),e.jsx("button",{type:"button",onClick:()=>Ot(!0),"aria-label":"More",title:"More",className:"inline-flex h-9 w-9 items-center justify-center rounded-md text-fg-2 hover:bg-surface-muted hover:text-fg",children:e.jsx(Uo,{className:"h-5 w-5"})})]})]}):null,mt=(r,l,d,m={})=>e.jsxs("button",{type:"button",disabled:m.disabled,"aria-pressed":m.pressed,onClick:()=>{Ot(!1),d()},className:I("flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-left text-[15px] disabled:opacity-40",m.pressed?"bg-surface-muted font-semibold text-fg":"text-fg-2 hover:bg-surface-muted"),children:[l,r]}),rr=(r,l,d,m)=>{const A=Jn===r&&B.mode!=="open";return e.jsxs(wr,{pressed:A,disabled:j,title:`${l}: ${m}`,onClick:()=>{B.close(),Qn(r)},children:[d,e.jsx("span",{className:A?void 0:Eo,children:l})]})},$a=[{about:"This page",rows:[{label:"Upload an .html file",title:"Loads the file into the Builder, in place of the page",Icon:Si,run:()=>{var r;return(r=ua.current)==null?void 0:r.click()},atOnce:!0,disabled:O||j}]},{about:"This chat",rows:[{label:"Export chat",title:"Saves the conversation as a Markdown file (attachments become placeholders)",Icon:Ho,run:_a,disabled:pt.length===0},{label:"Reset",title:"Clears the chat and what was changed since the last publish. Asks first.",Icon:Ti,run:()=>void Bs(),disabled:O||j||ke.isPending}]},...t?[{rows:[{label:"New page",title:"Starts a new page in the Builder",Icon:Ei,run:()=>void qs(),disabled:O||j}]}]:[]],Xs=q&&Rs?e.jsx(fi,{side:"bottom",label:"Builder actions",onClose:()=>Ot(!1),children:e.jsxs("div",{className:"min-h-0 overflow-y-auto p-3",children:[e.jsx("div",{className:"mb-2 space-y-3 px-1",children:e.jsx(co,{stacked:!0,choice:G,disabled:O})}),mt("Code",e.jsx(Ar,{className:"h-4 w-4 text-fg-3"}),()=>{Qn("code"),xe("preview")},{disabled:j,pressed:_e}),mt("Notes",e.jsx(Cr,{className:"h-4 w-4 text-fg-3"}),()=>{Qn("notes"),xe("preview")},{disabled:j,pressed:je}),mt("Canvas",e.jsx(no,{className:"h-4 w-4 text-fg-3"}),ba,{disabled:c==="reloading",pressed:B.mode==="open"}),mt("Reload the preview",e.jsx(fn,{className:"h-4 w-4 text-fg-3"}),()=>{Oa(),xe("preview")},{disabled:Ke||j}),$a.flatMap(r=>r.rows).map(({label:r,Icon:l,run:d,disabled:m})=>e.jsx(s.Fragment,{children:mt(r,e.jsx(l,{className:"h-4 w-4 text-fg-3"}),d,{disabled:m})},r)),t?mt("History",e.jsx(Er,{className:"h-4 w-4 text-fg-3"}),()=>{j?qe():(Bn(!0),xe("chat"))},{pressed:j}):null,jt?e.jsxs("a",{href:jt,target:"_blank",rel:"noreferrer",onClick:()=>Ot(!1),className:"flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-[15px] text-fg-2 hover:bg-surface-muted",children:[e.jsx(to,{className:"h-4 w-4 text-fg-3"})," View live"]}):null,oa&&!Ke&&!j?e.jsx("p",{className:"px-3 pt-2 text-[12px] leading-snug text-fg-3",children:Do}):null]})}):null;return e.jsxs("div",{className:I("flex flex-1 flex-col",q||wa?"min-h-0":"min-h-[480px]",!q&&"gap-3"),children:[Ks,Xs,e.jsxs(Gc,{steps:3,className:I("gap-2",q&&"hidden"),children:[e.jsxs("div",{className:"flex shrink-0 items-center gap-2",children:[e.jsx("button",{type:"button",onClick:de.toggleHidden,disabled:j,"aria-label":de.hidden?"Show the chat":"Hide the chat","aria-expanded":!er,"aria-controls":ir,title:de.hidden?"Show the chat again":"Hide the chat to give the preview the whole width",className:"inline-flex h-8 w-8 items-center justify-center rounded-md border border-border bg-surface text-fg-2 hover:text-fg disabled:opacity-50",children:de.hidden?e.jsx(ji,{className:"h-3.5 w-3.5"}):e.jsx(Ai,{className:"h-3.5 w-3.5"})}),e.jsx(co,{choice:G,disabled:O,foldable:!0}),e.jsx(jo,{}),e.jsxs(To,{label:"What to show",children:[rr("preview","Preview",e.jsx(jr,{className:"h-3.5 w-3.5"}),"the page as it is now"),rr("code","Code",e.jsx(Ar,{className:"h-3.5 w-3.5"}),"the page's HTML"),rr("notes","Notes",e.jsx(Cr,{className:"h-3.5 w-3.5"}),"Aero's notes about this app, its AGENTS.md and memory files")]}),e.jsxs("button",{type:"button",onClick:ba,disabled:c==="reloading","aria-pressed":B.mode==="open",title:"Canvas: draw on pictures of the preview, or sketch something new, and send it to Aero",className:I("relative inline-flex h-8 items-center gap-1.5 rounded-md border border-border px-2.5 text-[12px] font-medium disabled:opacity-50",B.mode==="open"?"bg-ink text-white":"bg-surface text-fg-2 hover:text-fg"),children:[e.jsx(no,{className:"h-3.5 w-3.5"})," ",e.jsx("span",{className:Eo,children:"Canvas"})]})]}),e.jsxs("div",{className:"ml-auto flex shrink-0 items-center gap-1.5",children:[oa&&!Ke&&!j?e.jsx(Kc,{note:Do}):null,e.jsxs(To,{label:"Preview width",children:[e.jsx(wr,{pressed:zt==="desktop",disabled:!va,"aria-label":"Full width",title:"Preview at full width",className:"px-2",onClick:()=>Vr("desktop"),children:e.jsx(Ci,{className:"h-3.5 w-3.5"})}),e.jsx(wr,{pressed:zt==="mobile",disabled:!va,"aria-label":"Phone width",title:"Preview at phone width",className:"px-2",onClick:()=>Vr("mobile"),children:e.jsx(Ni,{className:"h-3.5 w-3.5"})})]}),e.jsx("button",{type:"button",onClick:Oa,disabled:Ke||j,"aria-label":"Reload the preview",title:"Reload the preview (recovers a broken or navigated-away preview)",className:bn,children:e.jsx(fn,{className:"h-3.5 w-3.5"})}),e.jsx(jo,{}),t?e.jsx("button",{type:"button",onClick:()=>j?qe():Bn(!0),"aria-pressed":j,"aria-label":"History",title:"History: the versions of this page published before",className:I(bn,j&&"bg-ink text-white hover:bg-ink hover:text-white"),children:e.jsx(Er,{className:"h-3.5 w-3.5"})}):null,e.jsx(Xc,{groups:$a}),jt?e.jsx("a",{href:jt,target:"_blank",rel:"noreferrer","aria-label":"View live",title:"View the live page in a new tab",className:bn,children:e.jsx(to,{className:"h-3.5 w-3.5"})}):null,e.jsxs(re,{size:"sm",onClick:()=>t?nr(void 0):Kt(!0),disabled:O||ke.isPending||j||c!=="ok",title:Ia??un,children:[ke.isPending?e.jsx(Sr,{className:"h-3.5 w-3.5 animate-spin"}):e.jsx(Tr,{className:"h-3.5 w-3.5"}),e.jsx("span",{className:"group-data-[fold~='3']/row:hidden",children:un}),e.jsx("span",{className:"hidden group-data-[fold~='3']/row:inline",children:Fa})]})]})]}),e.jsx("input",{ref:ua,type:"file",accept:".html,.htm,text/html",hidden:!0,onChange:Ws}),c==="failed"&&!j?e.jsxs("div",{className:"flex items-center gap-2 rounded-md border border-border bg-surface-muted px-3 py-2 text-[12px] text-fg-2 max-md:m-2",children:[e.jsx("span",{className:"min-w-0 flex-1",children:"The published page did not load, so the editor may not hold its latest version, and Publish waits until it does."}),e.jsxs("button",{type:"button",onClick:()=>window.location.reload(),disabled:O,className:"inline-flex shrink-0 items-center gap-1 rounded border border-border bg-surface px-2 py-0.5 text-[11px] font-medium text-fg-2 hover:bg-surface-muted disabled:opacity-50",children:[e.jsx(fn,{className:"h-3 w-3"})," Reload"]})]}):null,It&&!j?e.jsxs("div",{className:I("space-y-1.5 rounded-md border px-3 py-2 text-[12px] max-md:m-2",It.tone==="no"?"border-no/30 bg-no-soft text-no-strong":"border-border bg-surface-muted text-fg-2"),children:[e.jsx("div",{children:It.text}),It.note?e.jsx("div",{className:"whitespace-pre-wrap text-fg",children:It.note}):null,tr.length>0?e.jsxs("details",{children:[e.jsx("summary",{className:"cursor-pointer font-medium",children:"What the check found"}),e.jsx("ul",{className:"mt-1.5 space-y-1.5",children:tr.map((r,l)=>e.jsxs("li",{children:[e.jsxs("span",{className:"font-semibold text-fg",children:["[",r.severity,"] Rule ",r.rule,": ",r.title,r.line?` (line ${r.line})`:""]}),e.jsx("pre",{className:"whitespace-pre-wrap break-words font-mono text-[11px]",children:r.evidence})]},`${r.rule}-${l}`))}),e.jsx("button",{type:"button",disabled:O,onClick:()=>void Dt({text:gc(tr,r=>Fl($l(r))),fromReview:!0}),className:"mt-2 inline-flex items-center rounded border border-border bg-surface px-2 py-0.5 text-[11px] font-medium text-fg-2 hover:bg-surface-muted disabled:opacity-50",children:"Fix these"})]}):null]}):null,Wt&&!j?e.jsxs("div",{className:"flex items-center gap-2 rounded-md border border-no/30 bg-no-soft px-3 py-2 text-[12px] text-no-strong max-md:m-2",children:[e.jsx("span",{className:"min-w-0 flex-1 break-words",children:Wt}),Wr!==null&&Wr===Wt&&!O?e.jsxs("button",{type:"button",onClick:()=>void cn(),className:"inline-flex shrink-0 items-center gap-1 rounded border border-no/30 bg-surface px-2 py-0.5 text-[11px] font-medium text-no-strong hover:bg-no-soft",children:[e.jsx(fn,{className:"h-3 w-3"})," Retry"]}):null]}):null,Yr!==null&&!j?e.jsxs("div",{className:"flex items-center gap-2 rounded-md border border-border bg-surface-muted px-3 py-2 text-[12px] text-fg-2 max-md:m-2",children:[e.jsx("span",{className:"min-w-0 flex-1 break-words",children:"This page was updated outside this browser — loaded the latest published version."}),e.jsxs("button",{type:"button",onClick:()=>{ge(Yr),rt(null),Ce(S)},className:"inline-flex shrink-0 items-center gap-1 rounded border border-border bg-surface px-2 py-0.5 text-[11px] font-medium text-fg hover:bg-surface-muted",children:[e.jsx(Ri,{className:"h-3 w-3"})," Keep my local copy"]}),e.jsx("button",{type:"button",onClick:()=>rt(null),"aria-label":"Dismiss",className:"shrink-0 rounded p-0.5 text-fg-3 hover:text-fg",children:e.jsx(ro,{className:"h-3 w-3"})})]}):null,(ce||Hr)&&!j?e.jsxs("div",{className:"space-y-2 max-md:m-2",children:[e.jsxs("div",{className:"rounded-md border border-border bg-surface-muted px-3 py-2 text-[12px] text-fg-2",children:[ce?"AI is unavailable — ":"Code Assist models are unavailable — ",xt==="no_project"?e.jsxs(e.Fragment,{children:["no Code Assist project selected for your account."," ",e.jsx(_c,{to:"/settings",className:"underline hover:text-fg",children:"Choose one in Settings"}),"."]}):xt==="reauth_required"?"your Code Assist login has expired or is invalid. Reconnect it in Settings.":`could not load models${xt?` (${xt})`:""}. Try again later.`,Hr?` ${fs}`:null]}),xt==="no_project"?e.jsx(Ac,{}):null]}):null,Pa&&!Wt&&!Gs&&!j?e.jsxs("div",{className:"flex items-center gap-2 rounded-md border border-border bg-surface-muted px-3 py-2 text-[12px] text-fg-2 max-md:m-2",children:[e.jsx("span",{className:"min-w-0 flex-1",children:"Aero stopped before finishing — resume to keep going."}),e.jsxs("button",{type:"button",onClick:()=>void cn(),disabled:ce||!se,className:"inline-flex shrink-0 items-center gap-1 rounded border border-border bg-surface px-2 py-0.5 text-[11px] font-medium text-fg-2 hover:bg-surface-muted disabled:opacity-50",children:[e.jsx(ao,{className:"h-3 w-3"})," Resume"]})]}):null,e.jsxs("div",{ref:de.ref,style:de.style,className:"relative flex min-h-0 flex-1",children:[e.jsx("div",{id:ir,style:q?void 0:{width:pi},className:I("flex shrink-0 flex-col rounded-lg border border-border bg-surface",er&&!q&&"invisible absolute inset-y-0 left-0",q&&I("w-full rounded-none border-0 pb-[env(safe-area-inset-bottom)]",ye!=="chat"&&"invisible absolute inset-0"),gs&&"ring-2 ring-ink"),onDragOver:r=>{j||(r.preventDefault(),jn(!0))},onDragLeave:()=>jn(!1),onDrop:r=>{j||(r.preventDefault(),jn(!1),an(Array.from(r.dataTransfer.files)))},children:j?e.jsx(Hu,{entries:ne.data,isLoading:ne.isLoading,isError:ne.isError,isFetching:ne.isFetching||ta,selectedSha:(Q==null?void 0:Q.sha)??null,onSelect:r=>{en(r),q&&xe("preview")},onRefresh:js}):e.jsx(el,{ref:ct,chat:pt,busy:O,streamText:ws,streamThought:vs,busyLabel:Kr?"compacting conversation…":Es?"reviewing the page…":Gu(Ur,bs,ys),busyTool:!!Ur,emptyState:e.jsxs(e.Fragment,{children:["Describe the page you want to build.",e.jsx("br",{}),"Aero edits the HTML and you preview it live.",e.jsx("br",{}),"Or upload an existing .html file to start from."]}),renderToolItem:r=>Yu(r,dl(S,r.refs[0]),ul(S,r.refs[0]),()=>Hl(S,r.refs[0])),afterMessages:me?e.jsxs("div",{className:"rounded-md border border-border bg-surface-muted px-3 py-2 text-[12px] text-fg-2",children:[e.jsxs("div",{className:"flex items-center gap-1.5",children:[me.kind==="issues"?e.jsx(_i,{className:"h-3.5 w-3.5 shrink-0 text-warning"}):me.kind==="pass"?e.jsx(Wo,{className:"h-3.5 w-3.5 shrink-0 text-success"}):e.jsx(jr,{className:"h-3.5 w-3.5 shrink-0 text-fg-3"}),e.jsx("span",{className:"min-w-0 flex-1",children:me.kind==="issues"?e.jsxs("span",{className:"font-medium text-fg-2",children:["Review found"," ",me.findings.length===1?"1 thing":`${me.findings.length} things`," ","to check"]}):me.kind==="pass"?e.jsxs("span",{className:"text-fg-3",children:[e.jsx("span",{className:"font-medium text-fg-2",children:"Review passed"})," — nothing to flag on this change."]}):e.jsxs("span",{className:"text-fg-3",children:[e.jsx("span",{className:"font-medium text-fg-2",children:"Review didn’t run."})," The build finished normally — only the review failed."]})}),e.jsx("button",{type:"button",onClick:()=>st(null),"aria-label":"Dismiss review",title:"Dismiss review",className:"shrink-0 rounded p-0.5 text-fg-3 hover:bg-surface hover:text-fg-2",children:e.jsx(ro,{className:"h-3 w-3"})})]}),me.kind==="issues"?e.jsxs(e.Fragment,{children:[e.jsx("ul",{className:"mt-1.5 space-y-1 pl-5",children:me.findings.map((r,l)=>e.jsx("li",{className:"list-disc text-fg-2",children:r},l))}),e.jsx("div",{className:"mt-2 pl-5",children:e.jsxs("button",{type:"button",onClick:()=>void Dt({text:lo(me.findings),fromReview:!0}),disabled:O||ce||!se,className:"inline-flex shrink-0 items-center gap-1 rounded border border-border bg-surface px-2 py-0.5 text-[11px] font-medium text-fg-2 hover:bg-surface-muted disabled:opacity-50",children:[e.jsx(ao,{className:"h-3 w-3"})," Fix these"]})})]}):null]}):null,canResume:Pa,resumeDisabled:ce||!se,onResume:()=>void cn(),onSaveItemEdit:(r,l)=>void Hs(r,l),onDeleteItem:r=>void $s(r),input:nt,onInputChange:$e,onSend:()=>void Dt(),onStop:Ps,composerDisabled:ce||!se,sendDisabled:ce||!se||Kn.length>0||!nt.trim()&&dt.length===0||Ea&&!nt.trim().startsWith("/"),placeholder:ce?"AI unavailable":!se&&Fe?"Pick a model to continue — the last one is no longer available":O?"Your message goes in at Aero's next step…":"Ask Aero to build or change something…",slashCommands:kr,queued:ee.queued,onEditQueued:Ds,onRemoveQueued:r=>void ee.take(r),composerMeta:e.jsxs("div",{className:"flex min-w-0 items-center gap-2 text-[11px] text-fg-3",children:[Ls||Ea?e.jsx("span",{className:I("tabular truncate",ja&&"font-medium text-no-strong"),title:`Estimated request size: ${Ze(ht)} of ${Ze(ut)} — requests over that are rejected`,children:ja?`${Ze(ht)} / ${Ze(ut)}`:Ze(ht)}):null,e.jsx("span",{className:I("tabular truncate",Aa&&"font-medium text-no-strong"),title:`Approximate context window usage: ${ho(it)} of ${Na} tokens (${Ca}% left) — run /compact to free it up`,children:Aa?`${ho(it)} / ${Na}`:`${Ca}% left`})]}),attachmentsBar:e.jsx(Ql,{attachments:dt,converting:Kn,onRemove:Xn}),composerLeading:e.jsxs("div",{className:"flex shrink-0 items-center gap-0.5",children:[e.jsxs(Ko,{children:[e.jsx(Xo,{asChild:!0,children:e.jsxs(re,{variant:"ghost",size:"sm","aria-label":"Which tools the agent may use",title:"Which tools the agent may use",className:I(hr,"relative"),children:[e.jsx(zo,{className:"h-3.5 w-3.5"}),pe.length>0?e.jsx("span",{className:"absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-status"}):null]})}),e.jsx(Jo,{className:"w-60",children:[...uo.filter(r=>r.id!=="workspace"||i.supported),...oe].map(r=>{var A;const l=tl(r.id,pe),d=nl(r.names,V)??l,m=uo.some(b=>b.id===r.id&&b.parent!==void 0);return e.jsxs(s.Fragment,{children:[r.id===((A=oe[0])==null?void 0:A.id)?e.jsxs(e.Fragment,{children:[e.jsx(Qo,{}),e.jsx(Oe,{children:"MCP servers"})]}):null,e.jsx(rl,{className:m?"ml-5":void 0,checked:l===null&&!r.names.some(b=>pe.includes(b)),disabled:d!==null,onCheckedChange:b=>{const W=b?pe.filter($=>!r.names.includes($)):[...new Set([...pe,...r.names])];Br(W),Ce(S,W)},children:e.jsxs("span",{className:"flex flex-col",children:[e.jsx("span",{children:r.label}),e.jsx("span",{className:"text-[11px] text-fg-3",children:d??r.hint})]})}),r.names.includes(fr)&&!pe.includes(fr)?e.jsxs(al,{children:[e.jsx(ol,{className:"ml-5",children:e.jsxs("span",{className:"flex flex-col",children:[e.jsx("span",{children:"Reviewer model"}),e.jsx("span",{className:"text-[11px] text-fg-3",children:_s()})]})}),e.jsx(sl,{className:"max-h-[min(18rem,var(--radix-dropdown-menu-content-available-height))] w-56 overflow-y-auto",children:e.jsxs(il,{value:et,onValueChange:b=>{En(b),Ce(S,pe,b)},children:[e.jsx(Qe,{value:"",children:"Same as builder"}),Fr.length>0?e.jsxs(e.Fragment,{children:[e.jsx(Oe,{children:"Antigravity"}),Fr.map(b=>e.jsx(Qe,{value:b,children:ll(b)},b))]}):null,Sn.length>0?e.jsxs(e.Fragment,{children:[e.jsx(Oe,{children:"Code Assist"}),Sn.map(b=>e.jsx(Qe,{value:b,children:b},b))]}):null,Or.length>0?e.jsxs(e.Fragment,{children:[e.jsx(Oe,{children:"Aero"}),Or.map(b=>e.jsx(Qe,{value:b,children:b},b))]}):null,Dr.length>0?e.jsxs(e.Fragment,{children:[e.jsx(Oe,{children:"Anthropic"}),Dr.map(b=>e.jsx(Qe,{value:b.id,children:b.id},b.id))]}):null,Ir.length>0?e.jsxs(e.Fragment,{children:[e.jsx(Oe,{children:"Claude Code"}),Ir.map(b=>e.jsx(Qe,{value:b.id,children:cl(b.id)},b.id))]}):null,fe.length>0?e.jsxs(e.Fragment,{children:[e.jsx(Oe,{children:"Free · opencode zen"}),fe.map(b=>e.jsx(Qe,{value:b.id,children:b.name},b.id))]}):null]})})]}):null]},r.id)})})]}),e.jsx(re,{variant:"ghost",size:"sm",onClick:()=>{var r;return(r=da.current)==null?void 0:r.click()},disabled:ce||!se,title:`Attach ${Ns}`,className:hr,children:e.jsx(Mi,{className:"h-3.5 w-3.5"})}),e.jsx("input",{ref:da,type:"file",multiple:!0,hidden:!0,onChange:zs}),e.jsx(re,{variant:"ghost",size:"sm",onClick:ya,disabled:ce||!se||c==="reloading","aria-label":"Take a picture of the preview and draw on it",title:"Take a picture of the preview, or of a part of it, and draw on it for Aero",className:hr,children:e.jsx(Vo,{className:"h-3.5 w-3.5"})}),e.jsx(Xl,{workspace:i,disabled:O,linkedPath:(qa=we.link)==null?void 0:qa.path,menuItems:we.link?e.jsxs(Nr,{className:"pl-2",onSelect:()=>void we.unlink(),children:["Unlink ",we.link.path]}):e.jsx(Nr,{className:"pl-2",onSelect:()=>void we.linkTo(),children:"Link the page to a file…"})}),e.jsx(Jl,{codeAssistModels:Fe?Sn:void 0,disabled:ce||!se,onText:r=>{var l;return(l=ct.current)==null?void 0:l.insertAtCaret(r)},onError:H})]}),onPasteFiles:r=>void an(r)})}),er||q?null:e.jsx(Pc,{split:de,controls:ir}),e.jsxs("div",{className:I("flex min-w-0 flex-1 flex-col overflow-hidden rounded-lg border border-border bg-surface",!(q&&ye!=="preview")&&"relative",de.resizing&&"pointer-events-none",q&&I("rounded-none border-0 pb-[env(safe-area-inset-bottom)]",ye!=="preview"&&"invisible absolute inset-0")),children:[j?e.jsxs(e.Fragment,{children:[e.jsx(Bu,{entry:Q,canRestore:!!Q&&Z.data!==void 0,onRestore:()=>{Z.data!==void 0&&(ge(Z.data),Ce(S)),q&&Tt(!1),qe()},onExit:qe}),Q?e.jsxs("div",{className:"flex flex-wrap items-center gap-2 border-b border-border px-3 py-1.5",children:[e.jsxs("div",{className:"flex items-center gap-1 rounded-md border border-border bg-surface p-0.5 text-[11px]",children:[e.jsx("button",{type:"button",onClick:()=>Un("preview"),className:I("rounded-sm px-2 py-1",We==="preview"?"bg-ink text-white":"text-fg-2 hover:text-fg"),children:"Preview"}),e.jsx("button",{type:"button",onClick:()=>Un("diff"),className:I("rounded-sm px-2 py-1",We==="diff"?"bg-ink text-white":"text-fg-2 hover:text-fg"),children:"Diff"})]}),We==="diff"?e.jsxs("div",{className:"flex items-center gap-1 rounded-md border border-border bg-surface p-0.5 text-[11px]",children:[e.jsx("button",{type:"button",onClick:()=>qn("previous"),className:I("rounded-sm px-2 py-1",Le==="previous"?"bg-surface-muted text-fg":"text-fg-3 hover:text-fg-2"),children:"vs Previous version"}),e.jsx("button",{type:"button",onClick:()=>qn("draft"),className:I("rounded-sm px-2 py-1",Le==="draft"?"bg-surface-muted text-fg":"text-fg-3 hover:text-fg-2"),children:"vs Current draft"})]}):null]}):null,We==="diff"&&Q?Le==="previous"&&!Rt?e.jsx("div",{className:"p-4 text-[12px] text-fg-3",children:"This is the first published version — nothing to compare it against."}):Le==="previous"&&tn.isLoading||Z.isLoading?e.jsx("div",{className:"p-4 text-[12px] text-fg-3",children:"Loading diff…"}):Le==="previous"&&tn.isError||Z.isError?e.jsx("div",{className:"p-4 text-[12px] text-no-strong",children:"Failed to load diff."}):Le==="previous"&&tn.data!==void 0&&Z.data!==void 0?e.jsx(mr,{oldText:tn.data,newText:Z.data,oldLabel:`Version from ${new Date(Rt.committed_at).toLocaleString()}`,newLabel:`Version from ${new Date(Q.committed_at).toLocaleString()}`}):Le==="draft"&&Z.data!==void 0?e.jsx(mr,{oldText:C,newText:Z.data,oldLabel:"Current draft",newLabel:`Version from ${new Date(Q.committed_at).toLocaleString()}`}):null:We==="preview"?Z.isLoading?e.jsx("div",{className:"p-4 text-[12px] text-fg-3",children:"Loading version…"}):Z.isError?e.jsx("div",{className:"p-4 text-[12px] text-no-strong",children:"Failed to load this version."}):lt?e.jsx("div",{className:"flex h-full w-full justify-center overflow-auto bg-surface-muted",children:e.jsx("iframe",{title:"historic version preview",src:lt,sandbox:"allow-scripts allow-modals allow-forms allow-popups",className:I("h-full bg-white",zt==="mobile"&&!q?"w-[390px] shrink-0 border-x border-border":"w-full flex-1")})}):e.jsx("div",{className:"p-4 text-[12px] text-fg-3",children:"Select a version from the list to preview it."}):null]}):je?e.jsx(Bc,{state:o.state,draft:!t,flushMessage:o.flushMessage,onRetry:o.refetch}):_e?e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"flex items-center gap-2 border-b border-border px-3 py-1.5",children:e.jsxs("div",{className:"flex items-center gap-1 rounded-md border border-border bg-surface p-0.5 text-[11px]",children:[e.jsx("button",{type:"button",onClick:()=>_n("code"),className:I("rounded-sm px-2 py-1",Mn==="code"?"bg-ink text-white":"text-fg-2 hover:text-fg"),children:"Code"}),e.jsx("button",{type:"button",onClick:()=>_n("diff"),disabled:!Ln,title:Ln?void 0:"Diff becomes available once this page has been published",className:I("rounded-sm px-2 py-1 disabled:opacity-50",Mn==="diff"?"bg-ink text-white":"text-fg-2 hover:text-fg"),children:"Diff"})]})}),Mn==="diff"&&Ln?e.jsx(mr,{oldText:Gr,newText:C,oldLabel:"Last published version",newLabel:"Current draft"}):e.jsx(s.Suspense,{fallback:e.jsx("div",{className:"p-3 text-[12px] text-fg-3",children:"Loading editor…"}),children:e.jsx(Uu,{value:C,onChange:ge,language:"html",className:"flex-1 overflow-auto"})})]}):e.jsx("div",{className:"flex h-full w-full justify-center overflow-auto bg-surface-muted",children:In==="restarting"?e.jsx("div",{className:"self-center text-[12px] text-fg-3",children:"Restarting the preview…"}):In==="stuck"?e.jsx("div",{className:"max-w-sm self-center px-6 text-center text-[12px] text-fg-2",children:"The preview did not come back: the page is still stuck in its loop inside the browser. Reload this page to end it, once the reply has finished so that it is saved."}):e.jsxs("div",{className:I("relative h-full bg-white",zt==="mobile"&&!q?"w-[390px] shrink-0 border-x border-border":"w-full flex-1"),children:[e.jsx("iframe",{ref:Mt,title:"preview",src:Ue,sandbox:"allow-scripts allow-modals allow-forms allow-popups",className:"block h-full w-full"},Qr),B.mode==="pick"?e.jsx(Yc,{working:B.working,onPick:r=>void B.take(r),onCancel:B.cancel}):null]})}),B.mounted!==null?e.jsx("div",{className:I("absolute inset-0 z-10 flex flex-col bg-surface",!Zn&&"opacity-0"),inert:!Zn,children:e.jsx(s.Suspense,{fallback:e.jsx("div",{className:"p-3 text-[12px] text-fg-3",children:"Loading the canvas…"}),children:e.jsx(Ku,{shown:Zn,load:B.load,onChange:(r,l)=>B.changed({elements:r,files:l}),picture:B.picture,onPlaced:B.placed,onNewPicture:ya,onAdd:async(r,l)=>{const d=await an([r],l);d&&B.close(),q?xe("chat"):(de.hidden&&de.toggleHidden(),d&&window.requestAnimationFrame(()=>{var m;return(m=ct.current)==null?void 0:m.focusComposer()}))},onClose:B.close,onError:H},B.mounted)})}):null]})]}),Ts?e.jsx(Fu,{initialAlias:xs,busy:ke.isPending,review:!Yt,error:ke.error?Oo(ke.error):null,onCancel:()=>{Kt(!1),ke.reset()},onPublish:r=>{ks(r.alias),nr(r)}}):null,at?e.jsx(Iu,{url:at.url,isNew:at.isNew,visibility:at.visibility,waiting:at.waiting,onClose:()=>{const r=at;On(null),r.isNew&&u(`/builder/${r.id}`,{replace:!0,state:{publishContinuation:!0}})}}):null,zr?e.jsx(Nc,{info:zr,onEnabled:()=>{Nn(null),H(null),cn()},onClose:()=>Nn(null)}):null]})}const gd=Object.freeze(Object.defineProperty({__proto__:null,BuilderPage:Ju},Symbol.toStringTag,{value:"Module"}));export{gd as B,md as d};
