const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./CodeEditor-2zdVhS9-.js","./vendor-react-Bt07AHnv.js","./extends-CF3RwP-h.js","./index-BZhN3fh7.js","./vendor-query-NLgQ_GOp.js","./vendor-router-CKUNpRAu.js","./index-CoJLJVY_.css","./image-GAAHSSAO-DCCqemDf.js","./Select-DYk3zsoc.js","./image-GAAHSSAO-COOakxzN.css"])))=>i.map(i=>d[i]);
import{aN as wr,aO as Oi,aP as ga,aQ as Li,aR as Ii,aS as Di,aT as Fi,c as D,aU as $i,b as _e,a as gt,B as ae,u as qr,w as as,aE as ss,x as is,j as ls,t as cs,q as Hi,aV as Re,ah as Bi,ai as Ui,aD as qi,O as Wi,R as zi,S as wa,z as va,T as pn,U as vr,aW as ba,aX as br,aY as Vi,V as Gi,aI as mn,aF as Yi,_ as us,W as Ki,aZ as Xi,a_ as Ji,a$ as Qi}from"./index-BZhN3fh7.js";import{r as s,j as t,_ as Zi,D as ds,L as Or,l as Wr,V as hs,am as Mn,d as zr,W as Vr,G as Cn,y as el,$ as tl,an as nl,ao as Nn,ap as rl,aq as ol,ar as al,as as Rn,e as fs,at as Lr,A as sl,au as il,g as ll,ag as cl,c as xa,s as ul,t as dl,av as ya,aw as hl,ax as fl,u as gn,ay as pl,X as ka,b as Sa,N as ml,az as ps,o as gl,a as Ir,aA as Ea,x as wl,O as xr,aB as vl,aC as bl}from"./vendor-react-Bt07AHnv.js";import{u as ms,a as Gr,b as xl}from"./vendor-query-NLgQ_GOp.js";import{bL as yl,bM as kl,bN as Sl,bO as Ta,aC as gs,bP as El,aH as Tl,D as jl,q as Al,v as Cl,bb as Nl,bc as Rl,ag as Dr,bQ as Yr,bR as Pl,by as _l,bS as Ml,X as Fr,bT as Ol,bU as Ll,bV as Kr,bW as ws,bX as Il,bY as Dl,bZ as ja,b_ as Fl,b$ as $l,c0 as $r,N as Hl,c1 as vs,u as Bl,c2 as Ul,T as ql,r as Wl,Q as zl,c3 as Vl,c4 as yr,R as Gl,S as kr,U as Aa,c5 as Ca,t as Yl,i as Kl,V as Sr,M as Na,C as Xl,Y as Qe,Z as Ra,c6 as Jl,_ as Ql,$ as Zl,a0 as ec,a1 as tc,a2 as Pa,c7 as nc,a3 as rc,a4 as oc,z as ac,A as sc,E as ic,F as lc,a5 as cc,a6 as bs,aq as uc,c8 as xs,a8 as dc,a9 as hc,G as _a,c9 as Ma,ab as fc,ac as pc,ad as mc,ae as gc,af as wc,H as Oa,ca as vc,cb as bc,cc as xc,cd as yc,ce as kc,cf as Sc,L as Ec,cg as Tc,ch as jc,ci as Ac}from"./LoadFailed-D2CCM4nt.js";import{s as Cc,h as Nc,B as Rc,m as La,a as Pc,b as _c,c as Mc,u as Oc,i as Lc,d as Ic,j as Ia,W as Dc,D as Fc,A as $c,r as Er,e as Hc,f as Bc,P as Uc,n as Da,g as qc}from"./DictationButton-ByCH46ZB.js";import{a as Wc,b as zc,u as Vc}from"./useBrowseAvailable-Cb0WSuZK.js";import{u as Gc}from"./useVaultUnavailable-B5CEOSNK.js";import{s as Yc}from"./saveBytes-BvepUSRV.js";import{s as Kc,m as Xc,d as ys,l as Jc,c as Qc,P as Zc,a as eu,w as Fa,r as tu,p as nu,f as ru}from"./aeroLinks-BytNWU8s.js";import{i as ou,s as au,e as su,c as iu}from"./chatExport-DSg_zMJf.js";import{b as lu,e as cu,m as uu,r as du,f as hu,d as $a,c as fu}from"./workspaceDb-C2LdtNRR.js";import{u as Xr,e as ks,f as Ss,P as pu,g as Sn,h as mu,i as Es,j as gu,k as wu,R as vu,l as bu,F as xu,D as yu,m as ku,S as Su,a as Eu,b as Tu,c as ju,d as Ha}from"./Select-DYk3zsoc.js";import{L as Hr,I as Au}from"./Input-CN6YdeQM.js";import{S as Cu}from"./Switch-BFpW-U_0.js";import{C as Nu}from"./CloudShellHint-DIgMfQBs.js";import{S as Ru}from"./ServiceDisabledModal-CbjN-Mjx.js";import{H as Tr}from"./HistoryDiffView-B4rlq0AQ.js";import{b as Pu,c as _u,u as Ts,L as Mu}from"./vendor-router-CKUNpRAu.js";function Ou(){const e=s.useRef(null),[n,r]=s.useState(()=>Oi()??wr),[i,a]=s.useState(!1),[l,c]=s.useState(!1),u=s.useRef(null),f=()=>{const m=e.current,d=m==null?void 0:m.firstElementChild;return{total:(m==null?void 0:m.getBoundingClientRect().width)??0,width:(d==null?void 0:d.getBoundingClientRect().width)??n}},g=m=>{r(m),ga(m)},b=()=>{var m;u.current&&(u.current=null,c(!1),(m=e.current)==null||m.style.setProperty("--chat-width",`${n}px`))};return{ref:e,style:{"--chat-width":`${n}px`},hidden:i,resizing:l,toggleHidden:()=>{b(),a(m=>!m)},beginDrag:m=>{const d=f(),v=Math.round(d.width);u.current={x:m,width:v,total:d.total,now:v},c(!0)},dragTo:m=>{var v;const d=u.current;d&&(d.now=Li(d.width+m-d.x,d.total),(v=e.current)==null||v.style.setProperty("--chat-width",`${d.now}px`))},endDrag:()=>{var d;const m=u.current;u.current=null,c(!1),m&&(m.now!==m.width?g(m.now):(d=e.current)==null||d.style.setProperty("--chat-width",`${n}px`))},key:(m,d)=>{const v=f(),y=Ii(m,d,v.width,v.total);return y===null?!1:(y!==Math.round(v.width)&&g(y),!0)},abortDrag:b,reset:()=>{var m;r(wr),ga(null),(m=e.current)==null||m.style.setProperty("--chat-width",`${wr}px`)}}}function Lu({split:e,controls:n}){const r=s.useRef(null),i=s.useRef(e.abortDrag);return i.current=e.abortDrag,s.useEffect(()=>()=>i.current(),[]),s.useEffect(()=>{const a=r.current,l=a==null?void 0:a.previousElementSibling,c=a==null?void 0:a.parentElement;if(!a||!l||!c||typeof ResizeObserver>"u")return;const u=()=>{a.setAttribute("aria-valuenow",String(Math.round(l.getBoundingClientRect().width))),a.setAttribute("aria-valuemax",String(Math.round($i(c.getBoundingClientRect().width))))};u();const f=new ResizeObserver(u);return f.observe(l),f.observe(c),()=>f.disconnect()},[]),t.jsx("div",{ref:r,role:"separator","aria-orientation":"vertical","aria-label":"Resize the chat","aria-controls":n,"aria-valuemin":Fi,tabIndex:0,title:"Drag to resize the chat, double-click to reset",style:{width:Di},onPointerDown:a=>{if(a.button===0){a.preventDefault(),a.currentTarget.focus();try{a.currentTarget.setPointerCapture(a.pointerId)}catch{return}e.beginDrag(a.clientX)}},onPointerMove:a=>e.dragTo(a.clientX),onPointerUp:()=>e.endDrag(),onPointerCancel:()=>e.endDrag(),onLostPointerCapture:()=>e.endDrag(),onDoubleClick:()=>e.reset(),onKeyDown:a=>{a.altKey||a.ctrlKey||a.metaKey||e.key(a.key,a.shiftKey)&&a.preventDefault()},className:"group relative shrink-0 cursor-col-resize touch-none select-none outline-none",children:t.jsx("span",{"aria-hidden":!0,className:D("absolute inset-y-2 left-1/2 w-0.5 -translate-x-1/2 rounded-full transition-colors",e.resizing?"bg-ink":"bg-transparent group-hover:bg-ink-300 group-focus-visible:bg-ink")})})}const wn="aero-draft-notes",Pn=e=>`aero-pending-notes:${e}`,Iu=5e3;function js(e,n){try{const r=localStorage.getItem(e);return r?JSON.parse(r):n}catch{return n}}function wt(e,n){try{n===null?localStorage.removeItem(e):localStorage.setItem(e,JSON.stringify(n))}catch{}}function As(e){return Array.isArray(e)?e.filter(n=>typeof n=="object"&&n!==null&&typeof n.path=="string"&&typeof n.content=="string"&&typeof n.rev=="string"):[]}function Cs(e,n,r){const i=e.filter(a=>a.path!==n);return r?[...i,r].sort((a,l)=>a.path<l.path?-1:1):i}function Ns(e,n){return e?{status:"ready",files:e}:n?{status:"unavailable",error:n instanceof Error?n.message:String(n)}:{status:"loading"}}const _n=new Map;function Du(e,n){n.length!==0&&(_n.set(e,[...n]),wt(Pn(e),n))}function Fu(e){return _n.get(e)??As(js(Pn(e),null))}function $u(e,n){n.length>0?(_n.set(e,n),wt(Pn(e),n)):(_n.delete(e),wt(Pn(e),null))}const Ft=new Map,jr=new Map;function Hu(e,n,r=_e){const i=["app-notes",n],a=()=>r.getNotes(n).then(m=>m.files),l=async()=>(await e.cancelQueries({queryKey:i}),e.fetchQuery({queryKey:i,queryFn:a,staleTime:0,retry:!1})),c=()=>{if(Ft.has(n))return{status:"loading"};const m=e.getQueryState(i);return Ns(m==null?void 0:m.data,m==null?void 0:m.error)};return{queryKey:i,fetchNotes:a,current:c,save:async(m,d)=>{var S;const v=c(),y=v.status==="ready"?v.files:[],k=((S=y.find(j=>j.path===m))==null?void 0:S.rev)||null;if(d===null&&!k)throw new Error(`${m} is not among the notes as loaded; read them again`);try{let j=null;d===null?await r.deleteNote(n,m,k):j={path:m,content:d,rev:(await r.putNote(n,m,d,k)).rev},await e.cancelQueries({queryKey:i});const R=e.getQueryData(i)??y;return e.setQueryData(i,Cs(R,m,j)),{ok:!0}}catch(j){if(j instanceof gt&&j.status===409){try{await l()}catch(R){throw new Error(`${m} was changed by someone else meanwhile, and reading the notes again failed: ${R instanceof Error?R.message:String(R)}`)}return{changed:!0}}throw j}},whenLoaded:async()=>{const m=Ft.get(n),d=async()=>{m?await m:c().status==="loading"&&await e.ensureQueryData({queryKey:i,queryFn:a})};let v;try{await Promise.race([d().catch(()=>{}),new Promise(y=>v=setTimeout(y,Iu))])}finally{clearTimeout(v)}},flushHeld:()=>{const m=Ft.get(n);if(m)return m;const d=Fu(n);if(d.length===0)return null;const v=(async()=>{const y=await yl(d,(k,S)=>r.putNote(n,k,S,null));return $u(n,y.left),y.message&&jr.set(n,y.message),await e.cancelQueries({queryKey:i}),e.removeQueries({queryKey:i,exact:!0}),await e.fetchQuery({queryKey:i,queryFn:a,staleTime:0,retry:!1}).catch(()=>{}),y})().finally(()=>Ft.delete(n));return Ft.set(n,v),v},takeUntold:()=>{const m=jr.get(n)??null;return jr.delete(n),m}}}function Bu(e){const n=ms(),r=s.useMemo(()=>e?Hu(n,e):null,[n,e]),i=Gr({queryKey:(r==null?void 0:r.queryKey)??["app-notes",null],queryFn:(r==null?void 0:r.fetchNotes)??(()=>Promise.resolve([])),enabled:r!==null,retry:!1,staleTime:0,refetchOnWindowFocus:!0}),[a,l]=s.useState(()=>As(js(wn,[]))),c=s.useRef(a),[u,f]=s.useState(null),g=r!==null&&u===r,[b,m]=s.useState(null),d=s.useCallback(()=>r?r.current():{status:"ready",files:c.current},[r]),v=s.useCallback(async(E,H)=>{if(r)return r.save(E,H);const W=Cs(c.current,E,H===null?null:{path:E,content:H,rev:""});return wt(wn,W),c.current=W,l(W),{ok:!0}},[r]),y=s.useMemo(()=>({current:d,save:v}),[d,v]),k=s.useCallback(async()=>{r&&await r.whenLoaded()},[r]),S=s.useCallback(E=>{Du(E,c.current),wt(wn,null),c.current=[],l([])},[]),j=s.useCallback(()=>{wt(wn,null),c.current=[],l([])},[]);return s.useEffect(()=>{if(!r)return;const E=r.takeUntold();E&&m({store:r,text:E});const H=r.flushHeld();if(!H)return;let W=!0;return f(r),H.then(()=>{if(!W)return;f(null);const Z=r.takeUntold();Z&&m({store:r,text:Z})},()=>{W&&f(null)}),()=>{W=!1}},[r]),{state:r?g?{status:"loading"}:Ns(i.data,i.error):{status:"ready",files:a},current:d,session:y,whenLoaded:k,refetch:()=>void i.refetch(),holdDraftFor:S,clearDraft:j,flushMessage:(b==null?void 0:b.store)===r?b.text:null}}function Uu({state:e,draft:n,flushMessage:r,onRetry:i}){return t.jsxs("div",{className:"flex h-full min-h-0 flex-col",children:[t.jsxs("div",{className:"border-b border-border px-3 py-2 text-[12px] text-fg-3",children:[n?"Aero's notes about this app: kept in this browser until its first publish, then with the app.":"Aero's notes about this app, kept with it and shared by everyone who builds it."," ","To change or remove one, ask Aero in the chat."]}),r?t.jsx("div",{className:"border-b border-border px-3 py-2 text-[12px] text-no-strong",children:r}):null,t.jsx("div",{className:"min-h-0 flex-1 overflow-auto p-3",children:t.jsx(qu,{state:e,onRetry:i})})]})}function qu({state:e,onRetry:n}){return e.status==="loading"?t.jsx("div",{className:"text-[12px] text-fg-3",children:"Loading notes…"}):e.status==="unavailable"?t.jsxs("div",{className:"flex items-center gap-2 text-[12px] text-no-strong",children:[t.jsxs("span",{children:["The notes could not be loaded: ",e.error]}),t.jsx("button",{type:"button",onClick:n,className:"rounded-md border border-border bg-surface px-2 py-1 text-fg-2 hover:text-fg",children:"Retry"})]}):e.files.length===0?t.jsx("div",{className:"text-[12px] text-fg-3",children:"No notes yet. Aero writes them as it learns about this app, and you can ask it to remember something."}):t.jsx("div",{className:"flex flex-col gap-4",children:[...e.files].sort(Wu).map(r=>t.jsxs("section",{"aria-label":r.path,children:[t.jsx("h3",{className:"font-mono text-[12px] font-medium text-fg",children:r.path}),kl(r.path)?t.jsx("p",{className:"text-[12px] text-fg-3",children:Sl(r.content)??"No description"}):null,t.jsx("pre",{className:"mt-1 whitespace-pre-wrap break-words rounded-md border border-border bg-surface-muted p-2 font-mono text-[12px] text-fg-2",children:r.content})]},r.path))})}function Wu(e,n){return e.path===n.path?0:e.path===Ta?-1:n.path===Ta?1:e.path<n.path?-1:1}const zu=[{label:"GLB",format:"glb",mime:"model/gltf-binary"},{label:"STL",format:"stl",mime:"model/stl"},{label:"OBJ",format:"obj",mime:"model/obj"},{label:"Script",format:"script",mime:"text/plain"}];function Vu({detail:e,imageUrl:n,args:r,argsAsRun:i,result:a}){const[l,c]=s.useState(null),[u,f]=s.useState(null),g=typeof(a==null?void 0:a.error)=="string"?a.error:null,b=typeof(r==null?void 0:r.spec)=="string",m=!b&&!g&&typeof(r==null?void 0:r.script)=="string"&&(a==null?void 0:a.ok)===!0,d=a==null?void 0:a.parts,v=d&&typeof d=="object"&&!Array.isArray(d)?Object.keys(d):[],y=v.length===1?v[0].replace(/[^\w-]+/g,"_"):"model";async function k(S){c(S.label),f(null);try{const j=i(),R=S.format==="script"?new TextEncoder().encode(El(j)):await Tl(j,S.format);Yc(R,`${y}.${S.format==="script"?"a3d":S.format}`,S.mime)}catch(j){f(j instanceof Error?j.message:String(j))}finally{c(null)}}return t.jsxs("div",{className:"space-y-1",children:[t.jsxs("div",{className:"flex items-center gap-1.5 text-[11px] text-fg-3",title:g??void 0,children:[t.jsx(Zi,{className:"h-3 w-3 shrink-0"}),t.jsxs("span",{className:"min-w-0 truncate",children:[b?"read the 3D reference":"built a 3D model",e?` (${e})`:"",g?t.jsx("span",{className:"text-no-strong",children:" (failed)"}):null]})]}),n?t.jsx(gs,{src:n,name:e==="render"?"Preview render of the model":"The model from four sides",className:"max-h-48 max-w-full rounded-md border border-border",buttonClassName:"mt-1.5 block max-w-full cursor-zoom-in"}):null,m?t.jsxs("div",{className:"flex flex-wrap items-center gap-3 pl-[18px] text-[11px] text-fg-3",children:[zu.map(S=>t.jsxs("button",{type:"button",disabled:l!==null,onClick:()=>void k(S),className:"inline-flex items-center gap-1 hover:text-fg disabled:opacity-50",children:[t.jsx(ds,{className:"h-3 w-3"})," ",l===S.label?"Building…":S.label]},S.label)),u?t.jsx("span",{className:"text-no-strong",children:u}):null]}):null]})}function Gu(e,n){let r="";for(let i=1;!n(r);i++){if(i>e)return`${r} wrap`.trim();r=`${r} ${i}`.trim()}return r}function Yu({steps:e,className:n,children:r}){const i=s.useRef(null);return s.useLayoutEffect(()=>{const a=i.current;if(!(a!=null&&a.parentElement))return;const l=()=>{a.dataset.fold=Gu(e,g=>(a.dataset.fold=g,a.scrollWidth<=a.clientWidth))};l();let c=!1;document.fonts.ready.then(()=>{c||l()});const u=new ResizeObserver(l);u.observe(a.parentElement);const f=new MutationObserver(l);return f.observe(a,{childList:!0,characterData:!0,subtree:!0,attributeFilter:["aria-pressed"]}),()=>{c=!0,u.disconnect(),f.disconnect()}},[e]),t.jsx("div",{ref:i,className:D("group/row flex items-center data-[fold~='wrap']:flex-wrap",n),children:r})}const vn=6,Ba=(e,n)=>({x:Math.min(e.x,n.x),y:Math.min(e.y,n.y),w:Math.abs(e.x-n.x),h:Math.abs(e.y-n.y)}),bn=e=>`${e*100}%`;function Ku({working:e,onPick:n,onCancel:r}){const i=s.useRef(null),[a,l]=s.useState(null),[c,u]=s.useState(null);s.useEffect(()=>{const g=b=>{b.key==="Escape"&&r()};return window.addEventListener("keydown",g),()=>window.removeEventListener("keydown",g)},[r]);const f=g=>{const b=i.current.getBoundingClientRect(),m=d=>Math.min(1,Math.max(0,d));return{x:m((g.clientX-b.left)/b.width),y:m((g.clientY-b.top)/b.height)}};return t.jsxs("div",{ref:i,role:"group","aria-label":"Pick a part of the preview",className:"absolute inset-0 z-10 cursor-crosshair touch-none select-none overflow-hidden",onPointerDown:g=>{e||a||g.button!==0||(g.currentTarget.setPointerCapture(g.pointerId),l({...f(g),pointer:g.pointerId}),u(null))},onPointerMove:g=>{(a==null?void 0:a.pointer)===g.pointerId&&u(Ba(a,f(g)))},onPointerUp:g=>{if((a==null?void 0:a.pointer)!==g.pointerId)return;const b=Ba(a,f(g)),m=g.currentTarget.getBoundingClientRect();l(null);const d=b.w*m.width<vn&&b.h*m.height<vn;if(!d&&(b.w*m.width<vn||b.h*m.height<vn))return u(null);u(d?null:b),n(d?null:b)},onLostPointerCapture:g=>{(a==null?void 0:a.pointer)===g.pointerId&&(l(null),u(null))},children:[c?t.jsx("div",{className:"pointer-events-none absolute border border-white outline outline-1 outline-ink",style:{left:bn(c.x),top:bn(c.y),width:bn(c.w),height:bn(c.h),boxShadow:"0 0 0 9999px rgb(11 11 11 / 0.45)"}}):t.jsx("div",{className:"pointer-events-none absolute inset-0 bg-ink/25"}),a?null:t.jsxs("div",{className:"absolute left-1/2 top-3 flex w-max max-w-[calc(100%-1.5rem)] -translate-x-1/2 cursor-default flex-wrap items-center justify-center gap-2 rounded-lg border border-border bg-surface px-3 py-2 text-[12.5px] text-fg-2 shadow-md",onPointerDown:g=>g.stopPropagation(),children:[e?t.jsxs("span",{className:"inline-flex items-center gap-2",children:[t.jsx(Or,{className:"h-3.5 w-3.5 animate-spin"})," Taking the picture…"]}):t.jsxs(t.Fragment,{children:[t.jsx("span",{children:"Drag over the part you want"}),t.jsx(ae,{size:"sm",variant:"secondary",onClick:()=>n(null),children:"All of it"})]}),t.jsx(ae,{size:"sm",variant:"ghost",onClick:r,children:"Cancel"})]})]})}function Ua({label:e,children:n}){return t.jsx("div",{role:"group","aria-label":e,className:"inline-flex h-8 shrink-0 items-center gap-0.5 rounded-md border border-border bg-surface-muted p-0.5",children:n})}function En({pressed:e,className:n,...r}){return t.jsx("button",{type:"button","aria-pressed":e,className:D("relative inline-flex h-full items-center justify-center gap-1.5 whitespace-nowrap rounded-sm px-2.5 text-[12px] font-medium transition focus-visible:shadow-focus focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50",e?"bg-surface text-fg shadow-sm":"text-fg-2 hover:text-fg",n),...r})}const Tn="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-fg-2 hover:bg-surface-muted hover:text-fg disabled:opacity-50",qa="group-data-[fold~='2']/row:sr-only";function Wa(){return t.jsx("span",{"aria-hidden":!0,className:"mx-0.5 h-5 w-px shrink-0 bg-border-strong"})}function Xu({note:e}){return t.jsxs("span",{title:e,className:"relative inline-flex h-6 shrink-0 items-center whitespace-nowrap rounded-full bg-surface-muted px-2 text-[11px] text-fg-2",children:[t.jsx(Wr,{"aria-hidden":!0,className:"hidden h-3.5 w-3.5 group-data-[fold~='1']/row:block"}),t.jsx("span",{className:"group-data-[fold~='1']/row:sr-only",children:"Simulated data"})]})}function Ju({groups:e}){const n=s.useRef(null);return t.jsxs(jl,{children:[t.jsx(Al,{asChild:!0,children:t.jsx("button",{type:"button","aria-label":"More",title:"More",className:D(Tn,"data-[state=open]:bg-surface-muted data-[state=open]:text-fg"),children:t.jsx(hs,{className:"h-4 w-4"})})}),t.jsx(Cl,{align:"end",className:"w-56",onCloseAutoFocus:()=>{const r=n.current;n.current=null,r==null||r()},children:e.map(({about:r,rows:i},a)=>t.jsxs(s.Fragment,{children:[a>0?t.jsx(Nl,{}):null,r?t.jsx(Rl,{className:"pl-2",children:r}):null,i.map(({label:l,title:c,Icon:u,run:f,disabled:g,atOnce:b})=>t.jsxs(Dr,{className:"gap-2 pl-2",disabled:g,title:c,onSelect:()=>{b?f():n.current=f},children:[t.jsx(u,{className:"h-3.5 w-3.5 text-fg-3"})," ",l]},l))]},r??""))})]})}function Qu(e,n){return e?e.basedOnUpdatedAt!==n.updated_at&&e.html!==n.html?{html:n.html,supersededLocal:e.html}:{html:e.html,supersededLocal:null}:{html:n.html,supersededLocal:null}}async function vt(e){const n=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(e));return[...new Uint8Array(n)].map(r=>r.toString(16).padStart(2,"0")).join("")}async function Jr(e,n,r){const i=await Pl(e,n,r);return"error"in i?{kind:"failed",error:i.error}:{kind:"wrote",link:{path:n,revision:i.revision,hash:await vt(r)}}}async function za(e,n,r){const i=await Yr(e,n.path);if("missing"in i)return{kind:"gone"};if("error"in i)return{kind:"failed",error:i.error};const a=await vt(r),l=i.revision===n.revision?n.hash:await vt(i.text),c=a!==n.hash;return l!==n.hash?c?l===a?{kind:"same",link:{path:n.path,revision:i.revision,hash:a}}:{kind:"conflict",text:i.text}:{kind:"loaded",link:{path:n.path,revision:i.revision,hash:l},text:i.text}:c?Jr(e,n.path,r):{kind:"same",link:{...n,revision:i.revision}}}async function Ar(e,n,r,i){if(r==="page")return Jr(e,n,i);const a=await Yr(e,n);return"missing"in a?{kind:"gone"}:"error"in a?{kind:"failed",error:a.error}:{kind:"loaded",link:{path:n,revision:a.revision,hash:await vt(a.text)},text:a.text}}async function Zu(e,n,r,i){const a=await Yr(e,n);return"error"in a?{kind:"failed",error:a.error}:"missing"in a||a.text.trim()===""?Jr(e,n,r):a.text===r?{kind:"same",link:{path:n,revision:a.revision,hash:await vt(r)}}:i?{kind:"loaded",link:{path:n,revision:a.revision,hash:await vt(a.text)},text:a.text}:{kind:"choose"}}const Va=4e3;function ed(e,n){if(e===n)return"";const r=[];for(const a of Cc("","",e,n,"","",{context:2}).hunks)r.push(`@@ -${a.oldStart},${a.oldLines} +${a.newStart},${a.newLines} @@`,...a.lines);const i=r.join(`
`);return i.length<=Va?i:`${i.slice(0,Va)}
… (cut here; read the page for the rest)`}const td=600;function nd(e){const{folderKey:n,folder:r,access:i,html:a,htmlRef:l,setHtml:c,isBlank:u,busy:f,onError:g}=e,b=qr(),[m,d]=s.useState(null),v=s.useRef(m),y=s.useRef(Promise.resolve()),k=s.useRef(null),S=s.useRef(f);S.current=f;const j=s.useRef(!1),R=s.useRef(n);R.current=n,s.useEffect(()=>{let p=!0;return v.current=null,d(null),k.current=null,j.current=!1,lu(n).then(T=>{p&&(v.current=T,d(T))}).catch(()=>{}),()=>{p=!1}},[n]);async function E(p){const T=v.current;T&&p&&T.path===p.path&&T.revision===p.revision&&T.hash===p.hash||(v.current=p,d(p),await cu(n,p).catch(()=>{}))}async function H(p,T,C){if(R.current!==n)return!1;switch(T.kind){case"same":case"wrote":return await E(T.link),!1;case"loaded":return k.current??(k.current={path:C,before:l.current}),c(T.text),await E(T.link),!0;case"conflict":{const B=await b({title:`${C} changed in two places`,body:`${C} changed on disk, and this page changed in Aero, since they were last the same. Keep Aero's page and write it over the file, or use the file? Closing this uses the file, which holds your own edit; Aero's changes are still in the chat.`,confirmLabel:"Keep Aero's page",cancelLabel:"Use the file"});return R.current!==n?!1:H(p,await Ar(p,C,B?"page":"file",l.current),C)}case"gone":return await E(null),g(`${C} is no longer in the workspace folder, so this app's page is not linked to it any more.`),!1;case"failed":return g(`Could not keep ${C} in step with the page: ${T.error}`),!1}}function W(p){const T=y.current.then(p,p);return y.current=T.catch(()=>{}),T}function Z(p){return W(async()=>{if(R.current!==n)return!1;const T=v.current,C=p??(i==="granted"?r:null);if(!T||!C)return!1;const B=l.current;let V=await za(C,T,B);return V.kind==="loaded"&&l.current!==B&&(V=await za(C,T,l.current)),S.current&&(V.kind==="loaded"||V.kind==="conflict")?(j.current=!0,!1):H(C,V,T.path)})}async function _(){if(!r||!window.showOpenFilePicker)return;let p;try{if(await _l(r,!0)!=="granted")return;[p]=await window.showOpenFilePicker({startIn:r,types:[{description:"Web page",accept:{"text/html":[".html",".htm"]}}]})}catch(B){const V=B==null?void 0:B.name;if(V==="AbortError")return;g(V==="SecurityError"||V==="NotAllowedError"?"Access to the folder is allowed now. Choose “Link the page to a file” again to pick the file.":`Could not open the file: ${B.message}`);return}if(!p)return;const T=await r.resolve(p);if(!T){g(`Pick a file inside “${r.name}”, this app's workspace folder.`);return}const C=T.join("/");await W(async()=>{if(R.current!==n)return!1;const B=await Zu(r,C,l.current,u());if(B.kind!=="choose")return H(r,B,C);const V=await b({title:`Use ${C} as this app's page?`,body:`The page and ${C} are different. Using the file replaces the page with it, and from then on each keeps the other in step.`,confirmLabel:"Use the file",cancelLabel:"No"});if(R.current!==n)return!1;if(V)return H(r,await Ar(r,C,"file",l.current),C);const se=await b({title:`Write this app's page over ${C}?`,body:`${C} is replaced with the page, and from then on every change to the page is written to it.`,confirmLabel:"Write over the file",cancelLabel:"Cancel",variant:"danger"});return R.current!==n?!1:se?H(r,await Ar(r,C,"page",l.current),C):!1})}async function I(){await W(async()=>{R.current===n&&await E(null)})}function te(){const p=k.current;if(k.current=null,!p)return null;const T=ed(p.before,l.current);return T?{path:p.path,changes:T}:null}function re(){const p=k.current;return p&&p.before!==l.current?p.path:null}const M=s.useRef(Z);M.current=Z;const z=m==null?void 0:m.path;return s.useEffect(()=>{if(!z||!r||i!=="granted")return;const p=setTimeout(()=>void M.current(),td);return()=>clearTimeout(p)},[a,z,r,i]),s.useEffect(()=>{const p=()=>void M.current();return window.addEventListener("focus",p),()=>window.removeEventListener("focus",p)},[]),s.useEffect(()=>{f||!j.current||(j.current=!1,M.current())},[f]),{link:m,current:()=>v.current,linkTo:_,unlink:I,sync:Z,takeOutsideEdit:te,pendingOutsideEdit:re}}const xn=.01,rd=.5,od=.9,Ga=40,ad=8,Ya={"#e03131":"red","#2f9e44":"green","#1971c2":"blue","#f08c00":"orange","#1e1e1e":"black","#ffffff":"white"};function Rs(e,n){const r=[];for(const i of e){const a=Math.max(i.x,n.x),l=Math.max(i.y,n.y),c=(Math.min(i.x+i.w,n.x+n.w)-a)/n.w,u=(Math.min(i.y+i.h,n.y+n.h)-l)/n.h;c>0&&u>0&&(c<xn&&i.w/n.w>=xn||u<xn&&i.h/n.h>=xn||r.push({...i,x:(a-n.x)/n.w,y:(l-n.y)/n.h,w:c,h:u}))}return r}const Cr=e=>{var n,r;return e.type==="image"?(r=(n=e.customData)==null?void 0:n.aeroPicture)==null?void 0:r.parts:void 0};function sd(e,n,r){var f;const i={x:e.x,y:e.y,w:e.width,h:e.height},a=e.angle!==0||(((f=e.scale)==null?void 0:f.some(g=>g<0))??!1),l=e.crop,c=l?{x:l.x/l.naturalWidth,y:l.y/l.naturalHeight,w:l.width/l.naturalWidth,h:l.height/l.naturalHeight}:{x:0,y:0,w:1,h:1},u=a?[]:Rs(n,c).map(g=>({...g,x:i.x+g.x*i.w,y:i.y+g.y*i.h,w:g.w*i.w,h:g.h*i.h}));return{box:i,parts:id(u),at:r,turned:a}}function id(e){const n=a=>`${a.el} ${a.text??""}`,r=new Map;for(const a of e)r.set(n(a),(r.get(n(a))??0)+1);const i=new Map;return e.map(a=>{const l=(i.get(n(a))??0)+1;i.set(n(a),l);const c=r.get(n(a));return c>1?{...a,like:` (number ${l} of ${c} like it in the picture)`}:a})}const Ps=(e,[n,r])=>n>=e.x&&n<=e.x+e.w&&r>=e.y&&r<=e.y+e.h,Me=e=>e.w*e.h,Fe=e=>[e.x+e.w/2,e.y+e.h/2],_s=(e,n)=>Math.max(0,Math.min(e.x+e.w,n.x+n.w)-Math.max(e.x,n.x))*Math.max(0,Math.min(e.y+e.h,n.y+n.h)-Math.max(e.y,n.y)),Nr=(e,n)=>_s(e,n)>=od*Me(n);function jn(e,n){let r;for(const i of e)Ps(i,n)&&(!r||Me(i)<=Me(r))&&(r=i);return r}function Ka(e){var c;const n=(c=e.points)!=null&&c.length?e.points.map(([u,f])=>[e.x+u,e.y+f]):[[e.x,e.y],[e.x+e.width,e.y],[e.x+e.width,e.y+e.height],[e.x,e.y+e.height]];if(!e.angle)return n;const[r,i]=Fe(Br(n)),a=Math.cos(e.angle),l=Math.sin(e.angle);return n.map(([u,f])=>[r+(u-r)*a-(f-i)*l,i+(u-r)*l+(f-i)*a])}function Br(e){const n=e.map(l=>l[0]),r=e.map(l=>l[1]),i=Math.min(...n),a=Math.min(...r);return{x:i,y:a,w:Math.max(...n)-i,h:Math.max(...r)-a}}function Ms(e,n){const r=e.replace(/[<>]/g,"").replace(/\s+/g," ").trim();return r.length>n?`${r.slice(0,n)}...`:r}const mt=(e,n=300)=>`"${Ms(e,n).replace(/"/g,"'")}"`;function Ht(e){return`${`\`${Ms(e.el.replace(/`/g,""),80)}\``}${e.text?` ${mt(e.text,80)}`:""}${e.like??""}`}function ld(e){return e.length>1?`${e.slice(0,-1).join(", ")} and ${e[e.length-1]}`:e[0]??""}function yn(e,n){if(!e)return"beside the picture";if(e.turned)return"on the picture";let r,i=0;for(const u of e.parts){const f=_s(n,u),g=f/(Me(n)+Me(u)-f);(g>i||r&&g===i&&Me(u)<=Me(r))&&([r,i]=[u,g])}if(r&&i>=rd)return`around ${Ht(r)}`;const a=e.parts.filter(u=>Nr(n,u)),l=a.filter((u,f)=>!a.some((g,b)=>b!==f&&Nr(g,u)&&(b<f||!Nr(u,g))));if(l.length){const u=l.slice(0,3).map(Ht);return l.length>u.length&&u.push(`${l.length-u.length} more`),`around ${ld(u)}`}const c=jn(e.parts,Fe(n));return c?`on ${Ht(c)}`:"on the picture, on no listed element"}function Xh(e){const n=e.filter(d=>!d.isDeleted),r=new Map(n.map(d=>[d.id,d])),i=n.flatMap((d,v)=>{const y=Cr(d);return y?[sd(d,y,v)]:[]}),a=new Map;for(const d of n)d.type==="text"&&d.containerId&&r.has(d.containerId)&&a.set(d.containerId,d.originalText??d.text??"");const l=d=>d.type==="text"&&!!d.containerId&&r.has(d.containerId);if(!i.length){const d=n.filter(y=>y.type==="text").map(y=>`- ${mt(y.originalText??y.text??"")}`),v="The user drew the picture above to show you what they mean.";return Xa(d.length?`${v} The notes on it say:`:v,d,"notes")}const c=(d,v)=>i.filter(y=>y.at<d&&Ps(y.box,v)).pop(),u=new Set,f=d=>{const v=d===void 0?void 0:r.get(d);if(!v||Cr(v))return;if(v.type==="text")return u.add(v.id),`the note ${mt(v.originalText??v.text??"")}`;if(v.type==="image")return"the picture they added";const y=Br(Ka(v)),k=Ya[v.strokeColor.toLowerCase()],S=a.get(v.id);return`the ${k?`${k} `:""}${v.type}${S?` labelled ${mt(S)}`:""} ${yn(c(n.indexOf(v),Fe(y)),y)}`},g=[];n.forEach((d,v)=>{var te,re;if(Cr(d)||l(d))return;const y=Ka(d),k=Br(y),S=M=>c(v,M),j=Ya[d.strokeColor.toLowerCase()],R=M=>{const z=j?`${j} ${M}`:M;return`${/^[aeiou]/.test(z)?"An":"A"} ${z}`},E=M=>{const z=S(M),p=z&&jn(z.parts,M);return p?Ht(p):void 0},H=M=>{const z=E(M);return z?`on ${z}`:S(M)?"on the picture":"beside the picture"},W=M=>{const z=S(M);return z?z.turned?"the picture":"a spot on the picture with no listed element":"beside the picture"},Z=a.get(d.id),_=Z?`, labelled ${mt(Z)}`:"";let I;if(d.type==="arrow"||d.type==="line"){const M=!!d.startArrowhead&&!d.endArrowhead,z=[{point:y[0],bound:(te=d.startBinding)==null?void 0:te.elementId},{point:y[y.length-1],bound:(re=d.endBinding)==null?void 0:re.elementId}];M&&z.reverse();const[p,T]=z,C=f(p.bound)??E(p.point),B=f(T.bound)??E(T.point)??W(T.point),V=[d.startArrowhead,d.endArrowhead].filter(Boolean).length,se=y.length>3&&Math.hypot(p.point[0]-T.point[0],p.point[1]-T.point[1])<1;if(V===0&&se)I=`${R("outline")} ${yn(S(Fe(k)),k)}`;else if(V===1)I=`${R("arrow")} pointing at ${B}${C?`, from ${C}`:""}`;else{const ie=C??W(p.point);I=V===2?`${R("two-headed arrow")} between ${ie} and ${B}`:`${R("line")} from ${ie} to ${B}`}}else if(d.type==="freedraw"){const[M,z]=[y[0],y[y.length-1]],p=Math.hypot(z[0]-M[0],z[1]-M[1])<.25*Math.max(k.w,k.h),T=!p&&k.w>4*k.h,B=p?"Circled":T?"Drawn across":"Drawn over",[V,se]=Fe(k),ie=S([V,se]);let qt=yn(ie,k).replace(/^(around|on) (?=`)/,"");if(T&&ie){const xt=jn(ie.parts,[V,se-ad]),Wt=jn(ie.parts,[V,se]);xt&&(!Wt||Me(xt)<Me(Wt))&&(qt=Ht(xt))}I=`${B}${j?` in ${j}`:""}: ${qt}`}else d.type==="text"?I=`${R("note")} ${H(Fe(k))}: ${mt(d.originalText??d.text??"")}`:d.type==="image"?I=`A picture they added, ${H(Fe(k))}`:I=`${R(d.type)} ${yn(S(Fe(k)),k)}`;g.push({id:d.id,line:`- ${I}${_}`})});const b=g.filter(d=>!u.has(d.id)).map(d=>d.line);return Xa("The picture above is a drawing the user made for you on a canvas over a capture of the page's preview. The marks are theirs and not part of the page: never add them to it. Elements were found by position, so where this list and the picture disagree, go by the picture.",b,"marks")}function Xa(e,n,r){const i=n.length-Ga;return[e,...n.slice(0,Ga),...i>0?[`and ${i} more ${r}`]:[]].join(`
`)}function cd(e,{view:n,frame:r}){const i=Math.min(1,e.x*r.width/n.width),a=Math.min(1,e.y*r.height/n.height),l=Math.min(1,(e.x+e.w)*r.width/n.width),c=Math.min(1,(e.y+e.h)*r.height/n.height);return{x:i,y:a,w:l-i,h:c-a}}async function ud(e,n){const{image:r,view:i,parts:a}=e,l=`data:${r.mimeType};base64,${r.data}`,c=n&&cd(n,e);if(c&&(c.w*i.width<1||c.h*i.height<1))throw new Error("there is no page where you dragged");if(!c)return{dataUrl:l,mimeType:r.mimeType,width:i.width,height:i.height,parts:a};const u=new Image;u.src=l,await u.decode();const f=document.createElement("canvas");f.width=Math.max(1,Math.round(c.w*r.width)),f.height=Math.max(1,Math.round(c.h*r.height)),f.getContext("2d").drawImage(u,-Math.round(c.x*r.width),-Math.round(c.y*r.height));const g=f.toDataURL("image/webp",.92);return{dataUrl:g,mimeType:g.slice(5,g.indexOf(";")),width:c.w*i.width,height:c.h*i.height,parts:Rs(a,c)}}const dd=800;function hd({sessionKey:e,capture:n,onError:r}){const[i,a]=s.useState("off"),[l,c]=s.useState(null),[u,f]=s.useState(null),[g,b]=s.useState(!1),m=s.useRef(e),d=s.useRef(0),v=s.useRef(null),y=s.useRef(0),k=s.useRef(!1),S=s.useRef(null),j=s.useRef(r);j.current=r;const R=s.useCallback(async()=>{window.clearTimeout(y.current);const _=v.current;if(v.current=null,!(!_||k.current))try{await Kc(m.current,_)}catch(I){j.current(`This browser could not keep the canvas: ${I instanceof Error?I.message:String(I)}`)}},[]);s.useEffect(()=>()=>void R(),[R]);const E=()=>{S.current=null,b(!1)},H=()=>{E(),c(_=>_??++d.current),a("open")},W=()=>{var I;const _=((I=S.current)==null?void 0:I.back)??"off";E(),a(_)},Z=_=>{W(),j.current(`The preview could not be captured (${_ instanceof Error?_.message:String(_)}). Try again.`)};return{mode:i,mounted:l,picture:u,working:g,open:H,close:s.useCallback(()=>{S.current=null,b(!1),a("off")},[]),pick:()=>{var te;const _=((te=S.current)==null?void 0:te.back)??(i==="open"?"open":"off");E();const I={run:++d.current,shot:n(),back:_};S.current=I,a("pick"),I.shot.catch(re=>{var M;((M=S.current)==null?void 0:M.run)===I.run&&Z(re)})},take:async _=>{var te,re;const I=S.current;if(I){b(!0);try{const M=await ud(await I.shot,_);if(((te=S.current)==null?void 0:te.run)!==I.run)return;f(M),H()}catch(M){((re=S.current)==null?void 0:re.run)===I.run&&Z(M)}}},cancel:W,placed:()=>f(null),load:async()=>{k.current=!1;try{return await Jc(m.current)}catch(_){k.current=!0,j.current(`What was on the canvas could not be read, so nothing drawn now is kept: ${_ instanceof Error?_.message:String(_)}`);return}},changed:_=>{v.current=_,window.clearTimeout(y.current),y.current=window.setTimeout(()=>void R(),dd)},clear:async()=>{window.clearTimeout(y.current),v.current=null,E(),f(null),c(null),a("off"),await ys(m.current)},moveTo:async _=>{const I=m.current;await R(),m.current=_,await Xc(I,_)}}}const fd=`!function(t,e){"object"==typeof exports&&"undefined"!=typeof module?e(exports):"function"==typeof define&&define.amd?define(["exports"],e):e((t="undefined"!=typeof globalThis?globalThis:t||self).htmlToImage={})}(this,(function(t){"use strict";function e(t,e,n,r){return new(n||(n=Promise))((function(i,o){function u(t){try{a(r.next(t))}catch(t){o(t)}}function c(t){try{a(r.throw(t))}catch(t){o(t)}}function a(t){var e;t.done?i(t.value):(e=t.value,e instanceof n?e:new n((function(t){t(e)}))).then(u,c)}a((r=r.apply(t,e||[])).next())}))}function n(t,e){var n,r,i,o,u={label:0,sent:function(){if(1&i[0])throw i[1];return i[1]},trys:[],ops:[]};return o={next:c(0),throw:c(1),return:c(2)},"function"==typeof Symbol&&(o[Symbol.iterator]=function(){return this}),o;function c(c){return function(a){return function(c){if(n)throw new TypeError("Generator is already executing.");for(;o&&(o=0,c[0]&&(u=0)),u;)try{if(n=1,r&&(i=2&c[0]?r.return:c[0]?r.throw||((i=r.return)&&i.call(r),0):r.next)&&!(i=i.call(r,c[1])).done)return i;switch(r=0,i&&(c=[2&c[0],i.value]),c[0]){case 0:case 1:i=c;break;case 4:return u.label++,{value:c[1],done:!1};case 5:u.label++,r=c[1],c=[0];continue;case 7:c=u.ops.pop(),u.trys.pop();continue;default:if(!(i=u.trys,(i=i.length>0&&i[i.length-1])||6!==c[0]&&2!==c[0])){u=0;continue}if(3===c[0]&&(!i||c[1]>i[0]&&c[1]<i[3])){u.label=c[1];break}if(6===c[0]&&u.label<i[1]){u.label=i[1],i=c;break}if(i&&u.label<i[2]){u.label=i[2],u.ops.push(c);break}i[2]&&u.ops.pop(),u.trys.pop();continue}c=e.call(t,u)}catch(t){c=[6,t],r=0}finally{n=i=0}if(5&c[0])throw c[1];return{value:c[0]?c[1]:void 0,done:!0}}([c,a])}}}var r,i=(r=0,function(){return r+=1,"u".concat("0000".concat((Math.random()*Math.pow(36,4)<<0).toString(36)).slice(-4)).concat(r)});function o(t){for(var e=[],n=0,r=t.length;n<r;n++)e.push(t[n]);return e}var u=null;function c(t){return void 0===t&&(t={}),u||(u=t.includeStyleProperties?t.includeStyleProperties:o(window.getComputedStyle(document.documentElement)))}function a(t,e){var n=(t.ownerDocument.defaultView||window).getComputedStyle(t).getPropertyValue(e);return n?parseFloat(n.replace("px","")):0}function s(t,e){void 0===e&&(e={});var n,r,i,o=e.width||(r=a(n=t,"border-left-width"),i=a(n,"border-right-width"),n.clientWidth+r+i),u=e.height||function(t){var e=a(t,"border-top-width"),n=a(t,"border-bottom-width");return t.clientHeight+e+n}(t);return{width:o,height:u}}var l=16384;function f(t,e){return void 0===e&&(e={}),t.toBlob?new Promise((function(n){t.toBlob(n,e.type?e.type:"image/png",e.quality?e.quality:1)})):new Promise((function(n){for(var r=window.atob(t.toDataURL(e.type?e.type:void 0,e.quality?e.quality:void 0).split(",")[1]),i=r.length,o=new Uint8Array(i),u=0;u<i;u+=1)o[u]=r.charCodeAt(u);n(new Blob([o],{type:e.type?e.type:"image/png"}))}))}function h(t){return new Promise((function(e,n){var r=new Image;r.onload=function(){r.decode().then((function(){requestAnimationFrame((function(){return e(r)}))}))},r.onerror=n,r.crossOrigin="anonymous",r.decoding="async",r.src=t}))}function d(t){return e(this,void 0,void 0,(function(){return n(this,(function(e){return[2,Promise.resolve().then((function(){return(new XMLSerializer).serializeToString(t)})).then(encodeURIComponent).then((function(t){return"data:image/svg+xml;charset=utf-8,".concat(t)}))]}))}))}function v(t,r,i){return e(this,void 0,void 0,(function(){var e,o,u;return n(this,(function(n){return e="http://www.w3.org/2000/svg",o=document.createElementNS(e,"svg"),u=document.createElementNS(e,"foreignObject"),o.setAttribute("width","".concat(r)),o.setAttribute("height","".concat(i)),o.setAttribute("viewBox","0 0 ".concat(r," ").concat(i)),u.setAttribute("width","100%"),u.setAttribute("height","100%"),u.setAttribute("x","0"),u.setAttribute("y","0"),u.setAttribute("externalResourcesRequired","true"),o.appendChild(u),u.appendChild(t),[2,d(o)]}))}))}var p=function(t,e){if(t instanceof e)return!0;var n=Object.getPrototypeOf(t);return null!==n&&(n.constructor.name===e.name||p(n,e))};function g(t,e,n,r){var i=".".concat(t,":").concat(e),o=n.cssText?function(t){var e=t.getPropertyValue("content");return"".concat(t.cssText," content: '").concat(e.replace(/'|"/g,""),"';")}(n):function(t,e){return c(e).map((function(e){var n=t.getPropertyValue(e),r=t.getPropertyPriority(e);return"".concat(e,": ").concat(n).concat(r?" !important":"",";")})).join(" ")}(n,r);return document.createTextNode("".concat(i,"{").concat(o,"}"))}function m(t,e,n,r){var o=window.getComputedStyle(t,n),u=o.getPropertyValue("content");if(""!==u&&"none"!==u){var c=i();try{e.className="".concat(e.className," ").concat(c)}catch(t){return}var a=document.createElement("style");a.appendChild(g(c,n,o,r)),e.appendChild(a)}}var w="application/font-woff",y="image/jpeg",b={woff:w,woff2:w,ttf:"application/font-truetype",eot:"application/vnd.ms-fontobject",png:"image/png",jpg:y,jpeg:y,gif:"image/gif",tiff:"image/tiff",svg:"image/svg+xml",webp:"image/webp"};function S(t){var e=function(t){var e=/\\.([^./]*?)$/g.exec(t);return e?e[1]:""}(t).toLowerCase();return b[e]||""}function E(t){return-1!==t.search(/^(data:)/)}function x(t,e){return"data:".concat(e,";base64,").concat(t)}function C(t,r,i){return e(this,void 0,void 0,(function(){var e,o;return n(this,(function(n){switch(n.label){case 0:return[4,fetch(t,r)];case 1:if(404===(e=n.sent()).status)throw new Error('Resource "'.concat(e.url,'" not found'));return[4,e.blob()];case 2:return o=n.sent(),[2,new Promise((function(t,n){var r=new FileReader;r.onerror=n,r.onloadend=function(){try{t(i({res:e,result:r.result}))}catch(t){n(t)}},r.readAsDataURL(o)}))]}}))}))}var P={};function R(t,r,i){return e(this,void 0,void 0,(function(){var e,o,u,c,a;return n(this,(function(n){switch(n.label){case 0:if(e=function(t,e,n){var r=t.replace(/\\?.*/,"");return n&&(r=t),/ttf|otf|eot|woff2?/i.test(r)&&(r=r.replace(/.*\\//,"")),e?"[".concat(e,"]").concat(r):r}(t,r,i.includeQueryParams),null!=P[e])return[2,P[e]];i.cacheBust&&(t+=(/\\?/.test(t)?"&":"?")+(new Date).getTime()),n.label=1;case 1:return n.trys.push([1,3,,4]),[4,C(t,i.fetchRequestInit,(function(t){var e=t.res,n=t.result;return r||(r=e.headers.get("Content-Type")||""),function(t){return t.split(/,/)[1]}(n)}))];case 2:return u=n.sent(),o=x(u,r),[3,4];case 3:return c=n.sent(),o=i.imagePlaceholder||"",a="Failed to fetch resource: ".concat(t),c&&(a="string"==typeof c?c:c.message),a&&console.warn(a),[3,4];case 4:return P[e]=o,[2,o]}}))}))}function T(t){return e(this,void 0,void 0,(function(){var e;return n(this,(function(n){return"data:,"===(e=t.toDataURL())?[2,t.cloneNode(!1)]:[2,h(e)]}))}))}function A(t,r){return e(this,void 0,void 0,(function(){var e,i,o,u;return n(this,(function(n){switch(n.label){case 0:return t.currentSrc?(e=document.createElement("canvas"),i=e.getContext("2d"),e.width=t.clientWidth,e.height=t.clientHeight,null==i||i.drawImage(t,0,0,e.width,e.height),[2,h(e.toDataURL())]):(o=t.poster,u=S(o),[4,R(o,u,r)]);case 1:return[2,h(n.sent())]}}))}))}function k(t,r){var i;return e(this,void 0,void 0,(function(){return n(this,(function(e){switch(e.label){case 0:return e.trys.push([0,3,,4]),(null===(i=null==t?void 0:t.contentDocument)||void 0===i?void 0:i.body)?[4,I(t.contentDocument.body,r,!0)]:[3,2];case 1:return[2,e.sent()];case 2:return[3,4];case 3:return e.sent(),[3,4];case 4:return[2,t.cloneNode(!1)]}}))}))}var L=function(t){return null!=t.tagName&&"SVG"===t.tagName.toUpperCase()};function N(t,e,n){return p(e,Element)&&(function(t,e,n){var r=e.style;if(r){var i=window.getComputedStyle(t);i.cssText?(r.cssText=i.cssText,r.transformOrigin=i.transformOrigin):c(n).forEach((function(n){var o=i.getPropertyValue(n);if("font-size"===n&&o.endsWith("px")){var u=Math.floor(parseFloat(o.substring(0,o.length-2)))-.1;o="".concat(u,"px")}p(t,HTMLIFrameElement)&&"display"===n&&"inline"===o&&(o="block"),"d"===n&&e.getAttribute("d")&&(o="path(".concat(e.getAttribute("d"),")")),r.setProperty(n,o,i.getPropertyPriority(n))}))}}(t,e,n),function(t,e,n){m(t,e,":before",n),m(t,e,":after",n)}(t,e,n),function(t,e){p(t,HTMLTextAreaElement)&&(e.innerHTML=t.value),p(t,HTMLInputElement)&&e.setAttribute("value",t.value)}(t,e),function(t,e){if(p(t,HTMLSelectElement)){var n=e,r=Array.from(n.children).find((function(e){return t.value===e.getAttribute("value")}));r&&r.setAttribute("selected","")}}(t,e)),e}function I(t,r,i){return e(this,void 0,void 0,(function(){return n(this,(function(u){return i||!r.filter||r.filter(t)?[2,Promise.resolve(t).then((function(t){return function(t,r){return e(this,void 0,void 0,(function(){return n(this,(function(e){return p(t,HTMLCanvasElement)?[2,T(t)]:p(t,HTMLVideoElement)?[2,A(t,r)]:p(t,HTMLIFrameElement)?[2,k(t,r)]:[2,t.cloneNode(L(t))]}))}))}(t,r)})).then((function(i){return function(t,r,i){var u,c;return e(this,void 0,void 0,(function(){var e;return n(this,(function(n){switch(n.label){case 0:return L(r)?[2,r]:(e=[],0===(e=null!=(a=t).tagName&&"SLOT"===a.tagName.toUpperCase()&&t.assignedNodes?o(t.assignedNodes()):p(t,HTMLIFrameElement)&&(null===(u=t.contentDocument)||void 0===u?void 0:u.body)?o(t.contentDocument.body.childNodes):o((null!==(c=t.shadowRoot)&&void 0!==c?c:t).childNodes)).length||p(t,HTMLVideoElement)?[2,r]:[4,e.reduce((function(t,e){return t.then((function(){return I(e,i)})).then((function(t){t&&r.appendChild(t)}))}),Promise.resolve())]);case 1:return n.sent(),[2,r]}var a}))}))}(t,i,r)})).then((function(e){return N(t,e,r)})).then((function(t){return function(t,r){return e(this,void 0,void 0,(function(){var e,i,o,u,c,a,s,l,f,h,d,v,p;return n(this,(function(n){switch(n.label){case 0:if(0===(e=t.querySelectorAll?t.querySelectorAll("use"):[]).length)return[2,t];i={},p=0,n.label=1;case 1:return p<e.length?(o=e[p],(u=o.getAttribute("xlink:href"))?(c=t.querySelector(u),a=document.querySelector(u),c||!a||i[u]?[3,3]:(s=i,l=u,[4,I(a,r,!0)])):[3,3]):[3,4];case 2:s[l]=n.sent(),n.label=3;case 3:return p++,[3,1];case 4:if((f=Object.values(i)).length){for(h="http://www.w3.org/1999/xhtml",(d=document.createElementNS(h,"svg")).setAttribute("xmlns",h),d.style.position="absolute",d.style.width="0",d.style.height="0",d.style.overflow="hidden",d.style.display="none",v=document.createElementNS(h,"defs"),d.appendChild(v),p=0;p<f.length;p++)v.appendChild(f[p]);t.appendChild(d)}return[2,t]}}))}))}(t,r)}))]:[2,null]}))}))}var D=/url\\((['"]?)([^'"]+?)\\1\\)/g,H=/url\\([^)]+\\)\\s*format\\((["']?)([^"']+)\\1\\)/g,M=/src:\\s*(?:url\\([^)]+\\)\\s*format\\([^)]+\\)[,;]\\s*)+/g;function F(t,r,i,o,u){return e(this,void 0,void 0,(function(){var e,c,a,s;return n(this,(function(n){switch(n.label){case 0:return n.trys.push([0,5,,6]),e=i?function(t,e){if(t.match(/^[a-z]+:\\/\\//i))return t;if(t.match(/^\\/\\//))return window.location.protocol+t;if(t.match(/^[a-z]+:/i))return t;var n=document.implementation.createHTMLDocument(),r=n.createElement("base"),i=n.createElement("a");return n.head.appendChild(r),n.body.appendChild(i),e&&(r.href=e),i.href=t,i.href}(r,i):r,c=S(r),a=void 0,u?[4,u(e)]:[3,2];case 1:return s=n.sent(),a=x(s,c),[3,4];case 2:return[4,R(e,c,o)];case 3:a=n.sent(),n.label=4;case 4:return[2,t.replace((l=r,f=l.replace(/([.*+?^\${}()|\\[\\]\\/\\\\])/g,"\\\\$1"),new RegExp("(url\\\\(['\\"]?)(".concat(f,")(['\\"]?\\\\))"),"g")),"$1".concat(a,"$3"))];case 5:return n.sent(),[3,6];case 6:return[2,t]}var l,f}))}))}function V(t){return-1!==t.search(D)}function q(t,r,i){return e(this,void 0,void 0,(function(){var e,o;return n(this,(function(n){return V(t)?(e=function(t,e){var n=e.preferredFontFormat;return n?t.replace(M,(function(t){for(;;){var e=H.exec(t)||[],r=e[0],i=e[2];if(!i)return"";if(i===n)return"src: ".concat(r,";")}})):t}(t,i),o=function(t){var e=[];return t.replace(D,(function(t,n,r){return e.push(r),t})),e.filter((function(t){return!E(t)}))}(e),[2,o.reduce((function(t,e){return t.then((function(t){return F(t,e,r,i)}))}),Promise.resolve(e))]):[2,t]}))}))}function U(t,r,i){var o;return e(this,void 0,void 0,(function(){var e,u;return n(this,(function(n){switch(n.label){case 0:return(e=null===(o=r.style)||void 0===o?void 0:o.getPropertyValue(t))?[4,q(e,null,i)]:[3,2];case 1:return u=n.sent(),r.style.setProperty(t,u,r.style.getPropertyPriority(t)),[2,!0];case 2:return[2,!1]}}))}))}function j(t,r){return e(this,void 0,void 0,(function(){var e,i;return n(this,(function(n){switch(n.label){case 0:return[4,U("background",t,r)];case 1:return n.sent()?[3,3]:[4,U("background-image",t,r)];case 2:n.sent(),n.label=3;case 3:return[4,U("mask",t,r)];case 4:return(i=n.sent())?[3,6]:[4,U("-webkit-mask",t,r)];case 5:i=n.sent(),n.label=6;case 6:return(e=i)?[3,8]:[4,U("mask-image",t,r)];case 7:e=n.sent(),n.label=8;case 8:return e?[3,10]:[4,U("-webkit-mask-image",t,r)];case 9:n.sent(),n.label=10;case 10:return[2]}}))}))}function O(t,r){return e(this,void 0,void 0,(function(){var e,i,o;return n(this,(function(n){switch(n.label){case 0:return(e=p(t,HTMLImageElement))&&!E(t.src)||p(t,SVGImageElement)&&!E(t.href.baseVal)?[4,R(i=e?t.src:t.href.baseVal,S(i),r)]:[2];case 1:return o=n.sent(),[4,new Promise((function(n,i){t.onload=n,t.onerror=r.onImageErrorHandler?function(){for(var t=[],e=0;e<arguments.length;e++)t[e]=arguments[e];try{n(r.onImageErrorHandler.apply(r,t))}catch(t){i(t)}}:i;var u=t;u.decode&&(u.decode=n),"lazy"===u.loading&&(u.loading="eager"),e?(t.srcset="",t.src=o):t.href.baseVal=o}))];case 2:return n.sent(),[2]}}))}))}function B(t,r){return e(this,void 0,void 0,(function(){var e,i;return n(this,(function(n){switch(n.label){case 0:return e=o(t.childNodes),i=e.map((function(t){return z(t,r)})),[4,Promise.all(i).then((function(){return t}))];case 1:return n.sent(),[2]}}))}))}function z(t,r){return e(this,void 0,void 0,(function(){return n(this,(function(e){switch(e.label){case 0:return p(t,Element)?[4,j(t,r)]:[3,4];case 1:return e.sent(),[4,O(t,r)];case 2:return e.sent(),[4,B(t,r)];case 3:e.sent(),e.label=4;case 4:return[2]}}))}))}var W={};function $(t){return e(this,void 0,void 0,(function(){var e,r;return n(this,(function(n){switch(n.label){case 0:return null!=(e=W[t])?[2,e]:[4,fetch(t)];case 1:return[4,n.sent().text()];case 2:return r=n.sent(),e={url:t,cssText:r},W[t]=e,[2,e]}}))}))}function G(t,r){return e(this,void 0,void 0,(function(){var i,o,u,c,a=this;return n(this,(function(s){return i=t.cssText,o=/url\\(["']?([^"')]+)["']?\\)/g,u=i.match(/url\\([^)]+\\)/g)||[],c=u.map((function(u){return e(a,void 0,void 0,(function(){var e;return n(this,(function(n){return(e=u.replace(o,"$1")).startsWith("https://")||(e=new URL(e,t.url).href),[2,C(e,r.fetchRequestInit,(function(t){var e=t.result;return i=i.replace(u,"url(".concat(e,")")),[u,e]}))]}))}))})),[2,Promise.all(c).then((function(){return i}))]}))}))}function _(t){if(null==t)return[];for(var e=[],n=t.replace(/(\\/\\*[\\s\\S]*?\\*\\/)/gi,""),r=new RegExp("((@.*?keyframes [\\\\s\\\\S]*?){([\\\\s\\\\S]*?}\\\\s*?)})","gi");;){if(null===(u=r.exec(n)))break;e.push(u[0])}n=n.replace(r,"");for(var i=/@import[\\s\\S]*?url\\([^)]*\\)[\\s\\S]*?;/gi,o=new RegExp("((\\\\s*?(?:\\\\/\\\\*[\\\\s\\\\S]*?\\\\*\\\\/)?\\\\s*?@media[\\\\s\\\\S]*?){([\\\\s\\\\S]*?)}\\\\s*?})|(([\\\\s\\\\S]*?){([\\\\s\\\\S]*?)})","gi");;){var u;if(null===(u=i.exec(n))){if(null===(u=o.exec(n)))break;i.lastIndex=o.lastIndex}else o.lastIndex=i.lastIndex;e.push(u[0])}return e}function J(t,r){return e(this,void 0,void 0,(function(){var e,i;return n(this,(function(n){return e=[],i=[],t.forEach((function(e){if("cssRules"in e)try{o(e.cssRules||[]).forEach((function(t,n){if(t.type===CSSRule.IMPORT_RULE){var o=n+1,u=$(t.href).then((function(t){return G(t,r)})).then((function(t){return _(t).forEach((function(t){try{e.insertRule(t,t.startsWith("@import")?o+=1:e.cssRules.length)}catch(e){console.error("Error inserting rule from remote css",{rule:t,error:e})}}))})).catch((function(t){console.error("Error loading remote css",t.toString())}));i.push(u)}}))}catch(o){var n=t.find((function(t){return null==t.href}))||document.styleSheets[0];null!=e.href&&i.push($(e.href).then((function(t){return G(t,r)})).then((function(t){return _(t).forEach((function(t){n.insertRule(t,n.cssRules.length)}))})).catch((function(t){console.error("Error loading remote stylesheet",t)}))),console.error("Error inlining remote css file",o)}})),[2,Promise.all(i).then((function(){return t.forEach((function(t){if("cssRules"in t)try{o(t.cssRules||[]).forEach((function(t){e.push(t)}))}catch(e){console.error("Error while reading CSS rules from ".concat(t.href),e)}})),e}))]}))}))}function Q(t){return t.filter((function(t){return t.type===CSSRule.FONT_FACE_RULE})).filter((function(t){return V(t.style.getPropertyValue("src"))}))}function X(t,r){return e(this,void 0,void 0,(function(){return n(this,(function(e){switch(e.label){case 0:if(null==t.ownerDocument)throw new Error("Provided element is not within a Document");return[4,J(o(t.ownerDocument.styleSheets),r)];case 1:return[2,Q(e.sent())]}}))}))}function K(t){return t.trim().replace(/["']/g,"")}function Y(t,r){return e(this,void 0,void 0,(function(){var e,i;return n(this,(function(n){switch(n.label){case 0:return[4,X(t,r)];case 1:return e=n.sent(),i=function(t){var e=new Set;return function t(n){(n.style.fontFamily||getComputedStyle(n).fontFamily).split(",").forEach((function(t){e.add(K(t))})),Array.from(n.children).forEach((function(e){e instanceof HTMLElement&&t(e)}))}(t),e}(t),[4,Promise.all(e.filter((function(t){return i.has(K(t.style.fontFamily))})).map((function(t){var e=t.parentStyleSheet?t.parentStyleSheet.href:null;return q(t.cssText,e,r)})))];case 2:return[2,n.sent().join("\\n")]}}))}))}function Z(t,r){return e(this,void 0,void 0,(function(){var e,i,o,u,c;return n(this,(function(n){switch(n.label){case 0:return null==r.fontEmbedCSS?[3,1]:(i=r.fontEmbedCSS,[3,5]);case 1:return r.skipFonts?(o=null,[3,4]):[3,2];case 2:return[4,Y(t,r)];case 3:o=n.sent(),n.label=4;case 4:i=o,n.label=5;case 5:return(e=i)&&(u=document.createElement("style"),c=document.createTextNode(e),u.appendChild(c),t.firstChild?t.insertBefore(u,t.firstChild):t.appendChild(u)),[2]}}))}))}function tt(t,r){return void 0===r&&(r={}),e(this,void 0,void 0,(function(){var e,i,o,u;return n(this,(function(n){switch(n.label){case 0:return e=s(t,r),i=e.width,o=e.height,[4,I(t,r,!0)];case 1:return[4,Z(u=n.sent(),r)];case 2:return n.sent(),[4,z(u,r)];case 3:return n.sent(),function(t,e){var n=t.style;e.backgroundColor&&(n.backgroundColor=e.backgroundColor),e.width&&(n.width="".concat(e.width,"px")),e.height&&(n.height="".concat(e.height,"px"));var r=e.style;null!=r&&Object.keys(r).forEach((function(t){n[t]=r[t]}))}(u,r),[4,v(u,i,o)];case 4:return[2,n.sent()]}}))}))}function et(t,r){return void 0===r&&(r={}),e(this,void 0,void 0,(function(){var e,i,o,u,c,a,f,d,v;return n(this,(function(n){switch(n.label){case 0:return e=s(t,r),i=e.width,o=e.height,[4,tt(t,r)];case 1:return[4,h(n.sent())];case 2:return u=n.sent(),c=document.createElement("canvas"),a=c.getContext("2d"),f=r.pixelRatio||function(){var t,e;try{e=process}catch(t){}var n=e&&e.env?e.env.devicePixelRatio:null;return n&&(t=parseInt(n,10),Number.isNaN(t)&&(t=1)),t||window.devicePixelRatio||1}(),d=r.canvasWidth||i,v=r.canvasHeight||o,c.width=d*f,c.height=v*f,r.skipAutoScale||function(t){(t.width>l||t.height>l)&&(t.width>l&&t.height>l?t.width>t.height?(t.height*=l/t.width,t.width=l):(t.width*=l/t.height,t.height=l):t.width>l?(t.height*=l/t.width,t.width=l):(t.width*=l/t.height,t.height=l))}(c),c.style.width="".concat(d),c.style.height="".concat(v),r.backgroundColor&&(a.fillStyle=r.backgroundColor,a.fillRect(0,0,c.width,c.height)),a.drawImage(u,0,0,c.width,c.height),[2,c]}}))}))}t.getFontEmbedCSS=function(t,r){return void 0===r&&(r={}),e(this,void 0,void 0,(function(){return n(this,(function(e){return[2,Y(t,r)]}))}))},t.toBlob=function(t,r){return void 0===r&&(r={}),e(this,void 0,void 0,(function(){return n(this,(function(e){switch(e.label){case 0:return[4,et(t,r)];case 1:return[4,f(e.sent())];case 2:return[2,e.sent()]}}))}))},t.toCanvas=et,t.toJpeg=function(t,r){return void 0===r&&(r={}),e(this,void 0,void 0,(function(){return n(this,(function(e){switch(e.label){case 0:return[4,et(t,r)];case 1:return[2,e.sent().toDataURL("image/jpeg",r.quality||1)]}}))}))},t.toPixelData=function(t,r){return void 0===r&&(r={}),e(this,void 0,void 0,(function(){var e,i,o,u;return n(this,(function(n){switch(n.label){case 0:return e=s(t,r),i=e.width,o=e.height,[4,et(t,r)];case 1:return u=n.sent(),[2,u.getContext("2d").getImageData(0,0,i,o).data]}}))}))},t.toPng=function(t,r){return void 0===r&&(r={}),e(this,void 0,void 0,(function(){return n(this,(function(e){switch(e.label){case 0:return[4,et(t,r)];case 1:return[2,e.sent().toDataURL()]}}))}))},t.toSvg=tt}));
//# sourceMappingURL=html-to-image.js.map
`,pd=`/**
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
`,md=`/*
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
`,gd=`/**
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
`,wd=`<script>(function(){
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
})();<\/script>`,vd=`<script>(function(){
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
})();<\/script>`,Os=1e3;function bd(e,n){const r=typeof e.ts=="number"&&Number.isFinite(new Date(e.ts).getTime())?e.ts:Date.now();return r<n?null:{level:e.level==="info"||e.level==="warn"||e.level==="error"?e.level:"log",text:typeof e.text=="string"?e.text.slice(0,Os):"",ts:r}}const xd=`<script>(function(){
function send(level,text){
  try{parent.postMessage({type:'aero-console',level:level,text:String(text).slice(0,${Os}),ts:Date.now()},'*');}catch(e){}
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
})();<\/script>`;function yd(e,n,r,i){return`<script>window.__AeroPreviewConfig=${JSON.stringify({origin:e,relay:n,token:r,replyTag:i}).replace(/</g,"\\u003c")};<\/script><script>${md.replace(/<\/script/gi,"<\\/script")}<\/script>`}const Rr="/* webmcp-standin:start */",kd="/* webmcp-standin:end */";function Sd(e){const n=e.indexOf(Rr),r=e.indexOf(kd);if(n<0||r<n||e.indexOf(Rr,n+1)>=0)throw new Error("aero-ai.js must hold exactly one webmcp-standin:start … end block");return e.slice(n+Rr.length,r)}const Ed=`<script>(function(){
`+Sd(gd).replace(/<\/script/gi,"<\\/script")+`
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
})();<\/script>`,Td="p(t,HTMLCanvasElement)?[2,T(t)]:p(t,HTMLVideoElement)?[2,A(t,r)]:",jd="p(t,HTMLCanvasElement)||p(t,HTMLVideoElement)?[2,aeroStill(t)]:",Ad=`<script>(function(){
var module={exports:{}};var exports=module.exports;
`+fd.replace(/<\/script/gi,"<\\/script").replace(Td,jd)+`
var h2i=module.exports;
// What stands for a canvas or a video in the picture: an img of what it shows.
// html-to-image's own code for this (H2I_STILLS) failed the whole capture over
// one element it could not read: a video with nothing in it yet, one whose
// poster does not load, and a canvas or video holding another site's picture.
// Here such an element is blank and the rest of the page is drawn. Nothing is
// waited for: only the address is written into the picture, and html-to-image
// fetches a poster as it does any other image.
var BLANK_PIXEL='data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
function aeroStill(el){
  var img=new Image(),from=el,url='data:,';
  // Until it is played or moved along, the browser shows the poster.
  if(el.localName==='video'&&el.poster&&!el.played.length&&!el.currentTime){img.src=el.poster;return img;}
  try{
    if(el.localName==='video'){
      // At the clip's own size: the img takes the video's computed style,
      // object-fit included, so it is fitted as the video is. With no frame
      // yet, nothing is drawn.
      from=document.createElement('canvas');
      from.width=el.videoWidth;from.height=el.videoHeight;
      from.getContext('2d').drawImage(el,0,0);
    }
    url=from.toDataURL();
  }catch(e){
    // Refused where another site's picture is in it, or a clip cannot be drawn.
    // Marked, so that the note can say it was the capture.
    img.setAttribute('data-aero-unread','1');
  }
  // 'data:,' is what a canvas of no size gives.
  img.src=url==='data:,'?BLANK_PIXEL:url;
  return img;
}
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
  var failedImages=0,unread=0;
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
    unread=svg.querySelectorAll('[data-aero-unread]').length;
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
  var notes=[];
  if(failedImages>0)notes.push(failedImages+' image(s) on the page (an <img>, or the poster of a <video>) failed to load into the capture and appear blank (broken URL, or a host that does not send CORS headers). CSS background images can fail the same way without being counted. This is a capture limit, not a page bug.');
  if(unread>0)notes.push(unread+' canvas or video element(s) could not be read and appear blank, most likely because they hold a picture from another site, which a page may show but not read. This is a capture limit, not a page bug.');
  if(notes.length)res.note=notes.join(' ');
  return res;
};
})();<\/script>`,Cd="<script>"+pd+`
`+Ml+`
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
})();<\/script>`;function Ja(e,n){const r=(n==null?void 0:n.origin)??(typeof location>"u"?void 0:location.origin);r&&(e=Qc(e,r));const i=xd+wd+Ed+yd(r??"",(n==null?void 0:n.relay)===!0,(n==null?void 0:n.relayToken)??"",(n==null?void 0:n.replyTag)??"")+vd+(n!=null&&n.screenshot?Ad:"")+Cd,a=e.match(/<head[^>]*>/i);if(!a)return i+e;const l=a.index+a[0].length;return e.slice(0,l)+i+e.slice(l)}const Nd="aero-preview-fetch",Rd="aero-preview-fetch-reply",Pd="aero-preview-bye",_d="aero-preview-db",Md="aero-preview-rows",Od="aero-preview-rows-held",Ls=40;function Ld(e,n,r){if(typeof n!="string"||!n.startsWith("/")||n.startsWith("//"))return null;let i;try{i=new URL(n,r)}catch{return null}if(i.origin!==r)return null;const a=i.pathname;return e==="GET"&&a==="/api/app-ai/models"||e==="POST"&&a==="/api/app-ai/v1internal:streamGenerateContent"||e==="POST"&&a==="/api/app-ai/decide"?i.href:null}function Id(e,n,r){const i=e;if((i==null?void 0:i.type)!==Pd)return!1;if(i.token!==n)return!0;const a=String(i.doc??"");for(const[l,c]of r)c===a&&(l.abort(),r.delete(l));return!0}function Dd(){let e=null;return(n,r)=>{const i=n;return(i==null?void 0:i.type)!==Md||i.token!==r?null:i.tables&&typeof i.tables=="object"?(e={token:r,tables:i.tables},null):(e==null?void 0:e.token)===r?e.tables:{}}}function Fd(e=Ls){const n=[];return r=>{for(;n.length>0&&r-n[0]>=6e4;)n.shift();return n.length>=e?!1:(n.push(r),!0)}}async function $d(e,n,r){const i=b=>{try{e.postMessage({type:Rd,id:n.id,tag:r.replyTag,...b},"*")}catch{}},a=(b,m)=>{i({head:{status:b,statusText:"",contentType:"application/json"}}),i({chunk:JSON.stringify({error:m,from:"builder-preview"})}),i({done:!0})},l=String(n.method||"GET").toUpperCase();if(n.body!==void 0&&typeof n.body!="string")return a(400,"The Builder preview sends a request body only as a string of JSON.");const c=Ld(l,n.path,r.origin);if(!c)return a(403,`The Builder preview sends only AeroAI's own requests to Aero, and ${l} ${String(n.path).slice(0,80)} is not one.`);if(!r.allow(Date.now()))return a(429,`The Builder preview sends at most ${Ls} AeroAI requests a minute. Is the page calling AI on every load, or in a loop?`);let u;try{u=await(r.fetchImpl??fetch)(c,{method:l,credentials:"same-origin",headers:l==="POST"&&n.body!==void 0?{Accept:"application/json","Content-Type":"application/json"}:{Accept:"application/json"},body:l==="POST"?n.body:void 0,signal:r.signal})}catch(b){return i({error:b instanceof Error?b.message:String(b)})}if(i({head:{status:u.status,statusText:u.statusText,contentType:u.headers.get("content-type")??""}}),!u.body)return i({done:!0});const f=u.body.getReader(),g=new TextDecoder;try{for(;;){const{done:m,value:d}=await f.read();if(m)break;const v=g.decode(d,{stream:!0});v&&i({chunk:v})}const b=g.decode();b&&i({chunk:b}),i({done:!0})}catch(b){f.cancel().catch(()=>{}),i({error:b instanceof Error?b.message:String(b)})}}var Hd=Object.defineProperty,Qr=(e,n)=>Hd(e,"name",{value:n,configurable:!0});function Ur(e,n){if(typeof e=="function")return e(n);e!=null&&(e.current=n)}Qr(Ur,"setRef");function Is(...e){return n=>{let r=!1;const i=e.map(a=>{const l=Ur(a,n);return!r&&typeof l=="function"&&(r=!0),l});if(r)return()=>{for(let a=0;a<i.length;a++){const l=i[a];typeof l=="function"?l():Ur(e[a],null)}}}}Qr(Is,"composeRefs");function Zr(...e){return s.useCallback(Is(...e),e)}Qr(Zr,"useComposedRefs");var Bd=Object.defineProperty,de=(e,n)=>Bd(e,"name",{value:n,configurable:!0});function Ud(e,n){const r=s.createContext(n);r.displayName=e+"Context";const i=de(l=>{const{children:c,...u}=l,f=s.useMemo(()=>u,Object.values(u));return t.jsx(r.Provider,{value:f,children:c})},"Provider");i.displayName=e+"Provider";function a(l,c={}){const{optional:u=!1}=c,f=s.useContext(r);if(f)return f;if(n!==void 0)return n;if(!u)throw new Error(`\`${l}\` must be used within \`${e}\``)}return de(a,"useContext"),[i,a]}de(Ud,"createContext");function Ds(e,n=[]){let r=[];function i(l,c){const u=s.createContext(c);u.displayName=l+"Context";const f=r.length;r=[...r,c];const g=de(m=>{var j;const{scope:d,children:v,...y}=m,k=((j=d==null?void 0:d[e])==null?void 0:j[f])||u,S=s.useMemo(()=>y,Object.values(y));return t.jsx(k.Provider,{value:S,children:v})},"Provider");g.displayName=l+"Provider";function b(m,d,v={}){var j;const{optional:y=!1}=v,k=((j=d==null?void 0:d[e])==null?void 0:j[f])||u,S=s.useContext(k);if(S)return S;if(c!==void 0)return c;if(!y)throw new Error(`\`${m}\` must be used within \`${l}\``)}return de(b,"useContext"),[g,b]}de(i,"createContext");const a=de(()=>{const l=r.map(c=>s.createContext(c));return de(function(u){const f=(u==null?void 0:u[e])||l;return s.useMemo(()=>({[`__scope${e}`]:{...u,[e]:f}}),[u,f])},"useScope")},"createScope");return a.scopeName=e,[i,Fs(a,...n)]}de(Ds,"createContextScope");function Fs(...e){const n=e[0];if(e.length===1)return n;const r=de(()=>{const i=e.map(a=>({useScope:a(),scopeName:a.scopeName}));return de(function(l){const c=i.reduce((u,{useScope:f,scopeName:g})=>{const m=f(l)[`__scope${g}`];return{...u,...m}},{});return s.useMemo(()=>({[`__scope${n.scopeName}`]:c}),[c])},"useComposedScopes")},"createScope");return r.scopeName=n.scopeName,r}de(Fs,"composeContextScopes");var qd=Object.defineProperty,Wd=(e,n)=>qd(e,"name",{value:n,configurable:!0}),zd=Mn[" useId ".trim().toString()]||(()=>{}),Vd=0;function An(e){const[n,r]=s.useState(zd());return Xr(()=>{e||r(i=>i??String(Vd++))},[e]),e||(n?`radix-${n}`:"")}Wd(An,"useId");var Gd=Object.defineProperty,Yd=(e,n)=>Gd(e,"name",{value:n,configurable:!0}),Kd=["a","button","div","form","h2","h3","img","input","label","li","nav","ol","p","select","span","svg","ul"],Xd=Kd.reduce((e,n)=>{const r=ks(`Primitive.${n}`),i=s.forwardRef((a,l)=>{const{asChild:c,...u}=a,f=c?r:n;return typeof window<"u"&&(window[Symbol.for("radix-ui")]=!0),t.jsx(f,{...u,ref:l})});return i.displayName=`Primitive.${n}`,{...e,[n]:i}},{});function Jd(e,n){e&&zr.flushSync(()=>e.dispatchEvent(n))}Yd(Jd,"dispatchDiscreteCustomEvent");var Qd=Object.defineProperty,Zd=(e,n)=>Qd(e,"name",{value:n,configurable:!0}),Qa=Mn[" useEffectEvent ".trim().toString()],Za=Mn[" useInsertionEffect ".trim().toString()];function $s(e){if(typeof Qa=="function")return Qa(e);const n=s.useRef(()=>{throw new Error("Cannot call an event handler while rendering.")});return typeof Za=="function"?Za(()=>{n.current=e}):Xr(()=>{n.current=e}),s.useMemo(()=>((...r)=>{var i;return(i=n.current)==null?void 0:i.call(n,...r)}),[])}Zd($s,"useEffectEvent");var eh=Object.defineProperty,Ut=(e,n)=>eh(e,"name",{value:n,configurable:!0}),th=Mn[" useInsertionEffect ".trim().toString()]||Xr;function Hs({prop:e,defaultProp:n,onChange:r=Ut(()=>{},"onChange"),caller:i}){const[a,l,c]=Bs({defaultProp:n,onChange:r}),u=e!==void 0,f=u?e:a,g=s.useCallback(b=>{var m;if(u){const d=Us(b)?b(e):b;d!==e&&((m=c.current)==null||m.call(c,d))}else l(b)},[u,e,l,c]);return[f,g]}Ut(Hs,"useControllableState");function Bs({defaultProp:e,onChange:n}){const[r,i]=s.useState(e),a=s.useRef(r),l=s.useRef(n);return th(()=>{l.current=n},[n]),s.useEffect(()=>{var c;a.current!==r&&((c=l.current)==null||c.call(l,r),a.current=r)},[r,a]),[r,i,l]}Ut(Bs,"useUncontrolledState");function Us(e){return typeof e=="function"}Ut(Us,"isFunction");var es=Symbol("RADIX:SYNC_STATE");function nh(e,n,r,i){const{prop:a,defaultProp:l,onChange:c,caller:u}=n,f=a!==void 0,g=$s(c),b=[{...r,state:l}];i&&b.push(i);const[m,d]=s.useReducer((S,j)=>{if(j.type===es)return{...S,state:j.state};const R=e(S,j);return f&&!Object.is(R.state,S.state)&&g(R.state),R},...b),v=m.state,y=s.useRef(v);s.useEffect(()=>{y.current!==v&&(y.current=v,f||g(v))},[v,y,f]);const k=s.useMemo(()=>a!==void 0?{...m,state:a}:m,[m,a]);return s.useEffect(()=>{f&&!Object.is(a,m.state)&&d({type:es,state:a})},[a,m.state,f]),[k,d]}Ut(nh,"useControllableStateReducer");var rh=Object.defineProperty,Oe=(e,n)=>rh(e,"name",{value:n,configurable:!0}),eo="Popover",[qs,Jh]=Ds(eo,[Ss]),to=Ss(),[oh,bt]=qs(eo),ah=Oe(e=>{const{__scopePopover:n,children:r,open:i,defaultOpen:a,onOpenChange:l,modal:c=!1}=e,u=to(n),f=s.useRef(null),[g,b]=s.useState(!1),[m,d]=s.useState(0),[v,y]=s.useState(0),[k,S]=Hs({prop:i,defaultProp:a??!1,onChange:l,caller:eo});return t.jsx(pu,{...u,children:t.jsx(oh,{scope:n,contentId:An(),titleId:An(),descriptionId:An(),titlePresent:m>0,descriptionPresent:v>0,setTitleCount:d,setDescriptionCount:y,triggerRef:f,open:k,onOpenChange:S,onOpenToggle:s.useCallback(()=>S(j=>!j),[S]),hasCustomAnchor:g,onCustomAnchorAdd:s.useCallback(()=>b(!0),[]),onCustomAnchorRemove:s.useCallback(()=>b(!1),[]),modal:c,children:r})})},"Popover"),sh="PopoverTrigger",ih=s.forwardRef(Oe(function(n,r){const{__scopePopover:i,...a}=n,l=bt(sh,i),c=to(i),u=Zr(r,l.triggerRef),f=t.jsx(Xd.button,{type:"button","aria-haspopup":"dialog","aria-expanded":l.open,"aria-controls":l.open?l.contentId:void 0,"data-state":no(l.open),...a,ref:u,onClick:Sn(n.onClick,l.onOpenToggle)});return l.hasCustomAnchor?f:t.jsx(mu,{asChild:!0,...c,children:f})},"PopoverTrigger")),Ws="PopoverPortal",[lh,ch]=qs(Ws,{forceMount:void 0}),uh=Oe(e=>{const{__scopePopover:n,forceMount:r,children:i,container:a}=e,l=bt(Ws,n);return t.jsx(lh,{scope:n,forceMount:r,children:t.jsx(Es,{present:r||l.open,children:t.jsx(gu,{asChild:!0,container:a,children:i})})})},"PopoverPortal"),Bt="PopoverContent",dh=s.forwardRef(Oe(function(n,r){const i=ch(Bt,n.__scopePopover),{forceMount:a=i.forceMount,...l}=n,c=bt(Bt,n.__scopePopover);return t.jsx(Es,{present:a||c.open,children:c.modal?t.jsx(fh,{...l,ref:r}):t.jsx(ph,{...l,ref:r})})},"PopoverContent")),hh=ks("PopoverContent.RemoveScroll"),fh=s.forwardRef(Oe(function(n,r){const i=bt(Bt,n.__scopePopover),a=s.useRef(null),l=Zr(r,a),c=s.useRef(!1);return s.useEffect(()=>{const u=a.current;if(u)return wu(u)},[]),t.jsx(vu,{as:hh,allowPinchZoom:!0,children:t.jsx(zs,{...n,ref:l,trapFocus:i.open,disableOutsidePointerEvents:!0,onCloseAutoFocus:Sn(n.onCloseAutoFocus,u=>{var f;u.preventDefault(),c.current||(f=i.triggerRef.current)==null||f.focus()}),onPointerDownOutside:Sn(n.onPointerDownOutside,u=>{const f=u.detail.originalEvent,g=f.button===0&&f.ctrlKey===!0,b=f.button===2||g;c.current=b},{checkForDefaultPrevented:!1}),onFocusOutside:Sn(n.onFocusOutside,u=>u.preventDefault(),{checkForDefaultPrevented:!1})})})},"PopoverContentModal")),ph=s.forwardRef(Oe(function(n,r){const i=bt(Bt,n.__scopePopover),a=s.useRef(!1),l=s.useRef(!1);return t.jsx(zs,{...n,ref:r,trapFocus:!1,disableOutsidePointerEvents:!1,onCloseAutoFocus:c=>{var u,f;(u=n.onCloseAutoFocus)==null||u.call(n,c),c.defaultPrevented||(a.current||(f=i.triggerRef.current)==null||f.focus(),c.preventDefault()),a.current=!1,l.current=!1},onInteractOutside:c=>{var g,b;(g=n.onInteractOutside)==null||g.call(n,c),c.defaultPrevented||(a.current=!0,c.detail.originalEvent.type==="pointerdown"&&(l.current=!0));const u=c.target;((b=i.triggerRef.current)==null?void 0:b.contains(u))&&c.preventDefault(),c.detail.originalEvent.type==="focusin"&&l.current&&c.preventDefault()}})},"PopoverContentNonModal")),zs=s.forwardRef(Oe(function(n,r){const{__scopePopover:i,trapFocus:a,onOpenAutoFocus:l,onCloseAutoFocus:c,disableOutsidePointerEvents:u,onEscapeKeyDown:f,onPointerDownOutside:g,onFocusOutside:b,onInteractOutside:m,"aria-describedby":d,...v}=n,y=bt(Bt,i),k=to(i);return bu(),t.jsx(xu,{asChild:!0,loop:!0,trapped:a,onMountAutoFocus:l,onUnmountAutoFocus:c,children:t.jsx(yu,{asChild:!0,disableOutsidePointerEvents:u,onInteractOutside:m,onEscapeKeyDown:f,onPointerDownOutside:g,onFocusOutside:b,onDismiss:()=>y.onOpenChange(!1),deferPointerDownOutside:!0,children:t.jsx(ku,{"data-state":no(y.open),role:"dialog",id:y.contentId,"aria-labelledby":y.titlePresent?y.titleId:void 0,"aria-describedby":y.descriptionPresent?Vs(d,y.descriptionId):d,...k,...v,ref:r,style:{...v.style,"--radix-popover-content-transform-origin":"var(--radix-popper-transform-origin)","--radix-popover-content-available-width":"var(--radix-popper-available-width)","--radix-popover-content-available-height":"var(--radix-popper-available-height)","--radix-popover-trigger-width":"var(--radix-popper-anchor-width)","--radix-popover-trigger-height":"var(--radix-popper-anchor-height)"}})})})},"PopoverContentImpl"));function no(e){return e?"open":"closed"}Oe(no,"getState");function Vs(...e){const n=new Set;for(const r of e)if(typeof r=="string")for(const i of String(r).trim().split(/\s+/))i&&n.add(i);return n.size>0?Array.from(n).join(" "):void 0}Oe(Vs,"concatAriaDescribedby");const Pr=[["web_search","Search",Cn],["browse","Browse",el],["screenshot","Screenshot",tl],["preview_control","Preview",nl],["bash","Run code",Nn],[Il,"Code mode",rl],["page_tools","Page tools",ol],["workspace","Folder",al],["database","Database",Wr],["notes","App notes",Rn]],Pe=Kr.find(e=>e.id===$r),kn=Kr.find(e=>e.id===vs),_r="same";function mh(e){const n=as(),[r,i]=s.useState(!1),a=s.useRef(null),[l,c]=s.useState(!1),u=s.useRef(null);s.useEffect(()=>{var g;l||(g=u.current)==null||g.focus()},[l]);const f=t.jsxs(ae,{variant:"ghost",size:"sm","aria-label":"Which tools the agent may use",title:"Which tools the agent may use",className:D(Fr,"relative"),...n?{"aria-haspopup":"dialog","aria-expanded":r,onClick:()=>i(!0)}:{},children:[t.jsx(Vr,{className:"h-3.5 w-3.5"}),e.disabledTools.length>0?t.jsx("span",{className:"absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-status"}):null]});return n?t.jsxs(t.Fragment,{children:[f,r?t.jsxs(ss,{side:"bottom",label:"Tools",onClose:()=>{i(!1),c(!1)},className:l?"h-[85dvh]":void 0,children:[t.jsx("div",{className:l?"hidden":"contents",children:t.jsx(ts,{...e,onPickReviewer:g=>{u.current=g,c(!0)}})}),l?t.jsx(Ol,{title:"Reviewer model",search:"Search models",groups:Ll(e.choice,e.reviewer),picked:e.reviewer,onPick:g=>{e.onReviewerChange(g),c(!1)},backLabel:"Back to tools",onBack:()=>c(!1)}):null]}):null]}):t.jsxs(ah,{open:r,onOpenChange:i,children:[t.jsx(ih,{asChild:!0,children:f}),t.jsx(uh,{children:t.jsx(dh,{ref:a,side:"top",align:"start",sideOffset:4,collisionPadding:8,"aria-label":"Tools",onOpenAutoFocus:g=>{var b;g.preventDefault(),(b=a.current)==null||b.focus()},className:"z-50 flex max-h-[var(--radix-popover-content-available-height)] w-[400px] max-w-[var(--radix-popover-content-available-width)] flex-col overflow-hidden rounded-md border border-border bg-surface shadow-lg focus:outline-none",children:t.jsx(ts,{...e})})})]})}function ts({choice:e,disabledTools:n,onDisabledToolsChange:r,availability:i,mcpRows:a,workspaceSupported:l,reviewer:c,onReviewerChange:u,effort:f,onEffortChange:g,onPickReviewer:b}){const m=is(),[d,v]=s.useState(null),y=s.useId(),k=s.useId(),S=s.useId(),j=p=>!p.some(T=>n.includes(T)),R=(p,T)=>r(T?n.filter(C=>!p.includes(C)):[...new Set([...n,...p])]),E=p=>({onPointerEnter:()=>v(p),onPointerLeave:T=>{T.pointerType==="mouse"&&v(null)},onFocus:()=>v(p),onClickCapture:()=>v(p)}),H=p=>{const T=Hl(p.names,i),C=`${p.label}: ${T??p.hint}`,B=T===null&&j(p.names);return{on:B,reason:T,text:C,props:{type:"button","aria-label":p.label,"aria-pressed":T===null?B:void 0,"aria-disabled":T===null?void 0:!0,"aria-describedby":`${S}-${p.id}`,...E(C),onClick:()=>{T===null&&R(p.names,!B)}}}},W=p=>{const T=Pr.findIndex(([C])=>C===p);return T<0?Pr.length:T},Z=Kr.filter(p=>p!==Pe&&p.parent!==Pe.id&&(p.id!=="workspace"||l)).sort((p,T)=>W(p.id)-W(T.id)).map(p=>({row:p,...H(p)})),_=a.map(p=>({row:p,...H(p)})),I=[...Z,..._].filter(p=>p.on).length,te=j(Pe.names),{model:re,thinking:M}=ws({model:c,effort:f},e.model,e),z=re?e.thinkingOptionsFor(re):[];return t.jsxs(t.Fragment,{children:[t.jsxs("div",{className:"min-h-0 overflow-y-auto p-2 max-md:p-3",children:[t.jsxs("div",{className:"flex items-center justify-between px-1 pb-2",children:[t.jsx("span",{className:"eyebrow",children:"Tools"}),t.jsxs("span",{className:"font-mono text-[11px] text-fg-3",children:[I," on"]})]}),t.jsx("div",{className:"grid grid-cols-5 gap-1 max-md:grid-cols-4 max-md:gap-1.5",children:Z.map(({row:p,on:T,reason:C,text:B,props:V})=>{const[,se,ie]=Pr[W(p.id)]??[p.id,p.label,Vr];return t.jsxs("button",{...V,className:D("relative flex h-[56px] min-w-0 flex-col items-center justify-center gap-1 rounded-md border px-0.5 text-[11px] font-medium leading-tight transition focus-visible:shadow-focus focus-visible:outline-none max-md:h-[64px] max-md:text-[12px]",C!==null?"cursor-default border-dashed border-border-strong text-fg-3 opacity-60":T?"border-border-strong bg-surface text-fg hover:border-ink":"border-transparent bg-surface-muted text-fg-3 hover:border-border-strong"),children:[t.jsx(ie,{className:"h-[16px] w-[16px] max-md:h-[18px] max-md:w-[18px]"}),t.jsx("span",{className:"max-w-full truncate",children:se}),T?t.jsx("span",{className:"absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-status"}):null,t.jsx("span",{id:`${S}-${p.id}`,className:"sr-only",children:B})]},p.id)})}),_.length>0?t.jsxs("div",{className:"flex flex-wrap items-center gap-1 px-1 pt-2",children:[t.jsx("span",{className:"eyebrow mr-1",children:"MCP"}),_.map(({row:p,on:T,reason:C,text:B,props:V})=>t.jsxs("button",{...V,className:D("inline-flex min-w-0 max-w-full items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11.5px] font-medium transition focus-visible:shadow-focus focus-visible:outline-none max-md:py-2 max-md:text-[13px]",C!==null?"cursor-default border-dashed border-border-strong text-fg-3 opacity-60":T?"border-border-strong bg-surface text-fg hover:border-ink":"border-transparent bg-surface-muted text-fg-3 hover:border-border-strong"),children:[t.jsx("span",{className:"truncate",children:p.label}),t.jsx("span",{className:"font-mono text-[10px] text-fg-3",children:p.names.length}),t.jsx("span",{id:`${S}-${p.id}`,className:"sr-only",children:B})]},p.id))]}):null,t.jsxs("div",{className:"mt-2 rounded-md border border-border bg-surface-sunken p-3",children:[t.jsxs("label",{className:"flex cursor-pointer items-center justify-between gap-3 text-[13px] font-medium max-md:min-h-[44px] max-md:text-[15px]",...E(`${Pe.label}: ${Pe.hint}`),children:[t.jsx("span",{children:Pe.label}),t.jsx(Cu,{on:te,onChange:p=>R(Pe.names,p),label:Pe.label})]}),te?t.jsxs(t.Fragment,{children:[t.jsxs("div",{className:"mt-2",children:[t.jsx(Hr,{htmlFor:y,children:"Model"}),b?t.jsx(Dl,{id:y,label:"Reviewer model",value:ja(e,c),onOpen:b}):t.jsxs(Su,{value:c||_r,onValueChange:p=>u(p===_r?"":p),children:[t.jsx(Eu,{id:y,className:"h-8 text-[13px]",children:t.jsx("span",{className:"min-w-0 flex-1 truncate text-left",children:t.jsx(Tu,{})})}),t.jsxs(ju,{children:[t.jsx(Ha,{value:_r,children:"Same as builder"}),c&&!e.modelOffered(c)?t.jsx(Ha,{value:c,disabled:!0,children:ja(e,c)}):null,t.jsx(Fl,{choice:e})]})]})]}),t.jsxs("div",{className:"mt-2",children:[t.jsx("span",{id:k,className:"mb-1 block text-[12px] font-semibold text-fg-2",children:"Effort"}),z.length>0?t.jsx("div",{role:"group","aria-labelledby":k,className:"flex flex-wrap gap-0.5 rounded-md border border-border bg-surface-muted p-0.5",children:["",...z].map(p=>t.jsx(En,{pressed:(M??"")===p,onClick:()=>g(p),className:"h-7 flex-1 px-1.5 max-md:h-[44px]",children:p||"Default"},p))}):t.jsx("p",{className:"text-[12px] text-fg-3",children:e.modelsSettled?"This model has no effort setting.":"loading…"})]}),t.jsxs("label",{className:"mt-2 flex cursor-pointer flex-wrap items-center gap-x-2 text-[13px] max-md:min-h-[44px] max-md:text-[14px]",...E(`${kn.label}: ${kn.hint}`),children:[t.jsx("input",{type:"checkbox",className:"accent-action max-md:h-[18px] max-md:w-[18px]",checked:j(kn.names),onChange:p=>R(kn.names,p.target.checked)}),"Fix what it finds",t.jsxs("span",{className:"text-[11px] text-fg-3",children:["up to ",$l," times a request"]})]})]}):t.jsxs("p",{className:"text-[12px] text-fg-3",children:[Pe.hint,"."]})]})]}),t.jsx("p",{className:"min-h-[2.75rem] shrink-0 border-t border-border bg-surface-sunken px-3 py-2 text-[11px] leading-snug text-fg-3 max-md:text-[12px]",children:d??`${m?"Tap":"Hover"} a tool to see what it does.`})]})}function gh({url:e,isNew:n,visibility:r,waiting:i=!1,onClose:a}){const l=s.useRef(null),c=s.useRef(null);s.useEffect(()=>{const f=c.current;f&&!f.contains(document.activeElement)&&f.focus()},[]);function u(f){if(f.key==="Escape"){a();return}cs(f,l.current)}return zr.createPortal(t.jsx("div",{ref:c,tabIndex:-1,className:"fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-ink/45 pt-[calc(env(safe-area-inset-top)+1rem)] pb-[calc(env(safe-area-inset-bottom)+1rem)] pl-[calc(env(safe-area-inset-left)+1rem)] pr-[calc(env(safe-area-inset-right)+1rem)] backdrop-blur-sm focus:outline-none",role:"dialog","aria-modal":"true","aria-labelledby":"publish-success-title",onKeyDown:u,onMouseDown:f=>{ls(f)&&a()},children:t.jsxs("div",{ref:l,className:"w-full max-w-md rounded-lg border border-border bg-surface shadow-lg",children:[t.jsxs("div",{className:"flex flex-col items-center gap-2 px-6 pt-6 text-center",children:[t.jsx(fs,{className:"h-10 w-10 text-success"}),t.jsx("div",{id:"publish-success-title",className:"text-[15px] font-semibold text-fg",children:i?"Sent for review":n?"Page published":"Update published"}),t.jsx("p",{className:"text-[12px] text-fg-2",children:i?"An admin reviews every app, and every change to one, before it goes live. It opens at this address once they approve it, and the Builder shows what they decide.":n?r==="private"?"Your page is live. Only you and the people you added can open it.":"Your page is live. Anyone with the link can view it.":"The live page now shows your latest changes."})]}),t.jsx("div",{className:"px-6 py-4",children:t.jsx(Zc,{url:e})}),t.jsx("div",{className:"flex justify-end border-t border-border px-6 py-3",children:t.jsx(ae,{autoFocus:!0,onClick:a,children:"Done"})})]})}),document.body)}function wh({initialAlias:e,busy:n,error:r,review:i=!1,onCancel:a,onPublish:l}){const[c,u]=s.useState(e),[f,g]=s.useState("public"),[b,m]=s.useState([]),d=s.useRef(null),v=s.useRef(null);s.useEffect(()=>{const k=v.current;k&&!k.contains(document.activeElement)&&k.focus()},[]),s.useLayoutEffect(()=>{const k=v.current;if(!n||!k)return;const S=document.activeElement;S===k||S!=null&&S.closest('[role="dialog"]')&&!k.contains(S)||k.focus()},[n]);function y(k){if(!(Hi(k)||k.defaultPrevented)){if(k.key==="Escape"){n||a();return}cs(k,d.current)}}return zr.createPortal(t.jsx("div",{ref:v,tabIndex:-1,className:"fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-ink/45 pt-[calc(env(safe-area-inset-top)+1rem)] pb-[calc(env(safe-area-inset-bottom)+1rem)] pl-[calc(env(safe-area-inset-left)+1rem)] pr-[calc(env(safe-area-inset-right)+1rem)] backdrop-blur-sm focus:outline-none",role:"dialog","aria-modal":"true","aria-labelledby":"pre-publish-title",onKeyDown:y,onMouseDown:k=>{ls(k)&&!n&&a()},children:t.jsxs("div",{ref:d,className:"w-full max-w-md rounded-lg border border-border bg-surface shadow-lg",children:[t.jsxs("div",{className:"border-b border-border px-6 py-4",children:[t.jsx("div",{id:"pre-publish-title",className:"text-[15px] font-semibold text-fg",children:i?"Send app for review":"Publish app"}),t.jsx("p",{className:"mt-1 text-[12px] text-fg-2",children:"Choose the address and who can open it. You can change both later from Apps."})]}),t.jsxs("div",{className:"space-y-4 px-6 py-4",children:[t.jsxs("div",{children:[t.jsx(Hr,{htmlFor:"publish-alias",hint:"optional — leave blank for a UUID URL",children:"Alias"}),t.jsx(Au,{id:"publish-alias",autoFocus:!0,value:c,disabled:n,onChange:k=>u(k.target.value.toLowerCase()),placeholder:"my-app"}),t.jsxs("div",{className:"mt-1 font-mono text-[11px] text-fg-3",children:["/p/",c.trim()||"<uuid>"]})]}),t.jsxs("div",{children:[t.jsx(Hr,{children:"Who can open it"}),t.jsx(eu,{visibility:f,onVisibilityChange:g,grants:b,onGrantsChange:m,disabled:n})]}),r?t.jsx("div",{role:"alert",className:"break-words rounded-md border border-no/30 bg-no-soft px-3 py-2 text-[12px] text-no-strong",children:r}):null]}),t.jsxs("div",{className:"flex justify-end gap-2 border-t border-border px-6 py-3",children:[t.jsx(ae,{variant:"secondary",onClick:a,disabled:n,children:"Cancel"}),t.jsxs(ae,{onClick:()=>l({alias:c.trim(),visibility:f,grants:b}),disabled:n,children:[t.jsx(Cn,{className:"h-3.5 w-3.5"}),i?n?"Sending…":"Send for review":n?"Publishing…":"Publish"]})]})]})}),document.body)}function vh(e,n){return Gr({queryKey:["page-history",e],queryFn:()=>_e.getPageHistory(e).then(r=>r.versions),enabled:n,retry:!1})}function ns(e,n){return Gr({queryKey:["page-history-version",e,n],queryFn:()=>_e.getPageHistoryVersion(e,n).then(r=>r.html),enabled:n!==null,retry:!1})}function bh({entries:e,isLoading:n,isError:r,isFetching:i,selectedSha:a,onSelect:l,onRefresh:c}){return t.jsxs(t.Fragment,{children:[t.jsxs("div",{className:"flex items-center gap-1.5 border-b border-border px-3 py-2.5 text-[12px] font-semibold text-fg",children:[t.jsx(Lr,{className:"h-3.5 w-3.5 text-fg-3"}),t.jsx("span",{className:"flex-1",children:"Version history"}),t.jsx("button",{type:"button",onClick:c,disabled:i,title:"Refresh — GitHub sync runs in the background, so a just-published version can take a moment to appear",className:"font-normal text-fg-3 hover:text-fg disabled:opacity-50",children:"Refresh"})]}),t.jsxs("div",{className:"flex-1 overflow-y-auto p-1.5",children:[n?t.jsx("div",{className:"px-2 py-2 text-[12px] text-fg-3",children:"Loading…"}):null,r?t.jsx("div",{className:"px-2 py-2 text-[12px] text-no-strong",children:"Failed to load history."}):null,e&&e.length===0?t.jsx("div",{className:"px-2 py-2 text-[12px] text-fg-3",children:"No published versions yet."}):null,(e??[]).map(u=>{const f=u.sha===a;return t.jsxs("button",{type:"button",onClick:()=>l(u),className:D("block w-full rounded-md px-2.5 py-2 text-left",f?"bg-ink":"hover:bg-surface-muted"),children:[t.jsx("div",{className:D("text-[12px] font-medium",f?"text-white":"text-fg"),children:new Date(u.committed_at).toLocaleString()}),t.jsxs("div",{className:D("truncate text-[11px]",f?"text-white/70":"text-fg-3"),children:[u.message,u.author_email?` — ${u.author_email}`:""]})]},u.sha)})]})]})}function xh({entry:e,canRestore:n,onRestore:r,onExit:i}){const a=qr();return t.jsxs("div",{className:"flex flex-wrap items-center gap-2 border-b border-border bg-surface-muted px-3 py-2 text-[12px]",children:[t.jsx("div",{className:"min-w-0 flex-1 truncate text-fg-2 max-md:basis-full",children:e?t.jsxs(t.Fragment,{children:["Viewing version from ",new Date(e.committed_at).toLocaleString(),e.author_email?` (${e.author_email})`:""," — read-only"]}):"Select a version from the list to preview it"}),t.jsxs(ae,{variant:"secondary",size:"sm",onClick:i,children:[t.jsx(sl,{className:"h-3.5 w-3.5"})," Back to current draft"]}),t.jsx(ae,{size:"sm",disabled:!n,onClick:async()=>{await a({title:"Restore this version",body:"This replaces your current editor content. Unsaved changes will be lost. The page stays unpublished until you publish again.",confirmLabel:"Restore",variant:"danger"})&&r()},children:"Restore this version"})]})}const yh=s.lazy(()=>us(()=>import("./CodeEditor-2zdVhS9-.js"),__vite__mapDeps([0,1,2,3,4,5,6]),import.meta.url).then(e=>({default:e.CodeEditor}))),$t=[],kh=.75,Sh=.85,Mr=[{name:"compact",aliases:["compress"],hint:"[focus instructions]",description:"Summarize the conversation to free up context"},{name:"export",aliases:[],hint:"",description:"Save the conversation as a Markdown file"}];function Eh(e){switch(e==null?void 0:e.split(" ")[0]){case"read":case"list":return"reading the app's notes…";case"write":case"edit":case"delete":return"saving the app's notes…";default:return"using the app's notes…"}}function Th({detail:e}){const[n="",...r]=(e??"").split(" "),i=r.join(" "),a=n==="read"?"read":n==="list"?"listed":n==="delete"?"removed":n==="write"||n==="edit"?"saved":"used";return t.jsxs("span",{children:[a," ",i?t.jsx("span",{className:"font-medium text-fg-2",children:i}):"the app's notes"]})}function jh(e,n,r){if(r){const i=Math.max(0,Math.ceil((r.deadline-Date.now())/1e3));return`rate-limited — retry ${r.attempt} of ${r.max} in ${i}s…`}if(e&&bs.includes(e.name))return dc(e.name,e.detail);if(e)switch(e.name){case"write":return"writing the page…";case"edit":return"editing the page…";case"read":return`reading the page${e.detail?` (${e.detail})`:""}…`;case"grep":return`searching the page${e.detail?` for “${e.detail}”`:""}…`;case"console":return"checking the console…";case"skill":{const{skill:i,guides:a}=xs(e.detail);return a?`reading the ${a} guide${a.includes(",")?"s":""}…`:i?`loading the ${i} skill…`:"loading a skill…"}case"action":return`running ${e.detail??"an action"}…`;case"web_search":return e.detail?`searching the web for “${e.detail}”…`:"searching the web…";case"read_url":return e.detail?`reading ${e.detail}…`:"reading a web page…";case"database":return"updating the database…";case"notes":return Eh(e.detail);case"bash":return"running code in a sandbox…";case"list_page_tools":return"listing the page’s tools…";case"call_page_tool":return e.detail?`calling the page’s ${e.detail} tool…`:"calling a page tool…";default:return`using ${e.name}…`}return n>=10?`working… (${n}s — large edits can take a minute)`:n>=3?`working… (${n}s)`:"working…"}function Ah(e,n,r,i=()=>r){if(bs.includes(e.name))return t.jsx(Bc,{name:e.name,detail:e.detail,result:n});if(e.name===uc)return t.jsx(Vu,{detail:e.detail,imageUrl:e.imageUrl,args:r,argsAsRun:i,result:n});const{skill:a,guides:l}=e.name==="skill"?xs(e.detail):{};return t.jsxs("div",{children:[t.jsx("div",{className:"flex items-center gap-1.5 text-[11px] text-fg-3",children:e.name==="screenshot"?t.jsxs(t.Fragment,{children:[t.jsx(ps,{className:"h-3 w-3 text-fg-3"}),t.jsx("span",{children:"looked at the page"})]}):e.name==="write"||e.name==="edit"?t.jsxs(t.Fragment,{children:[t.jsx(Nn,{className:"h-3 w-3 text-fg-3"}),t.jsx("span",{children:"edited the page"})]}):l===""?t.jsxs(t.Fragment,{children:[t.jsx(Ea,{className:"h-3 w-3 text-fg-3"}),t.jsxs("span",{children:["read no ",t.jsx("span",{className:"font-medium text-fg-2",children:a})," guides"]})]}):l?t.jsxs(t.Fragment,{children:[t.jsx(Ea,{className:"h-3 w-3 text-fg-3"}),t.jsxs("span",{children:["read the ",t.jsx("span",{className:"font-medium text-fg-2",children:l})," guide",l.includes(",")?"s":""]})]}):e.name==="skill"?t.jsxs(t.Fragment,{children:[t.jsx(wl,{className:"h-3 w-3 text-fg-3"}),t.jsxs("span",{children:["loaded the ",t.jsx("span",{className:"font-medium text-fg-2",children:e.detail??"unknown"})," skill"]})]}):e.name==="action"?t.jsxs(t.Fragment,{children:[t.jsx(xr,{className:"h-3 w-3 text-fg-3"}),t.jsxs("span",{children:["ran ",t.jsx("span",{className:"font-medium text-fg-2",children:e.detail??"an action"})]})]}):e.name==="console"?t.jsxs(t.Fragment,{children:[t.jsx(xr,{className:"h-3 w-3 text-fg-3"}),t.jsx("span",{children:"checked the console"})]}):e.name==="bash"?t.jsxs(t.Fragment,{children:[t.jsx(xr,{className:"h-3 w-3 text-fg-3"}),t.jsxs("span",{children:["ran code in a sandbox",e.detail?t.jsxs(t.Fragment,{children:[": ",t.jsx("span",{className:"max-w-[16rem] truncate font-medium text-fg-2",children:e.detail})]}):null]})]}):e.name==="list_page_tools"||e.name==="call_page_tool"?t.jsxs(t.Fragment,{children:[t.jsx(vl,{className:"h-3 w-3 text-fg-3"}),t.jsx("span",{children:e.name==="list_page_tools"?"listed the page’s tools":t.jsxs(t.Fragment,{children:["called the page’s"," ",t.jsx("span",{className:"max-w-[16rem] truncate font-medium text-fg-2",children:e.detail??"a"})," ","tool"]})})]}):e.name==="grep"?t.jsxs(t.Fragment,{children:[t.jsx(bl,{className:"h-3 w-3 text-fg-3"}),t.jsxs("span",{children:["searched the page",e.detail?t.jsxs(t.Fragment,{children:[" for ",t.jsx("span",{className:"max-w-[16rem] truncate font-medium text-fg-2",children:e.detail})]}):null]})]}):e.name==="database"?t.jsxs(t.Fragment,{children:[t.jsx(Wr,{className:"h-3 w-3 text-fg-3"}),t.jsxs("span",{children:["updated the database",e.detail?` (${e.detail})`:""]})]}):e.name==="notes"?t.jsxs(t.Fragment,{children:[t.jsx(Rn,{className:"h-3 w-3 text-fg-3"}),t.jsx(Th,{detail:e.detail})]}):e.name==="read"?t.jsxs(t.Fragment,{children:[t.jsx(Ir,{className:"h-3 w-3 text-fg-3"}),t.jsxs("span",{children:["read the page",e.detail?` (${e.detail})`:""]})]}):t.jsxs(t.Fragment,{children:[t.jsx(Vr,{className:"h-3 w-3"}),t.jsxs("span",{children:["used ",t.jsx("span",{className:"font-medium text-fg-2",children:e.name}),e.detail?` (${e.detail})`:""]})]})}),e.name==="bash"?t.jsx(Uc,{result:n}):null,e.name==="screenshot"&&e.imageUrl?t.jsx(gs,{src:e.imageUrl,name:"Screenshot of the live preview",className:"max-h-48 max-w-full rounded-md border border-border",buttonClassName:"mt-1.5 block max-w-full cursor-zoom-in"}):null]})}function rs(e){return e instanceof gt?`Publish failed: ${e.message}`:"Publish failed."}const Ch=s.lazy(()=>us(()=>import("./image-GAAHSSAO-DCCqemDf.js").then(e=>e.A),__vite__mapDeps([7,1,3,4,5,6,8,2,9]),import.meta.url).catch(()=>({default:Nh})));function Nh({onClose:e}){return t.jsxs("div",{className:"flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center text-[13px] text-fg-2",children:["The canvas could not be loaded. Aero may have been updated since this page was opened: reload the page and try again.",t.jsx(ae,{size:"sm",variant:"secondary",onClick:e,children:"Back to the preview"})]})}const os="The preview's AeroDB data is simulated, and starts over at every edit or reload. The published page uses the page's real tables.";function Rh(){var c;const{id:e}=Pu(),n=_u(),r=((c=n.state)==null?void 0:c.publishContinuation)===!0,i=s.useRef(0),a=s.useRef(e);!r&&e!==a.current&&(i.current+=1),a.current=e;const l=Ts();return s.useEffect(()=>{r&&l({pathname:n.pathname,search:n.search,hash:n.hash},{replace:!0,state:null})},[r,l,n.pathname,n.search,n.hash]),t.jsx(Ph,{pageId:e??null},i.current)}function Ph({pageId:e}){var aa,sa,ia,la;const n=e??"draft",r=`builder:${n}`,i=Nc(r),a=Bu(e),l=Ts(),c=ms(),u=qr(),[f,g]=s.useState(!1),[b,m]=s.useState("draft"),[d,v]=s.useState("ok"),[y,k]=s.useState(null),S=s.useRef(y);S.current=y;const[j,R]=s.useState(Re),[E,H]=s.useState($t),W=Bl(),Z=Wc(),_=zc(),I=Vc(),te=s.useSyncExternalStore(Bi,Ui),re=s.useMemo(()=>qi(te),[te]),M=Gc(),z={browseAvailable:I,workspaceAvailable:!!i.folder,mcpAvailable:M===null},{model:p,setModel:T,thinking:C,restoreThinking:B,preferredThinkingRef:V,zenModelInfo:se,modelsSettled:ie,searchModel:qt,readUrlModel:xt,codeAssistModels:Wt,modelOffered:Gs,thinkingOptionsFor:Ys,modelLabel:ro,modelReady:le,aiUnavailable:he,googleUnavailable:oo,fallbackNote:Ks,googleReason:yt,zenInfoFor:Xs}=W,[zt,ao]=s.useState(()=>[...Ul]),[On,Ln]=s.useState(""),[In,Dn]=s.useState(""),Ze=s.useRef(null),Js=o=>{if(Oa(o)==="zen")return Ze.current??(Ze.current=Xi()),Ze.current},je=s.useRef(null),[et,$e]=s.useState(""),[Qs,Fn]=s.useState(!1),[F,Vt]=s.useState(!1),[Zs,kt]=s.useState(""),[ei,St]=s.useState(""),[so,$n]=s.useState(null),[ti,io]=s.useState(0),[Gt,U]=s.useState(null);s.useEffect(()=>{a.flushMessage&&U(a.flushMessage)},[a.flushMessage]);const[lo,Hn]=s.useState(null),[ni,He]=s.useState(null),[co,Bn]=s.useState(null),[Le,Un]=s.useState(!1),[Ae,Et]=s.useState(!1),[Yt,uo]=s.useState("desktop"),[qn,Wn]=s.useState("code"),[ho,Tt]=s.useState(null),zn=e!=null&&ho!=null,[fo,tt]=s.useState(null);s.useEffect(()=>{Le||Wn("code")},[Le]);const[ri,oi]=s.useState(""),[jt,Kt]=s.useState(null),[ai,Vn]=s.useState("public"),[nt,Gn]=s.useState(null),[rt,At]=s.useState(null),Xt=s.useRef(null),Jt=((aa=c.getQueryData(["me"]))==null?void 0:aa.roles.includes("aero_admin"))??!1,[si,Qt]=s.useState(!1),[po,mo]=s.useState(!1),[ge,ot]=s.useState(null),[ii,Yn]=s.useState(!1),Zt=s.useRef(null);s.useEffect(()=>{Zt.current===null||j===Zt.current||(Zt.current=null,ot(null))},[j]);const ce=s.useRef(0),Be=s.useRef(null),at=s.useRef(!0);s.useEffect(()=>(at.current=!0,()=>{at.current=!1}),[]);const[st,Ct]=s.useState(0),[go,en]=s.useState(!1),[wo,vo]=s.useState(0),[Kn,tn]=s.useState("live"),nn=s.useRef(0),Xn=s.useRef([]),{previewUrl:Ue,relayToken:Jn,replyTag:Qn}=s.useMemo(()=>{const o=crypto.randomUUID(),h=crypto.randomUUID(),w=URL.createObjectURL(new Blob([Ja(j,{screenshot:!0,relay:!0,relayToken:o,replyTag:h})],{type:"text/html"}));return Xn.current.push(w),{previewUrl:w,relayToken:o,replyTag:h}},[j,wo]);s.useEffect(()=>{for(const o of Xn.current)o!==Ue&&URL.revokeObjectURL(o);Xn.current=[Ue]},[Ue]);const[A,Zn]=s.useState(!1),[Q,rn]=s.useState(null),oe=vh(e??"",!!e),ne=ns(e??"",A?(Q==null?void 0:Q.sha)??null:null);s.useEffect(()=>{!A||!oe.data||(Q&&!oe.data.some(o=>o.sha===Q.sha)?rn(oe.data[0]??null):!Q&&oe.data.length>0&&rn(oe.data[0]))},[A,Q,oe.data]);function qe(){Zn(!1),rn(null),er("preview"),tr("previous")}const[We,er]=s.useState("preview"),[Ie,tr]=s.useState("previous"),bo=A&&Q&&oe.data?oe.data.findIndex(o=>o.sha===Q.sha):-1,Nt=bo>=0?((sa=oe.data)==null?void 0:sa[bo+1])??null:null,on=ns(e??"",A&&We==="diff"&&Ie==="previous"?(Nt==null?void 0:Nt.sha)??null:null),[xo,yo]=s.useState(!1),nr=s.useRef(null);s.useEffect(()=>()=>{nr.current&&clearTimeout(nr.current)},[]);function li(){xo||(yo(!0),oe.refetch().finally(()=>{nr.current=setTimeout(()=>yo(!1),2e3)}))}const rr=s.useRef([]),it=s.useMemo(()=>{if(ne.data===void 0)return null;const o=URL.createObjectURL(new Blob([Ja(ne.data)],{type:"text/html"}));return rr.current.push(o),o},[ne.data]);s.useEffect(()=>{for(const o of rr.current)o!==it&&URL.revokeObjectURL(o);rr.current=it?[it]:[]},[it]);const Rt=s.useRef(null),[ze]=s.useState(()=>new Map),[ko]=s.useState(()=>Fd()),[So]=s.useState(()=>Dd()),[Eo,To]=s.useState(!1),Pt=s.useRef(Jn),or=s.useRef(Qn);s.useLayoutEffect(()=>{Pt.current=Jn,or.current=Qn,To(!1)},[Jn,Qn]);const an=s.useRef([]),jo=s.useRef(0);s.useEffect(()=>{an.current=[],jo.current=Date.now()},[Ue]);const ci=s.useRef(0),_t=s.useRef(new Map),Ve=s.useRef(!1),Ao=s.useRef(A);s.useEffect(()=>{Ao.current=A},[A]),s.useEffect(()=>{Ve.current=!1;const o=_t.current;return o.forEach(h=>{window.clearTimeout(h.timer),h.reject(new Error("the live preview reloaded — read the page again before acting on it"))}),o.clear(),()=>{for(const h of ze.keys())h.abort();ze.clear()}},[Ue,Le,Ae,A,Kn,ze]);function ui(){Ve.current=!1;const o=++nn.current,h=w=>new Promise(x=>window.setTimeout(x,w));(async()=>{for(let w=0;w<5;w++){if(tn("restarting"),await h(2e3),nn.current!==o)return;vo(x=>x+1),tn("live");for(let x=0;x<3e3&&!Ve.current;x+=100)await h(100);if(nn.current!==o||Ve.current||!Rt.current)return}tn("stuck")})()}s.useEffect(()=>{function o(h){var Y;if(Id(h.data,Pt.current,ze))return;const w=So(h.data,Pt.current);if(h.source!==((Y=Rt.current)==null?void 0:Y.contentWindow))return;const x=h.data;if(!x)return;if(x.type===Nd&&typeof x.id=="number"){if(x.token!==Pt.current)return;const P=new AbortController;ze.set(P,String(x.doc??"")),$d(h.source,h.data,{origin:window.location.origin,allow:ko,replyTag:or.current,signal:P.signal}).finally(()=>ze.delete(P));return}if(w){h.source.postMessage({type:Od,tag:or.current,tables:w},"*");return}if(x.type===_d){x.token===Pt.current&&To(!0);return}if(x.type==="aero-dom-ready"){Ve.current=!0;return}if(x.type==="aero-dom-op-result"&&typeof x.id=="number"){const P=_t.current.get(x.id);if(!P)return;_t.current.delete(x.id),window.clearTimeout(P.timer);const $=typeof x.generation=="number"?x.generation:null;P.resolve(x.ok?{ok:!0,result:x.result,generation:$}:{ok:!1,error:x.error||"the action failed",generation:$});return}if(x.type!=="aero-console")return;const N=bd(x,jo.current);if(!N)return;const O=an.current;O.push(N),O.length>300&&O.splice(0,O.length-300)}return window.addEventListener("message",o),()=>window.removeEventListener("message",o)},[ze,ko,So]);async function Co(o,h,w){var P;Ao.current&&qe(),Un(!1),Et(!1);const x=Date.now()+1e4;for(;!Ve.current||!((P=Rt.current)!=null&&P.contentWindow);){if(Date.now()>x)return{ok:!1,error:"the live preview did not finish loading",generation:null};await new Promise($=>setTimeout($,50))}const N=Rt.current.contentWindow,O=++ci.current,Y=o==="bash"?kc+5e3:o==="call_page_tool"?Sc(h.timeout)+5e3:o==="screenshot"?3e4:15e3;return new Promise($=>{const L=window.setTimeout(()=>{if(_t.current.delete(O),o==="bash"){ui(),$({ok:!1,error:"the page stopped responding while running the command — most likely a loop that never yields. The preview is being restarted, which takes a few seconds, and anything the page held in memory is reset. Run something smaller, or fix the loop.",generation:null});return}$({ok:!1,error:"the live preview did not respond — read the page again and retry",generation:null})},Y);_t.current.set(O,{resolve:$,reject:K=>$({ok:!1,error:K.message,generation:null}),timer:L}),N.postMessage({type:"aero-dom-op",id:O,op:o,args:h,generation:w},"*")})}const X=s.useRef(j),we=o=>{X.current=o,R(o)},ve=nd({folderKey:r,folder:i.folder,access:i.access,html:j,htmlRef:X,setHtml:we,isBlank:()=>X.current===Re,busy:F,onError:U}),Ce=s.useRef(Re),be=s.useRef(null),sn=s.useRef($t),lt=s.useRef(null),No=s.useRef(null),Ro=s.useRef(null),xe=s.useRef(null),Ge=s.useRef(!1),fe=s.useRef(!1),Ye=s.useRef(0),ar=s.useRef(!1),sr=s.useRef(Rc);s.useEffect(()=>{let o=!0;return Wi().then(h=>La(h).then(w=>{o&&(sr.current=w)})).catch(()=>{}),zi().then(h=>La(h).then(w=>{o&&(sr.current=w)})).catch(()=>{}),()=>{o=!1}},[]);const Po=Pc(p,se),{attachLabel:di,requestLimit:ct,inlineSent:Mt}=Po,{attachments:ut,converting:ir,stage:ln,remove:lr,restore:_o}=_c(o=>U(o),o=>qc(o,Po,ro(p))),ee=Mc(),pe=Ou(),G=as(),[ye,ke]=s.useState("chat"),[hi,Ot]=s.useState(!1),[fi,cn]=s.useState(!1),Mo=s.useRef(F);Mo.current=F;const Oo=s.useRef(ye);Oo.current=ye;const Lo=s.useRef(G);Lo.current=G,s.useEffect(()=>{Lo.current&&Mo.current&&Oo.current==="chat"&&cn(!0)},[Ue]),s.useEffect(()=>{Ot(!1),cn(!1)},[G]),s.useEffect(()=>{ye==="preview"&&!A&&!Ae&&cn(!1)},[ye,A,Ae]);const Io=is();Oc((G||Io)&&F);const Ke=!A&&(Le||Ae),cr=Le?"code":Ae?"notes":"preview",ur=o=>{Un(o==="code"&&cr!=="code"),Et(o==="notes"&&cr!=="notes")},q=hd({sessionKey:n,capture:async()=>{var h;const o=await Co("screenshot",{person:!0},null);if(!o.ok)throw new Error(((h=o.error)==null?void 0:h.split(" — ")[0])??"the preview did not answer");return o.result},onError:U}),Do=q.mode!=="pick"&&!Ke&&(!A||We==="preview"),dr=q.mode==="open"&&(!G||ye==="preview"),Fo=()=>{if(q.mode==="open")return q.close();A&&qe(),Un(!1),Et(!1),G&&ke("preview"),q.open()},$o=()=>{G&&ke("preview"),q.pick()},{close:Ho}=q;s.useEffect(()=>{(Ke||A)&&Ho()},[Ke,A,Ho]);const hr=pe.hidden&&!A,Xe=ql(p,se);s.useEffect(()=>{let o=!1;return Tt(null),tt(null),At(null),Xt.current=null,ot(null),Yn(!1),Be.current=null,ce.current=0,Ln(""),Dn(""),je.current=null,Ze.current=null,be.current=null,k(null),v("ok"),m("draft"),(async()=>{var x;let h;try{h=await wa(n)}catch(N){o||(k(N instanceof Error?N.message:String(N)),g(!0));return}if(o)return;let w=$t;if(h&&(we(h.html),Ce.current=h.html,w=Wl(h.contents),H(w),sn.current=w,Ct(zl(w)),en(!1),h.model&&T(h.model),B(h.thinking,h.model??p),ao(Vl(h.disabledTools,h.knownTools)),Ln(h.observerModel??""),Dn(h.observerThinking??""),je.current=h.zenSessionId??null),e)try{m("app");const N=await _e.getPage(e);if(o)return;Kt(N.url),Vn(va(N.visibility)),Tt(N.html),be.current=N.updated_at,At(N.submission??null),Xt.current=((x=N.submission)==null?void 0:x.status)==="pending"?N.submission.html??null:null;const{html:O,supersededLocal:Y}=Qu(h,{html:Fa(N)??Re,updated_at:N.updated_at});we(O),Ce.current=O,h&&Y!==null&&(tt(Y),pn({...h,html:O,contents:w,basedOnUpdatedAt:N.updated_at,updatedAt:0}).catch(()=>{}))}catch{o||(v("failed"),be.current=(h==null?void 0:h.basedOnUpdatedAt)??null)}o||g(!0)})(),()=>{o=!0}},[n]);const Je=s.useRef(Date.now());s.useEffect(()=>{if(!F)return;Je.current=Date.now(),io(0);const o=setInterval(()=>io(Math.round((Date.now()-Je.current)/1e3)),1e3);return()=>clearInterval(o)},[F]);const Bo=()=>{if(Oa(p)==="zen")return je.current=Ki(je.current),je.current},Se=(o,h={})=>{const w={...J.current,...h};if(y!==null||fe.current)return Promise.resolve();const x=X.current;return pn({key:n,pageId:e,html:x,contents:o,model:p||null,thinking:V.current,disabledTools:w.disabledTools,knownTools:yr(),observerModel:w.observerModel||void 0,observerThinking:w.observerThinking||void 0,zenSessionId:je.current??void 0,basedOnUpdatedAt:be.current??void 0,updatedAt:0}).then(()=>{Ce.current=x,sn.current=o}).catch(()=>{})},Uo={sessionKey:n,pageId:e,contents:E,model:p,thinking:C,disabledTools:zt,observerModel:On,observerThinking:In,modelsSettled:ie,modelOffered:Gs,thinkingOptionsFor:Ys,zenInfoFor:Xs},J=s.useRef(Uo);J.current=Uo;const qo=s.useRef(F);qo.current=F,s.useEffect(()=>()=>{if(S.current!==null||fe.current||X.current===Ce.current&&J.current.contents===sn.current)return;const{sessionKey:o,pageId:h,contents:w,model:x,thinking:N,disabledTools:O,observerModel:Y,observerThinking:P}=J.current;pn({key:o,pageId:h,html:X.current,contents:w,model:x||null,thinking:N,disabledTools:O,knownTools:yr(),observerModel:Y||void 0,observerThinking:P||void 0,zenSessionId:je.current??void 0,basedOnUpdatedAt:be.current??void 0,updatedAt:0}).catch(()=>{})},[]);const pi=ut.length>0||ee.queued.some(o=>o.attachments.length>0)||Gl(E,Mt),un=po||ee.queued.some(Lc),dt=s.useMemo(()=>{const o=un?Ic(ee.queued):ee.queued;return kr(un?[]:E,[...o.flatMap(h=>h.attachments),...ut],Ia([...o.map(h=>h.text),et]),Mt)},[un,E,ee.queued,ut,et,Mt]),Wo=dt>ct,zo=dt/ct>=kh,Vo=st/Xe>=Sh,Go=Math.max(0,100-Math.round(st/Xe*100)),Yo=oc(Xe),Ko=go?st:void 0,dn=Aa(Ko,Xe);async function Lt(o){var fa,pa,ma;const h=o===void 0,w=((o==null?void 0:o.text)??et).trim(),x=o?o.attachments??[]:ut;if(h&&ou(w))return $e(""),Jo(),!0;if(!w&&x.length===0||!le||h&&ir.length>0||Ge.current||fe.current)return!1;const N=F||xe.current!==null,O=Zl(w),Y=O?kr(E,[],"",Mt):h&&N?dt:kr(E,x,w,Mt);if(Y>ct)return U(`This message is too large to send (~${Qe(Y)} — the limit for ${ro(p)} is ~${Qe(ct)}). `+(O?"Delete some of the history first.":x.length>0?"Remove an attachment, or run /compact first.":"Run /compact first.")),!1;if(w.startsWith("/")){const Ne=w.split(/\s+/)[0];if(!ec(Mr,Ne))return U(`Unknown command: ${Ne} — available: ${Mr.map(Mi=>`/${Mi.name}`).join(", ")}`),!1}if(O&&w.includes(`
`))return U("/compact takes its instructions on one line. Send it on its own, then the rest."),!1;if(!O&&dn&&!(N&&un))return U(dn),!1;if(N){if(ee.enqueue(w,O?[]:x),U(null),h&&($e(""),!O)){for(const Ne of x)lr(Ne.id);i.folder&&i.access!=="granted"?i.allow().finally(Er):Er()}return(fa=lt.current)==null||fa.followOutput(),!0}if(O)return h&&$e(""),bi(O.instructions);Ge.current=!0;let P,$;const L=!J.current.disabledTools.includes("notes"),K=Ye.current,me=()=>fe.current||Ye.current!==K;try{if(P=await i.forTurn(),me())return!1;P&&await ve.sync(P),$=P?await tc(P,(pa=ve.current())==null?void 0:pa.path):null,L&&await a.whenLoaded()}finally{Ge.current=!1}if(me())return!1;const ue=ve.takeOutsideEdit(),gr=J.current.contents,ca=Pa(gr,$),ua=L?nc(gr,a.current()):null,Te=[Gi()];o!=null&&o.fromReview&&Te.push(Ji()),ca&&Te.push(ca),ua&&Te.push(ua),ue&&Te.push(mn(`The page was changed outside Aero since your last turn: \`${ue.path}\`, the file it is linked to, was edited, and the page now holds that version. What changed:
\`\`\`diff
${ue.changes}
\`\`\`
Read the page before you edit it.`)),Te.push(...rc(x)),w&&Te.push({text:w});const da=/\b(slides?|decks?|presentations?|powerpoint|pptx?|pitch(?:es)?)\b/i.test(w),_i=/\bdeck-container\b|class="slide slide--/.test(X.current);X.current===Re?Te.push(mn(`The HTML document is still the untouched blank starter template — it contains no user content. Do not call \`read\` on it. If this message is a change request, ${da?"load the `aero-slides` skill":"load the `aero-app-style` and `modern-web-guidance` skills and read the guides the page needs"}, then write the first draft directly with \`write\`.`)):_i?Te.push(mn("The current document is an aero slide deck. Load the `aero-slides` skill (if not already loaded in this conversation) and follow its layout catalogue and navigation engine when editing.")):da&&Te.push(mn("This request is about a slide deck / presentation. Load the `aero-slides` skill before making changes, and follow its layout catalogue and navigation engine."));const ha=[...Yi(gr),{role:"user",parts:Te}];if((ma=lt.current)==null||ma.followOutput(),H(ha),h){$e(Ne=>Ne.trim()===w?"":Ne);for(const Ne of x)lr(Ne.id)}return Er(),o!=null&&o.fromReview||(ce.current=0),await Xo(ha,P),!0}async function Xo(o,h){const w=new AbortController;xe.current=w,Vt(!0),kt(""),St(""),U(null),Hn(null),He(null);const x=J.current.sessionKey;ot(null);const N=X.current,O=Date.now(),Y=Bo();let P=o;try{const $=await pc({model:p,contents:o,html:()=>X.current,skills:sr.current,pageId:e,consoleLogs:()=>an.current,domOp:Co,browse:Z,confirmTool:_,workspace:h?{root:h,owner:`builder:${x}`,log:fu}:void 0,notes:a.session,generationConfig:_a(C,p),thinking:C,zenModelInfo:se,zenSession:Y,searchModel:qt,readUrlModel:xt,disabledTools:zt,takeQueued:()=>{const L=ee.takeForTurn();return L&&(ce.current=0),L},signal:w.signal,callbacks:{onText:L=>{Je.current=Date.now(),He(null),kt(K=>K+L)},onThought:L=>{Je.current=Date.now(),He(null),St(K=>K+L)},onUsage:L=>{const K=L.totalTokenCount??L.promptTokenCount;typeof K=="number"&&(Ct(K),en(!0))},onTool:(L,K)=>{Je.current=Date.now(),He(null),$n({name:L,detail:K})},onHtml:L=>{L!==X.current&&(Ve.current=!1),we(L)},onContents:L=>{P=L,Je.current=Date.now(),$n(null),H(L),kt(""),St("")},onStreamReset:()=>{kt(""),St(""),He(null)},onRetry:(L,K,me)=>{Je.current=Date.now(),He({attempt:L,max:K,deadline:Date.now()+me*1e3})}}});Sr($)||De(),H($),await Se($),Date.now()-O>1e4&&!ee.waiting()&&Da({ok:!0});try{await vi($,N,x,w.signal)}catch{}w.signal.aborted&&(De(),gi())}catch($){if($ instanceof DOMException&&$.name==="AbortError")De(),await Se(P);else{const L=$ instanceof gt?mc($.body):null,K=gc($,Xe);K!==void 0&&(Ct(K),en(!0));const me=K===void 0?null:Aa(K,Xe),ue=$ instanceof gt?$.message==="reauth_required"?"Your Code Assist login has expired or is invalid. Reconnect it in Settings.":L?L.message:`AI request failed: ${$.message}${me?` ${me}`:""}`:"AI request failed.";L&&Bn(L),U(ue),Hn($ instanceof gt&&$.message==="reauth_required"?null:ue),Da({ok:!1,error:ue}),De(),await Se(P)}}finally{xe.current===w&&(xe.current=null),Vt(!1),kt(""),St(""),$n(null),He(null)}}function mi(){var o;(o=xe.current)==null||o.abort()}function gi(){Be.current&&(ce.current=Math.max(0,ce.current-1)),Be.current=null}function De(o=[]){const h=[...o,...ee.takeAll()];h.length!==0&&($e(w=>Hc(h,w)),_o(h.flatMap(w=>w.attachments)))}function wi(o){const h=ee.take(o);h&&($e(w=>Ia([h.text,w])),_o(h.attachments))}s.useEffect(()=>{if(F||xe.current||Ge.current)return;const o=ee.takeAfterTurn(),h=Be.current;if(Be.current=null,!o){if(!h||h.sessionKey!==J.current.sessionKey||!at.current)return;const w=()=>{ce.current=Math.max(0,ce.current-1)};Lt({text:Ca(h.findings),fromReview:!0}).then(x=>{x||w()}).catch(w);return}h&&(ce.current=Math.max(0,ce.current-1)),Lt(o).then(w=>{w||De([o])}).catch(()=>De([o]))},[F]),s.useEffect(()=>()=>{ee.takeAll()},[]);async function hn(){var w;if(F||xe.current||!le||E.length===0||fe.current)return;if(dn){U(dn);return}if(Ge.current)return;Ge.current=!0;let o;const h=Ye.current;try{if((w=lt.current)==null||w.followOutput(),o=await i.forTurn(),o&&await ve.sync(o),J.current.disabledTools.includes("notes")||await a.whenLoaded(),fe.current||Ye.current!==h||J.current.contents!==E)return;let x=null;const N=ve.pendingOutsideEdit();if(N?x=`${N} was edited outside Aero since the last turn`:!o&&Pa(E,null)&&(x="Aero no longer has the workspace folder"),x){U(`${x}. Send a message instead of retrying, so Aero is told.`);return}}finally{Ge.current=!1}await Xo(E,o)}async function vi(o,h,w,x){if(!at.current||J.current.sessionKey!==w||J.current.disabledTools.includes($r)||x.aborted||ee.waiting()||X.current===h||!Sr(o))return;const N=J.current.pageId,O=X.current;Yn(!0);try{const Y=O.includes("/aero-db.js")?N?await _e.listDbTables(N,AbortSignal.any([x,AbortSignal.timeout(15e3)])).then(ue=>ue.tables,()=>"unknown"):"unpublished":"none",P=J.current;if(x.aborted||!at.current||P.sessionKey!==w||P.disabledTools.includes($r)||ee.waiting()||X.current!==O)return;const $=P.zenInfoFor,{model:L,thinking:K}=ws({model:P.observerModel,effort:P.observerThinking},P.model,P),me=await vc({model:L,thinking:K,request:xc(o),earlier:bc(o),html:O,tables:Y,consoleEntries:an.current,zenModelInfo:$(L),zenSession:Js(L),signal:x});if(me&&J.current.sessionKey===w&&X.current===O){Zt.current=O,ot(me);const ue=yc(me,{fixOn:!J.current.disabledTools.includes(vs),rounds:ce.current});ue&&!x.aborted&&!ee.waiting()&&at.current&&(ce.current+=1,Be.current={sessionKey:w,findings:ue})}}finally{Yn(!1)}}async function bi(o){if(F||!le)return!1;if(E.length===0)return U("Nothing to compact — the conversation is empty."),!1;const h=new AbortController;xe.current=h,Vt(!0),mo(!0),U(null);try{const w=await hc({model:p,profile:Ma,contents:E,instructions:o||void 0,limit:Xe,tokens:Ko,generationConfig:_a("off",p),zenSession:Bo(),signal:h.signal});return await ht(fc(w,Ma)),h.signal.aborted&&De(),!0}catch(w){return w instanceof DOMException&&w.name==="AbortError"||U(w instanceof gt?`Compaction failed: ${w.message}`:"Compaction failed."),De(),!1}finally{xe.current===h&&(xe.current=null),Vt(!1),mo(!1)}}function Jo(){if(ft.length===0){U("Nothing to export — the conversation is empty.");return}U(null);const o=new DOMParser().parseFromString(X.current,"text/html").title.trim()||"Builder conversation",h=new Date;au(iu(ft,E,{title:o,exportedAt:h}),su(o,h))}async function ht(o){H(o),Ct(wc(st,go,E,o)),await Se(o)}async function xi(o){if(F)return;const h=E;if(!(!await u({title:"Delete from history?",body:o.kind==="tool"||o.kind==="grouped-search"?`Removes ${o.refs.length===1?"this tool call and its result":`these ${o.refs.length} tool calls and their results`} from the context sent to the model. The page itself is not affected.`:o.kind==="thought"?"Clears this reasoning from the context sent to the model. The page itself is not affected.":"Removes this record from the context sent to the model. The page itself is not affected.",confirmLabel:"Delete",variant:"danger"})||qo.current||J.current.contents!==h))switch(o.kind){case"user":case"compact":await ht(lc(E,o.contentIndex));break;case"thought":await ht(ic(E,o.refs));break;case"tool":case"grouped-search":await ht(sc(E,o.refs));break;case"assistant":await ht(ac(E,o.refs));break}}async function yi(o,h){F||o.kind!=="user"&&o.kind!=="assistant"||J.current.contents===E&&await ht(cc(E,o.refs,h))}const Ee=xl({mutationFn:async o=>{const h=X.current;if(e){const x=await _e.patchPage(e,{html:h});return{id:e,isNew:!1,url:null,html:h,visibility:ai,updatedAt:x.updated_at,submitted:x.submission??null}}const w=await _e.createPage(h,{alias:(o==null?void 0:o.alias)||null,visibility:(o==null?void 0:o.visibility)??"public",grants:(o==null?void 0:o.grants)??[]});return{id:w.id,isNew:!0,url:w.url,html:h,visibility:(o==null?void 0:o.visibility)??"public",updatedAt:w.updated_at,submitted:w.submission??null}},onSuccess:async({id:o,isNew:h,url:w,html:x,visibility:N,updatedAt:O,submitted:Y})=>{if(U(null),Qt(!1),Vn(N),Ce.current=x,Y?(At(Y),Xt.current=x):Tt(x),be.current=O??be.current,tt(null),c.invalidateQueries({queryKey:["pages"]}),c.invalidateQueries({queryKey:["page",o]}),c.invalidateQueries({queryKey:["page-history",o]}),h)await pn({key:o,pageId:o,html:X.current,contents:E,model:p||null,thinking:C,disabledTools:zt,knownTools:yr(),observerModel:On||void 0,observerThinking:In||void 0,zenSessionId:je.current??void 0,basedOnUpdatedAt:be.current??void 0,updatedAt:0}).then(()=>!0,()=>!1)?await vr("draft").catch(()=>{}):U(`${Y?"Sent for review":"Published"}, but this browser could not save the chat under the new app. It is kept as the unfinished draft.`),await uu("builder:draft",`builder:${o}`).catch(()=>{}),await du("builder:draft",`builder:${o}`).catch(()=>{}),await q.moveTo(o).catch(()=>{}),a.holdDraftFor(o),Kt(w),Gn({url:w??`/p/${o}`,id:o,isNew:!0,visibility:N,waiting:!!Y});else{const P=jt??`/p/${o}`;Kt(P),Y||Gn({url:P,id:o,isNew:!1,visibility:N})}},onError:o=>U(rs(o)),onSettled:()=>{ar.current=!1}}),Qo=(rt==null?void 0:rt.status)==="pending"?rt.id:null;s.useEffect(()=>{if(!e||!Qo)return;let o=!1;const h=setInterval(()=>{_e.getPage(e).then(w=>{if(o)return;const x=w.submission??null;At(x),(x==null?void 0:x.status)!=="pending"&&(Tt(w.html),w.html!==null&&w.html===Xt.current&&(be.current=w.updated_at),c.invalidateQueries({queryKey:["pages"]}),c.invalidateQueries({queryKey:["page-history",e]}))},()=>{})},15e3);return()=>{o=!0,clearInterval(h)}},[e,Qo]);const It=tu(rt),fr=nu(rt);function pr(o){fe.current||(ar.current=!0,Ee.mutate(o))}async function ki(){if(await u({title:"Reset builder",body:e?"Clears the conversation and its canvas, and restores the HTML from the published page. The app's notes stay.":"Clears the conversation, its canvas, the draft HTML and its notes. This cannot be undone.",confirmLabel:"Reset",variant:"danger"})){if(ar.current){U("A publish is on its way: reset once it is done.");return}fe.current=!0,Ye.current+=1;try{await Si()}finally{fe.current=!1}}}async function Si(){if(e&&v("reloading"),await vr(n).catch(()=>{}),await $a(r).catch(()=>{}),await q.clear().catch(()=>{}),H($t),sn.current=$t,Ct(0),en(!1),U(null),Hn(null),cn(!1),ot(null),Be.current=null,ce.current=0,je.current=null,Ze.current=null,e)try{const o=await _e.getPage(e),h=Fa(o)??Re;we(h),Ce.current=h,be.current=o.updated_at,At(o.submission??null),tt(null),Kt(o.url),Vn(va(o.visibility)),Tt(o.html),v("ok")}catch{v("failed")}else we(Re),Ce.current=Re,a.clearDraft()}async function Ei(){if(X.current!==Ce.current){if(!await u({title:"Unpublished changes",body:"You have unpublished changes to this page. Publish them first, or discard them and start a new page.",confirmLabel:"Discard & start new",variant:"danger"}))return;Ce.current=X.current}const o=await wa("draft").catch(()=>{});o&&(o.contents.length>0||o.html!==Re)&&await u({title:"Unfinished draft",body:"You have an unfinished draft. Start fresh and discard it, or resume where you left off?",confirmLabel:"Start fresh",cancelLabel:"Resume draft",variant:"danger"})&&(await vr("draft").catch(()=>{}),await hu("builder:draft").catch(()=>{}),await $a("builder:draft").catch(()=>{}),await ys("draft").catch(()=>{}),a.clearDraft()),l("/")}async function Ti(o){var N;const h=(N=o.target.files)==null?void 0:N[0];if(o.target.value="",!h||fe.current)return;const w=Ye.current,x=await h.text();fe.current||Ye.current!==w||(we(x),U(null),Se(J.current.contents),G&&(Et(!1),ke("preview")))}function ji(o){const h=Array.from(o.target.files??[]);o.target.value="",ln(h)}const ft=s.useMemo(()=>Yl(E),[E]),Dt=E[E.length-1],Ai=(Dt==null?void 0:Dt.role)==="user"&&Dt.parts.some(Kl),Zo=!F&&!!Dt&&!Sr(E)&&!Ai,Ci=((ia=ft[ft.length-1])==null?void 0:ia.kind)==="user";function ea(){nn.current++,tn("live"),vo(o=>o+1)}const ta=o=>G?t.jsxs("div",{className:"flex min-h-0 flex-1 flex-col",children:[t.jsx("div",{className:"flex shrink-0 items-center border-b border-border bg-bg/80 px-1.5 pb-1 pt-[calc(env(safe-area-inset-top)+0.25rem)] backdrop-blur",children:t.jsx(ba,{})}),t.jsx("div",{className:"min-h-0 flex-1 overflow-y-auto p-4 pb-[calc(env(safe-area-inset-bottom)+1rem)]",children:o})]}):o;if(!f)return ta(t.jsx(Qi,{step:b}));if(y!==null)return ta(t.jsx(Ec,{what:"This page's chat and draft",reason:y}));const na=d==="failed"?"The page did not load, so the editor may not hold its latest version. Reload to publish.":d==="reloading"?"Reloading the page…":void 0,Ni=o=>o==="chat"?A?"Versions":"Chat":A?"Preview":q.mode==="open"?"Canvas":Le?"Code":Ae?"Notes":"Preview",fn=Jt?e?"Publish update":"Publish":"Send for review",ra=Jt?e?"Update":"Publish":"For review",Ri=G?t.jsxs("div",{className:"flex shrink-0 items-center gap-1 border-b border-border bg-bg/80 px-1.5 pb-1 pt-[calc(env(safe-area-inset-top)+0.25rem)] backdrop-blur",children:[t.jsx(ba,{}),t.jsx("div",{role:"group","aria-label":"Show",className:"flex items-center rounded-md border border-border bg-surface p-0.5 text-[13px]",children:["chat","preview"].map(o=>t.jsxs("button",{type:"button","aria-pressed":ye===o,onClick:()=>ke(o),className:D("relative rounded-sm px-3 py-1",ye===o?"bg-ink font-medium text-white":"text-fg-2"),children:[Ni(o),o==="preview"&&fi&&!A&&!Ae?t.jsx("span",{"aria-label":"changed",className:"absolute right-0.5 top-0.5 h-1.5 w-1.5 rounded-full bg-action"}):null]},o))}),t.jsxs("div",{className:"ml-auto flex items-center gap-1",children:[A?t.jsx(ae,{size:"sm",variant:"secondary",onClick:qe,children:"Done"}):t.jsxs(ae,{size:"sm",onClick:()=>e?pr(void 0):Qt(!0),disabled:F||Ee.isPending||d!=="ok",title:na??fn,children:[Ee.isPending?t.jsx(Or,{className:"h-3.5 w-3.5 animate-spin"}):t.jsx(Cn,{className:"h-3.5 w-3.5"}),Jt?ra:fn]}),t.jsx("button",{type:"button",onClick:()=>Ot(!0),"aria-label":"More",title:"More",className:"inline-flex h-9 w-9 items-center justify-center rounded-md text-fg-2 hover:bg-surface-muted hover:text-fg",children:t.jsx(hs,{className:"h-5 w-5"})})]})]}):null,pt=(o,h,w,x={})=>t.jsxs("button",{type:"button",disabled:x.disabled,"aria-pressed":x.pressed,onClick:()=>{Ot(!1),w()},className:D("flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-left text-[15px] disabled:opacity-40",x.pressed?"bg-surface-muted font-semibold text-fg":"text-fg-2 hover:bg-surface-muted"),children:[h,o]}),mr=(o,h,w,x)=>{const N=cr===o&&q.mode!=="open";return t.jsxs(En,{pressed:N,disabled:A,title:`${h}: ${x}`,onClick:()=>{q.close(),ur(o)},children:[w,t.jsx("span",{className:N?void 0:qa,children:h})]})},oa=[{about:"This page",rows:[{label:"Upload an .html file",title:"Loads the file into the Builder, in place of the page",Icon:il,run:()=>{var o;return(o=No.current)==null?void 0:o.click()},atOnce:!0,disabled:F||A}]},{about:"This chat",rows:[{label:"Export chat",title:"Saves the conversation as a Markdown file (attachments become placeholders)",Icon:ds,run:Jo,disabled:ft.length===0},{label:"Reset",title:"Clears the chat and what was changed since the last publish. Asks first.",Icon:ll,run:()=>void ki(),disabled:F||A||Ee.isPending}]},...e?[{rows:[{label:"New page",title:"Starts a new page in the Builder",Icon:cl,run:()=>void Ei(),disabled:F||A}]}]:[]],Pi=G&&hi?t.jsx(ss,{side:"bottom",label:"Builder actions",onClose:()=>Ot(!1),children:t.jsxs("div",{className:"min-h-0 overflow-y-auto p-3",children:[t.jsx("div",{className:"mb-2 space-y-3 px-1",children:t.jsx(Na,{stacked:!0,choice:W,disabled:F})}),pt("Code",t.jsx(Nn,{className:"h-4 w-4 text-fg-3"}),()=>{ur("code"),ke("preview")},{disabled:A,pressed:Le}),pt("Notes",t.jsx(Rn,{className:"h-4 w-4 text-fg-3"}),()=>{ur("notes"),ke("preview")},{disabled:A,pressed:Ae}),pt("Canvas",t.jsx(ya,{className:"h-4 w-4 text-fg-3"}),Fo,{disabled:d==="reloading",pressed:q.mode==="open"}),pt("Reload the preview",t.jsx(gn,{className:"h-4 w-4 text-fg-3"}),()=>{ea(),ke("preview")},{disabled:Ke||A}),oa.flatMap(o=>o.rows).map(({label:o,Icon:h,run:w,disabled:x})=>t.jsx(s.Fragment,{children:pt(o,t.jsx(h,{className:"h-4 w-4 text-fg-3"}),w,{disabled:x})},o)),e?pt("History",t.jsx(Lr,{className:"h-4 w-4 text-fg-3"}),()=>{A?qe():(Zn(!0),ke("chat"))},{pressed:A}):null,jt?t.jsxs("a",{href:jt,target:"_blank",rel:"noreferrer",onClick:()=>Ot(!1),className:"flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-[15px] text-fg-2 hover:bg-surface-muted",children:[t.jsx(xa,{className:"h-4 w-4 text-fg-3"})," View live"]}):null,Eo&&!Ke&&!A?t.jsx("p",{className:"px-3 pt-2 text-[12px] leading-snug text-fg-3",children:os}):null]})}):null;return t.jsxs("div",{className:D("flex flex-1 flex-col",G||Io?"min-h-0":"min-h-[480px]",!G&&"gap-3"),children:[Ri,Pi,t.jsxs(Yu,{steps:3,className:D("gap-2",G&&"hidden"),children:[t.jsxs("div",{className:"flex shrink-0 items-center gap-2",children:[t.jsx("button",{type:"button",onClick:pe.toggleHidden,disabled:A,"aria-label":pe.hidden?"Show the chat":"Hide the chat","aria-expanded":!hr,"aria-controls":br,title:pe.hidden?"Show the chat again":"Hide the chat to give the preview the whole width",className:"inline-flex h-8 w-8 items-center justify-center rounded-md border border-border bg-surface text-fg-2 hover:text-fg disabled:opacity-50",children:pe.hidden?t.jsx(ul,{className:"h-3.5 w-3.5"}):t.jsx(dl,{className:"h-3.5 w-3.5"})}),t.jsx(Na,{choice:W,disabled:F,foldable:!0}),t.jsx(Wa,{}),t.jsxs(Ua,{label:"What to show",children:[mr("preview","Preview",t.jsx(Ir,{className:"h-3.5 w-3.5"}),"the page as it is now"),mr("code","Code",t.jsx(Nn,{className:"h-3.5 w-3.5"}),"the page's HTML"),mr("notes","Notes",t.jsx(Rn,{className:"h-3.5 w-3.5"}),"Aero's notes about this app, its AGENTS.md and memory files")]}),t.jsxs("button",{type:"button",onClick:Fo,disabled:d==="reloading","aria-pressed":q.mode==="open",title:"Canvas: draw on pictures of the preview, or sketch something new, and send it to Aero",className:D("relative inline-flex h-8 items-center gap-1.5 rounded-md border border-border px-2.5 text-[12px] font-medium disabled:opacity-50",q.mode==="open"?"bg-ink text-white":"bg-surface text-fg-2 hover:text-fg"),children:[t.jsx(ya,{className:"h-3.5 w-3.5"})," ",t.jsx("span",{className:qa,children:"Canvas"})]})]}),t.jsxs("div",{className:"ml-auto flex shrink-0 items-center gap-1.5",children:[Eo&&!Ke&&!A?t.jsx(Xu,{note:os}):null,t.jsxs(Ua,{label:"Preview width",children:[t.jsx(En,{pressed:Yt==="desktop",disabled:!Do,"aria-label":"Full width",title:"Preview at full width",className:"px-2",onClick:()=>uo("desktop"),children:t.jsx(hl,{className:"h-3.5 w-3.5"})}),t.jsx(En,{pressed:Yt==="mobile",disabled:!Do,"aria-label":"Phone width",title:"Preview at phone width",className:"px-2",onClick:()=>uo("mobile"),children:t.jsx(fl,{className:"h-3.5 w-3.5"})})]}),t.jsx("button",{type:"button",onClick:ea,disabled:Ke||A,"aria-label":"Reload the preview",title:"Reload the preview (recovers a broken or navigated-away preview)",className:Tn,children:t.jsx(gn,{className:"h-3.5 w-3.5"})}),t.jsx(Wa,{}),e?t.jsx("button",{type:"button",onClick:()=>A?qe():Zn(!0),"aria-pressed":A,"aria-label":"History",title:"History: the versions of this page published before",className:D(Tn,A&&"bg-ink text-white hover:bg-ink hover:text-white"),children:t.jsx(Lr,{className:"h-3.5 w-3.5"})}):null,t.jsx(Ju,{groups:oa}),jt?t.jsx("a",{href:jt,target:"_blank",rel:"noreferrer","aria-label":"View live",title:"View the live page in a new tab",className:Tn,children:t.jsx(xa,{className:"h-3.5 w-3.5"})}):null,t.jsxs(ae,{size:"sm",onClick:()=>e?pr(void 0):Qt(!0),disabled:F||Ee.isPending||A||d!=="ok",title:na??fn,children:[Ee.isPending?t.jsx(Or,{className:"h-3.5 w-3.5 animate-spin"}):t.jsx(Cn,{className:"h-3.5 w-3.5"}),t.jsx("span",{className:"group-data-[fold~='3']/row:hidden",children:fn}),t.jsx("span",{className:"hidden group-data-[fold~='3']/row:inline",children:ra})]})]})]}),t.jsx("input",{ref:No,type:"file",accept:".html,.htm,text/html",hidden:!0,onChange:Ti}),d==="failed"&&!A?t.jsxs("div",{className:"flex items-center gap-2 rounded-md border border-border bg-surface-muted px-3 py-2 text-[12px] text-fg-2 max-md:m-2",children:[t.jsx("span",{className:"min-w-0 flex-1",children:"The published page did not load, so the editor may not hold its latest version, and Publish waits until it does."}),t.jsxs("button",{type:"button",onClick:()=>window.location.reload(),disabled:F,className:"inline-flex shrink-0 items-center gap-1 rounded border border-border bg-surface px-2 py-0.5 text-[11px] font-medium text-fg-2 hover:bg-surface-muted disabled:opacity-50",children:[t.jsx(gn,{className:"h-3 w-3"})," Reload"]})]}):null,It&&!A?t.jsxs("div",{className:D("space-y-1.5 rounded-md border px-3 py-2 text-[12px] max-md:m-2",It.tone==="no"?"border-no/30 bg-no-soft text-no-strong":"border-border bg-surface-muted text-fg-2"),children:[t.jsx("div",{children:It.text}),It.note?t.jsx("div",{className:"whitespace-pre-wrap text-fg",children:It.note}):null,fr.length>0?t.jsxs("details",{children:[t.jsx("summary",{className:"cursor-pointer font-medium",children:"What the check found"}),t.jsx("ul",{className:"mt-1.5 space-y-1.5",children:fr.map((o,h)=>t.jsxs("li",{children:[t.jsxs("span",{className:"font-semibold text-fg",children:["[",o.severity,"] Rule ",o.rule,": ",o.title,o.line?` (line ${o.line})`:""]}),t.jsx("pre",{className:"whitespace-pre-wrap break-words font-mono text-[11px]",children:o.evidence})]},`${o.rule}-${h}`))}),t.jsx("button",{type:"button",disabled:F,onClick:()=>void Lt({text:ru(fr,o=>Tc(jc(o))),fromReview:!0}),className:"mt-2 inline-flex items-center rounded border border-border bg-surface px-2 py-0.5 text-[11px] font-medium text-fg-2 hover:bg-surface-muted disabled:opacity-50",children:"Fix these"})]}):null]}):null,Gt&&!A?t.jsxs("div",{className:"flex items-center gap-2 rounded-md border border-no/30 bg-no-soft px-3 py-2 text-[12px] text-no-strong max-md:m-2",children:[t.jsx("span",{className:"min-w-0 flex-1 break-words",children:Gt}),lo!==null&&lo===Gt&&!F?t.jsxs("button",{type:"button",onClick:()=>void hn(),className:"inline-flex shrink-0 items-center gap-1 rounded border border-no/30 bg-surface px-2 py-0.5 text-[11px] font-medium text-no-strong hover:bg-no-soft",children:[t.jsx(gn,{className:"h-3 w-3"})," Retry"]}):null]}):null,fo!==null&&!A?t.jsxs("div",{className:"flex items-center gap-2 rounded-md border border-border bg-surface-muted px-3 py-2 text-[12px] text-fg-2 max-md:m-2",children:[t.jsx("span",{className:"min-w-0 flex-1 break-words",children:"This page was updated outside this browser — loaded the latest published version."}),t.jsxs("button",{type:"button",onClick:()=>{we(fo),tt(null),Se(E)},className:"inline-flex shrink-0 items-center gap-1 rounded border border-border bg-surface px-2 py-0.5 text-[11px] font-medium text-fg hover:bg-surface-muted",children:[t.jsx(pl,{className:"h-3 w-3"})," Keep my local copy"]}),t.jsx("button",{type:"button",onClick:()=>tt(null),"aria-label":"Dismiss",className:"shrink-0 rounded p-0.5 text-fg-3 hover:text-fg",children:t.jsx(ka,{className:"h-3 w-3"})})]}):null,(he||oo)&&!A?t.jsxs("div",{className:"space-y-2 max-md:m-2",children:[t.jsxs("div",{className:"rounded-md border border-border bg-surface-muted px-3 py-2 text-[12px] text-fg-2",children:[he?"AI is unavailable — ":"Code Assist models are unavailable — ",yt==="no_project"?t.jsxs(t.Fragment,{children:["no Code Assist project selected for your account."," ",t.jsx(Mu,{to:"/settings",className:"underline hover:text-fg",children:"Choose one in Settings"}),"."]}):yt==="reauth_required"?"your Code Assist login has expired or is invalid. Reconnect it in Settings.":`could not load models${yt?` (${yt})`:""}. Try again later.`,oo?` ${Ks}`:null]}),yt==="no_project"?t.jsx(Nu,{}):null]}):null,Zo&&!Gt&&!Ci&&!A?t.jsxs("div",{className:"flex items-center gap-2 rounded-md border border-border bg-surface-muted px-3 py-2 text-[12px] text-fg-2 max-md:m-2",children:[t.jsx("span",{className:"min-w-0 flex-1",children:"Aero stopped before finishing — resume to keep going."}),t.jsxs("button",{type:"button",onClick:()=>void hn(),disabled:he||!le,className:"inline-flex shrink-0 items-center gap-1 rounded border border-border bg-surface px-2 py-0.5 text-[11px] font-medium text-fg-2 hover:bg-surface-muted disabled:opacity-50",children:[t.jsx(Sa,{className:"h-3 w-3"})," Resume"]})]}):null,t.jsxs("div",{ref:pe.ref,style:pe.style,className:"relative flex min-h-0 flex-1",children:[t.jsx("div",{id:br,style:G?void 0:{width:Vi},className:D("flex shrink-0 flex-col rounded-lg border border-border bg-surface",hr&&!G&&"invisible absolute inset-y-0 left-0",G&&D("w-full rounded-none border-0 pb-[env(safe-area-inset-bottom)]",ye!=="chat"&&"invisible absolute inset-0"),Qs&&"ring-2 ring-ink"),onDragOver:o=>{A||(o.preventDefault(),Fn(!0))},onDragLeave:()=>Fn(!1),onDrop:o=>{A||(o.preventDefault(),Fn(!1),ln(Array.from(o.dataTransfer.files)))},children:A?t.jsx(bh,{entries:oe.data,isLoading:oe.isLoading,isError:oe.isError,isFetching:oe.isFetching||xo,selectedSha:(Q==null?void 0:Q.sha)??null,onSelect:o=>{rn(o),G&&ke("preview")},onRefresh:li}):t.jsx(Xl,{ref:lt,chat:ft,busy:F,streamText:Zs,streamThought:ei,busyLabel:po?"compacting conversation…":ii?"reviewing the page…":jh(so,ti,ni),busyTool:!!so,emptyState:t.jsxs(t.Fragment,{children:["Describe the page you want to build.",t.jsx("br",{}),"Aero edits the HTML and you preview it live.",t.jsx("br",{}),"Or upload an existing .html file to start from."]}),renderToolItem:o=>Ah(o,Ql(E,o.refs[0]),Jl(E,o.refs[0]),()=>Ac(E,o.refs[0])),afterMessages:ge?t.jsxs("div",{className:"rounded-md border border-border bg-surface-muted px-3 py-2 text-[12px] text-fg-2",children:[t.jsxs("div",{className:"flex items-center gap-1.5",children:[ge.kind==="issues"?t.jsx(gl,{className:"h-3.5 w-3.5 shrink-0 text-warning"}):ge.kind==="pass"?t.jsx(fs,{className:"h-3.5 w-3.5 shrink-0 text-success"}):t.jsx(Ir,{className:"h-3.5 w-3.5 shrink-0 text-fg-3"}),t.jsx("span",{className:"min-w-0 flex-1",children:ge.kind==="issues"?t.jsxs("span",{className:"font-medium text-fg-2",children:["Review found"," ",ge.findings.length===1?"1 thing":`${ge.findings.length} things`," ","to check"]}):ge.kind==="pass"?t.jsxs("span",{className:"text-fg-3",children:[t.jsx("span",{className:"font-medium text-fg-2",children:"Review passed"})," — nothing to flag on this change."]}):t.jsxs("span",{className:"text-fg-3",children:[t.jsx("span",{className:"font-medium text-fg-2",children:"Review didn’t run."})," The build finished normally — only the review failed."]})}),t.jsx("button",{type:"button",onClick:()=>ot(null),"aria-label":"Dismiss review",title:"Dismiss review",className:"shrink-0 rounded p-0.5 text-fg-3 hover:bg-surface hover:text-fg-2",children:t.jsx(ka,{className:"h-3 w-3"})})]}),ge.kind==="issues"?t.jsxs(t.Fragment,{children:[t.jsx("ul",{className:"mt-1.5 space-y-1 pl-5",children:ge.findings.map((o,h)=>t.jsx("li",{className:"list-disc text-fg-2",children:o},h))}),t.jsx("div",{className:"mt-2 pl-5",children:t.jsxs("button",{type:"button",onClick:()=>void Lt({text:Ca(ge.findings),fromReview:!0}),disabled:F||he||!le,className:"inline-flex shrink-0 items-center gap-1 rounded border border-border bg-surface px-2 py-0.5 text-[11px] font-medium text-fg-2 hover:bg-surface-muted disabled:opacity-50",children:[t.jsx(Sa,{className:"h-3 w-3"})," Fix these"]})})]}):null]}):null,canResume:Zo,resumeDisabled:he||!le,onResume:()=>void hn(),onSaveItemEdit:(o,h)=>void yi(o,h),onDeleteItem:o=>void xi(o),input:et,onInputChange:$e,onSend:()=>void Lt(),onStop:mi,composerDisabled:he||!le,sendDisabled:he||!le||ir.length>0||!et.trim()&&ut.length===0||Wo&&!et.trim().startsWith("/"),placeholder:he?"AI unavailable":!le&&ie?"Pick a model to continue — the last one is no longer available":F?"Your message goes in at Aero's next step…":"Ask Aero to build or change something…",slashCommands:Mr,queued:ee.queued,onEditQueued:wi,onRemoveQueued:o=>void ee.take(o),composerMeta:t.jsxs("div",{className:"flex min-w-0 items-center gap-2 text-[11px] text-fg-3",children:[pi||Wo?t.jsx("span",{className:D("tabular truncate",zo&&"font-medium text-no-strong"),title:`Estimated request size: ${Qe(dt)} of ${Qe(ct)} — requests over that are rejected`,children:zo?`${Qe(dt)} / ${Qe(ct)}`:Qe(dt)}):null,t.jsx("span",{className:D("tabular truncate",Vo&&"font-medium text-no-strong"),title:`Approximate context window usage: ${Ra(st)} of ${Yo} tokens (${Go}% left) — run /compact to free it up`,children:Vo?`${Ra(st)} / ${Yo}`:`${Go}% left`})]}),attachmentsBar:t.jsx($c,{attachments:ut,converting:ir,onRemove:lr}),composerLeading:t.jsxs("div",{className:"flex shrink-0 items-center gap-0.5",children:[t.jsx(mh,{choice:W,disabledTools:zt,onDisabledToolsChange:o=>{ao(o),Se(E,{disabledTools:o})},availability:z,mcpRows:re,workspaceSupported:i.supported,reviewer:On,onReviewerChange:o=>{Ln(o),Se(E,{observerModel:o})},effort:In,onEffortChange:o=>{Dn(o),Se(E,{observerThinking:o})}}),t.jsx(ae,{variant:"ghost",size:"sm",onClick:()=>{var o;return(o=Ro.current)==null?void 0:o.click()},disabled:he||!le,title:`Attach ${di}`,className:Fr,children:t.jsx(ml,{className:"h-3.5 w-3.5"})}),t.jsx("input",{ref:Ro,type:"file",multiple:!0,hidden:!0,onChange:ji}),t.jsx(ae,{variant:"ghost",size:"sm",onClick:$o,disabled:he||!le||d==="reloading","aria-label":"Take a picture of the preview and draw on it",title:"Take a picture of the preview, or of a part of it, and draw on it for Aero",className:Fr,children:t.jsx(ps,{className:"h-3.5 w-3.5"})}),t.jsx(Dc,{workspace:i,disabled:F,linkedPath:(la=ve.link)==null?void 0:la.path,menuItems:ve.link?t.jsxs(Dr,{className:"pl-2",onSelect:()=>void ve.unlink(),children:["Unlink ",ve.link.path]}):t.jsx(Dr,{className:"pl-2",onSelect:()=>void ve.linkTo(),children:"Link the page to a file…"})}),t.jsx(Fc,{codeAssistModels:ie?Wt:void 0,disabled:he||!le,onText:o=>{var h;return(h=lt.current)==null?void 0:h.insertAtCaret(o)},onError:U})]}),onPasteFiles:o=>void ln(o)})}),hr||G?null:t.jsx(Lu,{split:pe,controls:br}),t.jsxs("div",{className:D("flex min-w-0 flex-1 flex-col overflow-hidden rounded-lg border border-border bg-surface",!(G&&ye!=="preview")&&"relative",pe.resizing&&"pointer-events-none",G&&D("rounded-none border-0 pb-[env(safe-area-inset-bottom)]",ye!=="preview"&&"invisible absolute inset-0")),children:[A?t.jsxs(t.Fragment,{children:[t.jsx(xh,{entry:Q,canRestore:!!Q&&ne.data!==void 0,onRestore:()=>{ne.data!==void 0&&(we(ne.data),Se(E)),G&&Et(!1),qe()},onExit:qe}),Q?t.jsxs("div",{className:"flex flex-wrap items-center gap-2 border-b border-border px-3 py-1.5",children:[t.jsxs("div",{className:"flex items-center gap-1 rounded-md border border-border bg-surface p-0.5 text-[11px]",children:[t.jsx("button",{type:"button",onClick:()=>er("preview"),className:D("rounded-sm px-2 py-1",We==="preview"?"bg-ink text-white":"text-fg-2 hover:text-fg"),children:"Preview"}),t.jsx("button",{type:"button",onClick:()=>er("diff"),className:D("rounded-sm px-2 py-1",We==="diff"?"bg-ink text-white":"text-fg-2 hover:text-fg"),children:"Diff"})]}),We==="diff"?t.jsxs("div",{className:"flex items-center gap-1 rounded-md border border-border bg-surface p-0.5 text-[11px]",children:[t.jsx("button",{type:"button",onClick:()=>tr("previous"),className:D("rounded-sm px-2 py-1",Ie==="previous"?"bg-surface-muted text-fg":"text-fg-3 hover:text-fg-2"),children:"vs Previous version"}),t.jsx("button",{type:"button",onClick:()=>tr("draft"),className:D("rounded-sm px-2 py-1",Ie==="draft"?"bg-surface-muted text-fg":"text-fg-3 hover:text-fg-2"),children:"vs Current draft"})]}):null]}):null,We==="diff"&&Q?Ie==="previous"&&!Nt?t.jsx("div",{className:"p-4 text-[12px] text-fg-3",children:"This is the first published version — nothing to compare it against."}):Ie==="previous"&&on.isLoading||ne.isLoading?t.jsx("div",{className:"p-4 text-[12px] text-fg-3",children:"Loading diff…"}):Ie==="previous"&&on.isError||ne.isError?t.jsx("div",{className:"p-4 text-[12px] text-no-strong",children:"Failed to load diff."}):Ie==="previous"&&on.data!==void 0&&ne.data!==void 0?t.jsx(Tr,{oldText:on.data,newText:ne.data,oldLabel:`Version from ${new Date(Nt.committed_at).toLocaleString()}`,newLabel:`Version from ${new Date(Q.committed_at).toLocaleString()}`}):Ie==="draft"&&ne.data!==void 0?t.jsx(Tr,{oldText:j,newText:ne.data,oldLabel:"Current draft",newLabel:`Version from ${new Date(Q.committed_at).toLocaleString()}`}):null:We==="preview"?ne.isLoading?t.jsx("div",{className:"p-4 text-[12px] text-fg-3",children:"Loading version…"}):ne.isError?t.jsx("div",{className:"p-4 text-[12px] text-no-strong",children:"Failed to load this version."}):it?t.jsx("div",{className:"flex h-full w-full justify-center overflow-auto bg-surface-muted",children:t.jsx("iframe",{title:"historic version preview",src:it,sandbox:"allow-scripts allow-modals allow-forms allow-popups",className:D("h-full bg-white",Yt==="mobile"&&!G?"w-[390px] shrink-0 border-x border-border":"w-full flex-1")})}):t.jsx("div",{className:"p-4 text-[12px] text-fg-3",children:"Select a version from the list to preview it."}):null]}):Ae?t.jsx(Uu,{state:a.state,draft:!e,flushMessage:a.flushMessage,onRetry:a.refetch}):Le?t.jsxs(t.Fragment,{children:[t.jsx("div",{className:"flex items-center gap-2 border-b border-border px-3 py-1.5",children:t.jsxs("div",{className:"flex items-center gap-1 rounded-md border border-border bg-surface p-0.5 text-[11px]",children:[t.jsx("button",{type:"button",onClick:()=>Wn("code"),className:D("rounded-sm px-2 py-1",qn==="code"?"bg-ink text-white":"text-fg-2 hover:text-fg"),children:"Code"}),t.jsx("button",{type:"button",onClick:()=>Wn("diff"),disabled:!zn,title:zn?void 0:"Diff becomes available once this page has been published",className:D("rounded-sm px-2 py-1 disabled:opacity-50",qn==="diff"?"bg-ink text-white":"text-fg-2 hover:text-fg"),children:"Diff"})]})}),qn==="diff"&&zn?t.jsx(Tr,{oldText:ho,newText:j,oldLabel:"Last published version",newLabel:"Current draft"}):t.jsx(s.Suspense,{fallback:t.jsx("div",{className:"p-3 text-[12px] text-fg-3",children:"Loading editor…"}),children:t.jsx(yh,{value:j,onChange:we,language:"html",className:"flex-1 overflow-auto"})})]}):t.jsx("div",{className:"flex h-full w-full justify-center overflow-auto bg-surface-muted",children:Kn==="restarting"?t.jsx("div",{className:"self-center text-[12px] text-fg-3",children:"Restarting the preview…"}):Kn==="stuck"?t.jsx("div",{className:"max-w-sm self-center px-6 text-center text-[12px] text-fg-2",children:"The preview did not come back: the page is still stuck in its loop inside the browser. Reload this page to end it, once the reply has finished so that it is saved."}):t.jsxs("div",{className:D("relative h-full bg-white",Yt==="mobile"&&!G?"w-[390px] shrink-0 border-x border-border":"w-full flex-1"),children:[t.jsx("iframe",{ref:Rt,title:"preview",src:Ue,sandbox:"allow-scripts allow-modals allow-forms allow-popups",className:"block h-full w-full"},wo),q.mode==="pick"?t.jsx(Ku,{working:q.working,onPick:o=>void q.take(o),onCancel:q.cancel}):null]})}),q.mounted!==null?t.jsx("div",{className:D("absolute inset-0 z-10 flex flex-col bg-surface",!dr&&"opacity-0"),inert:!dr,children:t.jsx(s.Suspense,{fallback:t.jsx("div",{className:"p-3 text-[12px] text-fg-3",children:"Loading the canvas…"}),children:t.jsx(Ch,{shown:dr,load:q.load,onChange:(o,h)=>q.changed({elements:o,files:h}),picture:q.picture,onPlaced:q.placed,onNewPicture:$o,onAdd:async(o,h)=>{const w=await ln([o],h);w&&q.close(),G?ke("chat"):(pe.hidden&&pe.toggleHidden(),w&&window.requestAnimationFrame(()=>{var x;return(x=lt.current)==null?void 0:x.focusComposer()}))},onClose:q.close,onError:U},q.mounted)})}):null]})]}),si?t.jsx(wh,{initialAlias:ri,busy:Ee.isPending,review:!Jt,error:Ee.error?rs(Ee.error):null,onCancel:()=>{Qt(!1),Ee.reset()},onPublish:o=>{oi(o.alias),pr(o)}}):null,nt?t.jsx(gh,{url:nt.url,isNew:nt.isNew,visibility:nt.visibility,waiting:nt.waiting,onClose:()=>{const o=nt;Gn(null),o.isNew&&l(`/builder/${o.id}`,{replace:!0,state:{publishContinuation:!0}})}}):null,co?t.jsx(Ru,{info:co,onEnabled:()=>{Bn(null),U(null),hn()},onClose:()=>Bn(null)}):null]})}const Qh=Object.freeze(Object.defineProperty({__proto__:null,BuilderPage:Rh},Symbol.toStringTag,{value:"Module"}));export{Qh as B,Xh as d};
