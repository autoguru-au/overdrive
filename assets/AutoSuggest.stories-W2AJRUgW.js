import{r as u,h as de,n as P,e as o,a2 as pe,B as E,c as oe,l as Z}from"./iframe-DuyH2foq.js";import{a as ee}from"./argTypes-CX7LiGcd.js";import{F as me}from"./FlexStack-CL6RT_JW.js";import{u as he}from"./useMedia-frImZ7EG.js";import{B as fe}from"./Button-q8prmgAE.js";import{I as X}from"./Icon-DSyMKCDk.js";import{_ as ge}from"./Portal-DgHZB052.js";import{E as ye,P as ve}from"./Positioner-DnrPBp6x.js";import{T as be}from"./Text-D1Ys8QTd.js";/* empty css                                   */import{I as re}from"./XIcon-BgER-5J-.js";import{w as we}from"./withEnhancedInput-C1xGadcv.js";import{I as xe}from"./CaretDownIcon-BdvpTh5F.js";import{I as Ee}from"./CarIcon-Py8CZ35w.js";import"./preload-helper-PPVm8Dsz.js";import"./CheckIcon-E--A7aCr.js";import"./StarIcon-C6GUSH-1.js";import"./PlusIcon-5ZePfOzD.js";import"./CurrencyDollarIcon-DWaJIO-Q.js";import"./AlertCircleIcon-D0yML0DJ.js";import"./NotePencilIcon-BCagjc8j.js";import"./CarMultipleIcon-BnrLKwRF.js";import"./PhoneIcon-CGaBr0_6.js";import"./MagnifyingGlassIcon-D8OO-2Ix.js";import"./flex-DnBnC7vs.js";import"./ProgressSpinner-DNMM6Bsd.js";import"./ProgressSpinner.css-DodHd4Sg.js";import"./Button.css-Db7oCTy3.js";/* empty css                              */import"./resolveResponsiveProps-C7s117NW.js";/* empty css                            */import"./index-C7eh_tjK.js";import"./index-D5q_nOjT.js";/* empty css                                  *//* empty css                                   */import"./withEnhancedInput.css-B8u5yeGm.js";/* empty css                                         */const Ie=()=>u.useEffect(()=>{const e=window.scrollY;return document.documentElement.style.position="fixed",document.documentElement.style.overflow="hidden",document.documentElement.style.maxHeight="100%",document.documentElement.style.width="100%",()=>{document.documentElement.style.position="",document.documentElement.style.overflow="",document.documentElement.style.maxHeight="",document.documentElement.style.width="",window.scrollTo(0,e)}},[]);var Te="xqmg0q0",G={defaults:"xqmg0q1",blockOptions:"xqmg0q2",inlineOptions:"xqmg0q3",inlineOptionsNoScroll:"xqmg0q4"},Se="xqmg0q5",ke="xqmg0q6",Re="xqmg0q7",qe="xqmg0q8",te="xqmg0q9",Ae="xqmg0qa",ae={default:"xqmg0qb",skipped:"xqmg0qc"},Be="xqmg0qd";const Oe=(e,t,n)=>{de&&u.useLayoutEffect(()=>{if(t.current&&n.current&&e>-1){const a=t.current,r=n.current,s=a.offsetParent===r?a.offsetTop:a.offsetTop-r.offsetTop;let{scrollTop:l}=r;const{offsetHeight:c}=r;s<l?l=s:s+a.offsetHeight>l+c&&(l=s+a.offsetHeight-c),l!==l&&(r.scrollTop=l)}},[e,t,n])},Le={clear:"clear",close:"close"},se=(e,t)=>(typeof e=="string"?void 0:e?.[t])??Le[t],Ve=e=>(t,n)=>{switch(n.type){default:case 0:return{isFlyoutOpen:!0,highlightIndex:-1,previewText:null};case 7:case 9:case 1:case 4:return{isFlyoutOpen:!1,highlightIndex:-1,previewText:null};case 3:return{...t,isFlyoutOpen:e.length>-1};case 5:{const a=Y(1,t.highlightIndex,e);return{isFlyoutOpen:!0,highlightIndex:a,previewText:a>-1?e[a].text:null}}case 6:{const a=Y(1,-1,e);if(t.highlightIndex===a)return{isFlyoutOpen:!0,highlightIndex:-1,previewText:null};const r=Y(-1,t.highlightIndex,e);return{isFlyoutOpen:!0,highlightIndex:r,previewText:r>-1?e[r].text:null}}case 8:return{...t,highlightIndex:n.index};case 2:return t.highlightIndex>-1?{highlightIndex:-1,previewText:null,isFlyoutOpen:!1}:t}},D=u.forwardRef(function({autoFocus:t=!1,autoWidth:n=!1,inlineOptions:a=!1,fieldIcon:r,suggestions:s,value:l,onChange:c,onEnter:h,itemRenderer:p=ce,onBlur:i,onFocus:d,onKeyDown:f,onClick:g,...R},V){const I=u.useRef(null),T=u.useRef(l);u.useImperativeHandle(V,()=>I.current);const[S]=he(["desktop"],!1),[y,v]=u.useState(!1),[q,b]=u.useState(!1),O=u.useCallback(()=>{b(!1),v(!1)},[b]);l&&l!==T.current&&(T.current=l,l.payload&&O());const w={suggestions:s,value:T.current,onChange:A=>{A.payload!==void 0&&A.payload!==null&&(b(!1),S||v(!1)),typeof c=="function"&&c(A)},onKeyUp:A=>{A.key==="Enter"&&typeof h=="function"&&(b(!1),v(!1),I.current?.blur(),h(T.current))},itemRenderer:p,onKeyDown:f,onClick:g,onFocus:P.wrapEvent(()=>{v(!0),b(!0)},d),onBlur:P.wrapEvent(()=>v(!1),i),...R};return!a&&!S&&q?o.createElement(Fe,{...w,attach:"NONE",borderMerged:"NONE",isFocused:y,inlineOptions:!0,fieldIcon:r,autoFocus:t,closeModal:O}):o.createElement(ie,{ref:I,...w,isFocused:y,inlineOptions:a,fieldIcon:r,autoFocus:t,autoWidth:n})}),Fe=u.forwardRef(function({closeModal:t,...n},a){const[r,s]=u.useState(!1);return Ie(),u.useEffect(()=>{const l=requestAnimationFrame(()=>s(!0));return()=>{cancelAnimationFrame(l)}},[s]),r?o.createElement(ge,null,o.createElement("div",{className:Te},o.createElement(ie,{ref:a,...n,className:Re,inlineOptions:!0,noScroll:!0}),o.createElement(fe,{minimal:!0,rounded:!0,className:qe,size:"medium","aria-label":se(n.lang,"close"),onClick:t},o.createElement(X,{icon:re})))):null}),ie=u.forwardRef(function({inlineOptions:t=!1,noScroll:n=!1,isFocused:a=!1,size:r,fieldIcon:s,isLoading:l,autoFocus:c,autoWidth:h,suggestions:p,value:i,onChange:d,itemRenderer:f=ce,onBlur:g,onFocus:R,onKeyDown:V,onClick:I,className:T,lang:S,...y},v){const q=u.useRef(null),b=u.useRef(null),O=u.useRef(null),w=pe(),A=u.useMemo(()=>Ve(p),[p]),[m,x]=u.useReducer(A,{highlightIndex:-1,previewText:null,isFlyoutOpen:!1}),K=p.length>0&&m.isFlyoutOpen,U=t||K;return Oe(m.highlightIndex,b,O),o.createElement(E,{role:"combobox","aria-label":y.placeholder,"aria-expanded":K,"aria-owns":U?w:void 0,"aria-controls":U?w:void 0,"aria-haspopup":"listbox",width:"full"},o.createElement(E,{backgroundColor:"white",borderRadius:"sm",className:ke},o.createElement(Ne,{className:T,size:r,isFocused:a,isLoading:l,autoFocus:c,fieldIcon:s,wrapperRef:q,...y,ref:v,lang:typeof S=="string"?S:void 0,clearLabel:se(S,"clear"),"aria-autocomplete":"list","aria-controls":U?w:void 0,"aria-activedescendant":m.highlightIndex>-1?ue(w,m.highlightIndex):void 0,value:m.previewText??i?.text,onReset:()=>{x({type:0}),typeof d=="function"&&d({text:"",payload:void 0})},onChange:L=>{x({type:0}),typeof d=="function"&&d({text:L.target.value,payload:void 0})},onFocus:P.wrapEvent(()=>x({type:3}),R),onBlur:P.wrapEvent(()=>{m.highlightIndex>-1&&m.highlightIndex&&m.previewText===p[m.highlightIndex]?.text&&typeof d=="function"&&d(p[m.highlightIndex]),x({type:4})},g),onKeyDown:P.wrapEvent(L=>{switch(L.key){case"ArrowUp":case"ArrowDown":{L.preventDefault(),x({type:L.key==="ArrowDown"?5:6});return}case"Enter":{m.highlightIndex>-1&&(L.preventDefault(),typeof d=="function"&&d(p[m.highlightIndex])),x({type:2});return}case"Escape":x({type:1})}},V)})),t?o.createElement(ne,{suggestionListRef:O,suggestionListId:w,placeholder:y.placeholder,highlightIndex:m.highlightIndex,suggestions:p,highlightRef:b,itemRenderer:f,className:n?G.inlineOptionsNoScroll:G.inlineOptions,dispatch:x,onChange:d}):o.createElement(Ce,{autoWidth:h,triggerRef:q,alignment:ye.BOTTOM_LEFT,isOpen:K,triggerOffset:1},o.createElement(ne,{className:G.blockOptions,suggestionListRef:O,suggestionListId:w,placeholder:y.placeholder,highlightIndex:m.highlightIndex,suggestions:p,highlightRef:b,itemRenderer:f,dispatch:x,onChange:d})))}),ne=({className:e="",suggestionListId:t,placeholder:n,highlightIndex:a,suggestions:r,highlightRef:s,itemRenderer:l,onChange:c,dispatch:h,suggestionListRef:p})=>o.createElement(E,{as:"ul",ref:p,backgroundColor:"white",className:[G.defaults,e],id:t,"aria-label":n,role:"listbox"},o.createElement("div",{className:te}),r.map((i,d)=>{const f=a===d;return o.createElement(E,{as:"li",key:i.text.concat(String(d)),ref:f?s:void 0,id:ue(t,d),role:"option","aria-selected":f,"aria-label":i.text,className:oe(ae.default,{[ae.skipped]:i.skip}),onMouseDown:g=>g.preventDefault(),onMouseMove:()=>{i.skip||h({type:8,index:d})},onClick:()=>{i.skip||(typeof c=="function"&&c(i),h({type:9}))}},typeof l=="function"&&l({suggestions:r,highlight:f,value:i}))}),o.createElement("div",{className:te})),Ne=we(({field:{className:e,...t},eventHandlers:n,validation:a,suffixed:r,prefixed:s,isLoading:l,fieldIcon:c=xe,isFocused:h,className:p,size:i,clearLabel:d,...f})=>{let g;const R=u.useRef(null),V=u.useCallback(()=>{R.current?.focus()},[]),{onReset:I,...T}=n,S=u.useCallback(q=>{t.ref&&Z(t.ref,q),Z(R,q)},[t]),y=u.useCallback(()=>{typeof I=="function"&&I(),g=setTimeout(()=>R.current?.focus(),100)},[I,g]),v=u.useMemo(()=>l?null:t.value&&h?o.createElement(E,{as:"button",type:"button","aria-label":d,paddingY:i==="small"?"1":"3",paddingRight:i==="small"?"2":"3",flexShrink:0,onMouseDown:y},o.createElement(X,{size:i==="large"?i:"medium",icon:re})):c?o.createElement(E,{flexShrink:0,paddingY:i==="medium"?"3":"2",paddingRight:i==="medium"?"3":"2",onClick:V},o.createElement(X,{size:i==="large"?i:"medium",icon:c})):null,[t.value,l,c,h,y,d]);return u.useEffect(()=>()=>g?clearTimeout(g):void 0,[]),o.createElement(E,{display:"flex",flexWrap:"nowrap",alignItems:"center",justifyContent:"center",className:p},o.createElement(E,{as:"input",flexGrow:1,...T,...t,ref:S,autoCapitalize:"none",spellCheck:"false",autoComplete:"off",className:[e,Se],...f,type:"search"}),v)},{primitiveType:"text",withPrefixIcon:!0,withSuffixIcon:!1}),ue=(e,t)=>`${e}-option-${t}`,Ce=({alignment:e,isOpen:t,triggerOffset:n,triggerRef:a,autoWidth:r,children:s})=>o.createElement(ve,{triggerRef:a,alignment:e,isOpen:t,triggerOffset:n},o.createElement(E,{borderWidth:"1",borderColor:"default",borderRadius:"md",backgroundColor:"white",boxShadow:"4",style:{width:a.current&&!r?a.current.clientWidth:void 0},onMouseDown:l=>l.preventDefault()},s)),ce=({value:e,highlight:t})=>o.createElement(Me,{highlight:t,text:e.text}),Me=({text:e,highlight:t})=>o.createElement("div",{className:oe(Ae,{[Be]:t})},o.createElement(be,{as:"span"},e)),Y=(e,t,n)=>{if(!Array.isArray(n)||n.length===0)return-1;const a=n.length-1;let r=-1,s=-1,l;do{++r;const c=Math.trunc((s===-1?t:s)+e);c<0?s=c>a?0:a:s=c>a?0:c,l=n[s]?.skip??!1}while(l&&r<=a);return r>a?-1:s};try{D.displayName="AutoSuggest",D.__docgenInfo={description:"",displayName:"AutoSuggest",props:{autoFocus:{defaultValue:null,description:"Focus the field when it mounts.",name:"autoFocus",required:!1,type:{name:"boolean"}},autoWidth:{defaultValue:null,description:"Size the suggestion flyout to its content rather than to the field.",name:"autoWidth",required:!1,type:{name:"boolean"}},inlineOptions:{defaultValue:null,description:`Render the suggestions in the page below the field rather than in a
flyout. This also turns off the full-screen view on small screens.`,name:"inlineOptions",required:!1,type:{name:"boolean"}},fieldIcon:{defaultValue:null,description:"Icon at the end of the field while there is nothing to clear. Defaults to a down caret.",name:"fieldIcon",required:!1,type:{name:"IconType"}},value:{defaultValue:null,description:"The current text and, once a suggestion is chosen, its payload.",name:"value",required:!0,type:{name:"AutoSuggestValue<PayloadType> | null"}},suggestions:{defaultValue:null,description:"The suggestions to offer for the current text.",name:"suggestions",required:!0,type:{name:"Suggestions<PayloadType>"}},itemRenderer:{defaultValue:null,description:"Renders one suggestion in the list.",name:"itemRenderer",required:!1,type:{name:"AutoSuggestItemRenderer<PayloadType>"}},lang:{defaultValue:null,description:`Language content override. \`clear\` is the accessible name of the button
that empties the field; \`close\` is the accessible name of the button
that closes the full-screen view on small screens.

A string is still forwarded to the input as the native \`lang\` attribute.
It is one or the other: with an object the input gets no \`lang\`
attribute. Set the language on an element that holds both the field
and the portal's mount point, usually the document root. A wrapper
around the field alone is not enough, because the suggestion flyout
and the full-screen view render in a portal outside it.`,name:"lang",required:!1,type:{name:"AutoSuggestLang"}},onChange:{defaultValue:null,description:"Called as the text changes and when a suggestion is chosen.",name:"onChange",required:!1,type:{name:"((value: AutoSuggestValue<PayloadType>) => void)"}},onEnter:{defaultValue:null,description:"Called with the current value when Enter is pressed.",name:"onEnter",required:!1,type:{name:"((value: AutoSuggestValue<PayloadType>) => void)"}},className:{defaultValue:{value:""},description:"",name:"className",required:!1,type:{name:"string"}},size:{defaultValue:null,description:"",name:"size",required:!1,type:{name:"enum",value:[{value:'"medium"'},{value:'"large"'},{value:'"small"'}]}},disabled:{defaultValue:null,description:"",name:"disabled",required:!1,type:{name:"boolean"}},name:{defaultValue:null,description:"",name:"name",required:!0,type:{name:"string"}},placeholder:{defaultValue:null,description:"",name:"placeholder",required:!0,type:{name:"string"}},id:{defaultValue:null,description:"",name:"id",required:!1,type:{name:"string"}},backgroundColour:{defaultValue:null,description:"@deprecated Use backgroundColor — removed in v5 (DS-2026 major).",name:"backgroundColour",required:!1,type:{name:"enum",value:[{value:'"white"'},{value:'"transparent"'},{value:'"blue900"'},{value:'"blue800"'},{value:'"blue700"'},{value:'"blue600"'},{value:'"blue500"'},{value:'"blue400"'},{value:'"blue300"'},{value:'"blue200"'},{value:'"blue100"'},{value:'"gray900"'},{value:'"gray800"'},{value:'"gray700"'},{value:'"gray600"'},{value:'"gray500"'},{value:'"gray400"'},{value:'"gray300"'},{value:'"gray200"'},{value:'"gray100"'},{value:'"green900"'},{value:'"green800"'},{value:'"green700"'},{value:'"green600"'},{value:'"green500"'},{value:'"green400"'},{value:'"green300"'},{value:'"green200"'},{value:'"green100"'},{value:'"red900"'},{value:'"red800"'},{value:'"red700"'},{value:'"red600"'},{value:'"red500"'},{value:'"red400"'},{value:'"red300"'},{value:'"red200"'},{value:'"red100"'},{value:'"yellow900"'},{value:'"yellow800"'},{value:'"yellow700"'},{value:'"yellow600"'},{value:'"yellow500"'},{value:'"yellow400"'},{value:'"yellow300"'},{value:'"yellow200"'},{value:'"yellow100"'},{value:'"brand"'},{value:'"success"'},{value:'"danger"'},{value:'"warning"'},{value:'"primary"'},{value:'"secondary"'},{value:'"neutral"'},{value:'"shine"'},{value:'"information"'},{value:'"black900"'}]}},notch:{defaultValue:null,description:"",name:"notch",required:!1,type:{name:"boolean"}},testId:{defaultValue:null,description:"The test ID will be rendered as a data attribute `data-testid` on the element for use with test assertions",name:"testId",required:!1,type:{name:"string"}},isLoading:{defaultValue:null,description:"",name:"isLoading",required:!1,type:{name:"boolean"}},attach:{defaultValue:null,description:"",name:"attach",required:!1,type:{name:"enum",value:[{value:'"ALL"'},{value:'"BOTTOM"'},{value:'"LEFT"'},{value:'"NONE"'},{value:'"RIGHT"'},{value:'"TOP"'}]}},borderMerged:{defaultValue:null,description:"",name:"borderMerged",required:!1,type:{name:"enum",value:[{value:'"ALL"'},{value:'"BOTTOM"'},{value:'"LEFT"'},{value:'"NONE"'},{value:'"RIGHT"'},{value:'"TOP"'}]}},isFocused:{defaultValue:null,description:"",name:"isFocused",required:!1,type:{name:"boolean"}},hintText:{defaultValue:null,description:"",name:"hintText",required:!1,type:{name:"ReactNode"}},reserveHintSpace:{defaultValue:null,description:"",name:"reserveHintSpace",required:!1,type:{name:"boolean"}},prefixIcon:{defaultValue:null,description:"",name:"prefixIcon",required:!1,type:{name:"IconType"}},wrapperRef:{defaultValue:null,description:"",name:"wrapperRef",required:!1,type:{name:"Ref<HTMLDivElement>"}},isTouched:{defaultValue:null,description:"",name:"isTouched",required:!1,type:{name:"boolean"}},isValid:{defaultValue:null,description:"",name:"isValid",required:!1,type:{name:"boolean"}},ref:{defaultValue:null,description:"",name:"ref",required:!1,type:{name:"Ref<HTMLInputElement>"}}}}}catch{}const{action:F}=__STORYBOOK_MODULE_ACTIONS__,{expect:B,fn:_e,waitFor:He,within:k}=__STORYBOOK_MODULE_TEST__,$=["Alfa Romeo","Aston Martin","Bentley","BMW","Bugatti","Ferrari","Jaguar","Koenigsegg","Lamborghini","Lotus","Maserati","McLaren","Pontiac","Porsche"].map(e=>({text:e,payload:e})),Pe={NONE:"NONE",TOP:"TOP",RIGHT:"RIGHT",LEFT:"LEFT",BOTTOM:"BOTTOM",ALL:"ALL"},Tt={title:"Forms & Input Fields/Auto Suggest",component:D,decorators:[e=>o.createElement("div",{style:{minHeight:"420px"}},o.createElement(e,null))],args:{value:$[3],suggestions:$,disabled:void 0,name:"text",placeholder:"Pick an exotic car brand",isValid:void 0,isTouched:void 0,isLoading:void 0,isFocused:void 0,reserveHintSpace:void 0,hintText:"",notch:!0,prefixIcon:Ee,onReset:()=>F("onReset")(),onChange:e=>F("onChange")(e),onEnter:e=>F("onEnter")(e),onFocus:e=>F("onFocus")(e),onBlur:e=>F("onBlur")(e)},argTypes:{value:{options:{unselected:null,...Object.fromEntries($.map(e=>[e.text,e]))},defaultValue:null,control:{type:"select"}},attach:{defaultValue:"NONE",description:"Input attach",options:Object.values(Pe),control:{type:"select"}},fieldIcon:{defaultValue:null,description:"Input field Icon",...ee},prefixIcon:{defaultValue:null,description:"Input prefix Icon",...ee},wrapperRef:{control:{disable:!0}},ref:{control:{disable:!0}}}},N={},z={args:{size:"large"}},j={args:{size:"small"}},W={args:{isLoading:!0}},C={tags:["test","!autodocs","skip-themes"],parameters:{a11y:{test:"error"},chromatic:{disableSnapshot:!0}}},M={tags:["test","!autodocs","skip-themes"],parameters:{a11y:{test:"error"},chromatic:{disableSnapshot:!0}},play:async({canvasElement:e,userEvent:t})=>{const n=k(e).getByRole("searchbox");await t.click(n);const a=k(document.body);await He(async()=>{await B(a.getByRole("listbox")).toBeVisible()}),await B(a.getAllByRole("option").length).toBeGreaterThan(0)}},le={clear:"Eingabe löschen",close:"Vollbildansicht schließen"},J={clear:"入力内容をクリア",close:"全画面表示を閉じる"},Q=e=>{const{width:t,height:n}=e.getBoundingClientRect();return{width:t,height:n}},_={args:{lang:le,placeholder:"Automarke auswählen"},play:async({canvasElement:e,userEvent:t})=>{const[n]=k(e).getAllByRole("searchbox");await t.click(n);const[a]=await k(document.body).findAllByRole("button",{name:le.clear});await B(a).toBeVisible()}},H={args:{lang:J,onChange:_e()},tags:["test","!autodocs","skip-themes"],parameters:{chromatic:{disableSnapshot:!0}},render:e=>o.createElement(me,{gap:"6"},o.createElement(D,{...e,name:"reference",lang:void 0}),o.createElement(D,{...e})),play:async({args:e,canvasElement:t,step:n,userEvent:a})=>{const r=k(t),[s,l]=r.getAllByRole("combobox"),[c,h]=r.getAllByRole("searchbox");let p=Q(l);await n("the clear button takes its name from lang",async()=>{await a.click(h);const[i]=await k(l).findAllByRole("button",{name:J.clear});await B(i).toBeVisible(),p=Q(l)}),await n("the default holds without lang",async()=>{await a.click(c);const[i]=await k(s).findAllByRole("button",{name:"clear"});await B(i).toBeVisible()}),await n("a translated label leaves the box unchanged",async()=>{await B(p).toEqual(Q(s))}),await n("the translated clear button empties the field",async()=>{await a.click(h);const[i]=await k(l).findAllByRole("button",{name:J.clear});await a.click(i),await B(e.onChange).toHaveBeenLastCalledWith({text:"",payload:void 0})})}};N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:"{}",...N.parameters?.docs?.source},description:{story:`Additional examples of shared input field states and variants can be seen in
[Text Input](/docs/forms-input-fields-text-input--docs)`,...N.parameters?.docs?.description}}};z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'large'
  }
}`,...z.parameters?.docs?.source}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'small'
  }
}`,...j.parameters?.docs?.source}}};W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  args: {
    isLoading: true
  }
}`,...W.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  tags: ['test', '!autodocs', 'skip-themes'],
  parameters: {
    a11y: {
      test: 'error'
    },
    chromatic: {
      disableSnapshot: true
    }
  }
}`,...C.parameters?.docs?.source},description:{story:"Axe cover for the collapsed combobox, where the listbox is not in the DOM.",...C.parameters?.docs?.description}}};M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  tags: ['test', '!autodocs', 'skip-themes'],
  parameters: {
    a11y: {
      test: 'error'
    },
    chromatic: {
      disableSnapshot: true
    }
  },
  play: async ({
    canvasElement,
    userEvent
  }) => {
    const input = within(canvasElement).getByRole('searchbox');
    await userEvent.click(input);
    const portal = within(document.body);
    await waitFor(async () => {
      await expect(portal.getByRole('listbox')).toBeVisible();
    });
    await expect(portal.getAllByRole('option').length).toBeGreaterThan(0);
  }
}`,...M.parameters?.docs?.source},description:{story:"Axe cover for the open suggestion list. The flyout renders through a `Portal`\nand only above the `desktop` breakpoint, so queries go through\n`document.body` and the browser project runs at a desktop viewport.",...M.parameters?.docs?.description}}};_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    lang: germanLabels,
    placeholder: 'Automarke auswählen'
  },
  play: async ({
    canvasElement,
    userEvent
  }) => {
    const [input] = within(canvasElement).getAllByRole('searchbox');
    await userEvent.click(input);
    const [clear] = await within(document.body).findAllByRole('button', {
      name: germanLabels.clear
    });
    await expect(clear).toBeVisible();
  }
}`,..._.parameters?.docs?.source},description:{story:"`lang` replaces the two labels the component owns: `clear` names the button\nthat empties a focused field, and `close` names the button that closes the\nfull-screen view on small screens. Neither is visible text. The story\nfocuses the field so the clear button is on screen; below the `desktop`\nbreakpoint the close button joins it.",..._.parameters?.docs?.description}}};H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  args: {
    lang: japaneseLabels,
    onChange: fn()
  },
  // Out of Chromatic and theme runs: \`TranslatedLabels\` already snapshots the
  // translated labels, and this play function checks names and box sizes,
  // which no theme changes.
  tags: ['test', '!autodocs', 'skip-themes'],
  parameters: {
    chromatic: {
      disableSnapshot: true
    }
  },
  render: args => <FlexStack gap="6">
            <AutoSuggest {...args} name="reference" lang={undefined} />
            <AutoSuggest {...args} />
        </FlexStack>,
  play: async ({
    args,
    canvasElement,
    step,
    userEvent
  }) => {
    const canvas = within(canvasElement);
    const [reference, translated] = canvas.getAllByRole('combobox');
    const [referenceInput, translatedInput] = canvas.getAllByRole('searchbox');
    let translatedBox = boxSize(translated);
    await step('the clear button takes its name from lang', async () => {
      await userEvent.click(translatedInput);
      const [clear] = await within(translated).findAllByRole('button', {
        name: japaneseLabels.clear
      });
      await expect(clear).toBeVisible();
      translatedBox = boxSize(translated);
    });
    await step('the default holds without lang', async () => {
      await userEvent.click(referenceInput);
      const [clear] = await within(reference).findAllByRole('button', {
        name: 'clear'
      });
      await expect(clear).toBeVisible();
    });
    await step('a translated label leaves the box unchanged', async () => {
      await expect(translatedBox).toEqual(boxSize(reference));
    });
    await step('the translated clear button empties the field', async () => {
      await userEvent.click(translatedInput);
      const [clear] = await within(translated).findAllByRole('button', {
        name: japaneseLabels.clear
      });
      await userEvent.click(clear);
      await expect(args.onChange).toHaveBeenLastCalledWith({
        text: '',
        payload: undefined
      });
    });
  }
}`,...H.parameters?.docs?.source},description:{story:"The first field keeps the English defaults and the second takes its labels\nfrom `lang`, so the two boxes can be compared. The `close` label only\nrenders below the `desktop` breakpoint and is covered by the unit spec.",...H.parameters?.docs?.description}}};const St=["Standard","LargeSize","SmallSize","Loading","A11yClosedList","A11yOpenList","TranslatedLabels","TranslatedLabelsInteractionTest"];export{C as A11yClosedList,M as A11yOpenList,z as LargeSize,W as Loading,j as SmallSize,N as Standard,_ as TranslatedLabels,H as TranslatedLabelsInteractionTest,St as __namedExportsOrder,Tt as default};
