import{r as c,h as de,m as P,e as l,a2 as pe,B as E,c as le,l as Z}from"./iframe-CsIbpVR9.js";import{a as ee}from"./argTypes-oTIvL511.js";import{F as me}from"./FlexStack-rGHCEo-Z.js";import{u as he}from"./useMedia-BTFEXs6w.js";import{B as fe}from"./Button-CQzc1tnn.js";import{I as X}from"./Icon-BEhcLX5f.js";import{_ as ge}from"./Portal-C1Pmv0Mp.js";import{E as ye,P as be}from"./Positioner-8edndhjf.js";import{T as xe}from"./Text-BXY7t-Il.js";/* empty css                                   */import{I as re}from"./XIcon-BU8ZBmL8.js";import{w as we}from"./withEnhancedInput-1nB_DL5Z.js";import{I as ve}from"./CaretDownIcon-Xp9WkFC8.js";import{I as Ee}from"./CarIcon-CjXsEjYD.js";import"./preload-helper-PPVm8Dsz.js";import"./CheckIcon-DVu7YOrC.js";import"./StarIcon-CVXdOsdf.js";import"./PlusIcon-Bpd22-Ja.js";import"./CurrencyDollarIcon-CNg66Hu5.js";import"./AlertCircleIcon-CmUcRvrg.js";import"./NotePencilIcon-Cg3MMlDl.js";import"./CarMultipleIcon-D3lOOghL.js";import"./PhoneIcon-DFWYiOm5.js";import"./MagnifyingGlassIcon-CsmHV69C.js";import"./flex-DsTdfUO9.js";import"./ProgressSpinner-CXJIb-nJ.js";import"./ProgressSpinner.css-4v1G0w3L.js";import"./Button.css-DubgH8LO.js";/* empty css                              */import"./resolveResponsiveProps-CP_q2s1w.js";/* empty css                            */import"./index-DX2l73Fv.js";import"./index-DFzIV39n.js";/* empty css                                  *//* empty css                                   */import"./withEnhancedInput.css-B7JntXUL.js";/* empty css                                         */const Ie=()=>c.useEffect(()=>{const e=window.scrollY;return document.documentElement.style.position="fixed",document.documentElement.style.overflow="hidden",document.documentElement.style.maxHeight="100%",document.documentElement.style.width="100%",()=>{document.documentElement.style.position="",document.documentElement.style.overflow="",document.documentElement.style.maxHeight="",document.documentElement.style.width="",window.scrollTo(0,e)}},[]);var Te="xqmg0q0",G={defaults:"xqmg0q1",blockOptions:"xqmg0q2",inlineOptions:"xqmg0q3",inlineOptionsNoScroll:"xqmg0q4"},Se="xqmg0q5",ke="xqmg0q6",Re="xqmg0q7",qe="xqmg0q8",te="xqmg0q9",Ae="xqmg0qa",ae={default:"xqmg0qb",skipped:"xqmg0qc"},Be="xqmg0qd";const Oe=(e,t,n)=>{de&&c.useLayoutEffect(()=>{if(t.current&&n.current&&e>-1){const a=t.current,r=n.current,s=a.offsetParent===r?a.offsetTop:a.offsetTop-r.offsetTop;let{scrollTop:o}=r;const{offsetHeight:u}=r;s<o?o=s:s+a.offsetHeight>o+u&&(o=s+a.offsetHeight-u),o!==o&&(r.scrollTop=o)}},[e,t,n])},Le={clear:"clear",close:"close"},se=(e,t)=>(typeof e=="string"?void 0:e?.[t])??Le[t],Ve=e=>(t,n)=>{switch(n.type){default:case 0:return{isFlyoutOpen:!0,highlightIndex:-1,previewText:null};case 7:case 9:case 1:case 4:return{isFlyoutOpen:!1,highlightIndex:-1,previewText:null};case 3:return{...t,isFlyoutOpen:e.length>-1};case 5:{const a=Y(1,t.highlightIndex,e);return{isFlyoutOpen:!0,highlightIndex:a,previewText:a>-1?e[a].text:null}}case 6:{const a=Y(1,-1,e);if(t.highlightIndex===a)return{isFlyoutOpen:!0,highlightIndex:-1,previewText:null};const r=Y(-1,t.highlightIndex,e);return{isFlyoutOpen:!0,highlightIndex:r,previewText:r>-1?e[r].text:null}}case 8:return{...t,highlightIndex:n.index};case 2:return t.highlightIndex>-1?{highlightIndex:-1,previewText:null,isFlyoutOpen:!1}:t}},D=c.forwardRef(function({autoFocus:t=!1,autoWidth:n=!1,inlineOptions:a=!1,fieldIcon:r,suggestions:s,value:o,onChange:u,onEnter:h,itemRenderer:p=ue,onBlur:i,onFocus:d,onKeyDown:f,onClick:g,...R},V){const I=c.useRef(null),T=c.useRef(o);c.useImperativeHandle(V,()=>I.current);const[S]=he(["desktop"],!1),[y,b]=c.useState(!1),[q,x]=c.useState(!1),O=c.useCallback(()=>{x(!1),b(!1)},[x]);o&&o!==T.current&&(T.current=o,o.payload&&O());const w={suggestions:s,value:T.current,onChange:A=>{A.payload!==void 0&&A.payload!==null&&(x(!1),S||b(!1)),typeof u=="function"&&u(A)},onKeyUp:A=>{A.key==="Enter"&&typeof h=="function"&&(x(!1),b(!1),I.current?.blur(),h(T.current))},itemRenderer:p,onKeyDown:f,onClick:g,onFocus:P.wrapEvent(()=>{b(!0),x(!0)},d),onBlur:P.wrapEvent(()=>b(!1),i),...R};return!a&&!S&&q?l.createElement(Fe,{...w,attach:"NONE",borderMerged:"NONE",isFocused:y,inlineOptions:!0,fieldIcon:r,autoFocus:t,closeModal:O}):l.createElement(ie,{ref:I,...w,isFocused:y,inlineOptions:a,fieldIcon:r,autoFocus:t,autoWidth:n})}),Fe=c.forwardRef(function({closeModal:t,...n},a){const[r,s]=c.useState(!1);return Ie(),c.useEffect(()=>{const o=requestAnimationFrame(()=>s(!0));return()=>{cancelAnimationFrame(o)}},[s]),r?l.createElement(ge,null,l.createElement("div",{className:Te},l.createElement(ie,{ref:a,...n,className:Re,inlineOptions:!0,noScroll:!0}),l.createElement(fe,{minimal:!0,rounded:!0,className:qe,size:"medium","aria-label":se(n.lang,"close"),onClick:t},l.createElement(X,{icon:re})))):null}),ie=c.forwardRef(function({inlineOptions:t=!1,noScroll:n=!1,isFocused:a=!1,size:r,fieldIcon:s,isLoading:o,autoFocus:u,autoWidth:h,suggestions:p,value:i,onChange:d,itemRenderer:f=ue,onBlur:g,onFocus:R,onKeyDown:V,onClick:I,className:T,lang:S,...y},b){const q=c.useRef(null),x=c.useRef(null),O=c.useRef(null),w=pe(),A=c.useMemo(()=>Ve(p),[p]),[m,v]=c.useReducer(A,{highlightIndex:-1,previewText:null,isFlyoutOpen:!1}),K=p.length>0&&m.isFlyoutOpen,U=t||K;return Oe(m.highlightIndex,x,O),l.createElement(E,{role:"combobox","aria-label":y.placeholder,"aria-expanded":K,"aria-owns":U?w:void 0,"aria-controls":U?w:void 0,"aria-haspopup":"listbox",width:"full"},l.createElement(E,{backgroundColor:"white",borderRadius:"sm",className:ke},l.createElement(Ne,{className:T,size:r,isFocused:a,isLoading:o,autoFocus:u,fieldIcon:s,wrapperRef:q,...y,ref:b,lang:typeof S=="string"?S:void 0,clearLabel:se(S,"clear"),"aria-autocomplete":"list","aria-controls":U?w:void 0,"aria-activedescendant":m.highlightIndex>-1?ce(w,m.highlightIndex):void 0,value:m.previewText??i?.text,onReset:()=>{v({type:0}),typeof d=="function"&&d({text:"",payload:void 0})},onChange:L=>{v({type:0}),typeof d=="function"&&d({text:L.target.value,payload:void 0})},onFocus:P.wrapEvent(()=>v({type:3}),R),onBlur:P.wrapEvent(()=>{m.highlightIndex>-1&&m.highlightIndex&&m.previewText===p[m.highlightIndex]?.text&&typeof d=="function"&&d(p[m.highlightIndex]),v({type:4})},g),onKeyDown:P.wrapEvent(L=>{switch(L.key){case"ArrowUp":case"ArrowDown":{L.preventDefault(),v({type:L.key==="ArrowDown"?5:6});return}case"Enter":{m.highlightIndex>-1&&(L.preventDefault(),typeof d=="function"&&d(p[m.highlightIndex])),v({type:2});return}case"Escape":v({type:1})}},V)})),t?l.createElement(ne,{suggestionListRef:O,suggestionListId:w,placeholder:y.placeholder,highlightIndex:m.highlightIndex,suggestions:p,highlightRef:x,itemRenderer:f,className:n?G.inlineOptionsNoScroll:G.inlineOptions,dispatch:v,onChange:d}):l.createElement(Ce,{autoWidth:h,triggerRef:q,alignment:ye.BOTTOM_LEFT,isOpen:K,triggerOffset:1},l.createElement(ne,{className:G.blockOptions,suggestionListRef:O,suggestionListId:w,placeholder:y.placeholder,highlightIndex:m.highlightIndex,suggestions:p,highlightRef:x,itemRenderer:f,dispatch:v,onChange:d})))}),ne=({className:e="",suggestionListId:t,placeholder:n,highlightIndex:a,suggestions:r,highlightRef:s,itemRenderer:o,onChange:u,dispatch:h,suggestionListRef:p})=>l.createElement(E,{as:"ul",ref:p,backgroundColor:"white",className:[G.defaults,e],id:t,"aria-label":n,role:"listbox"},l.createElement("div",{className:te}),r.map((i,d)=>{const f=a===d;return l.createElement(E,{as:"li",key:i.text.concat(String(d)),ref:f?s:void 0,id:ce(t,d),role:"option","aria-selected":f,"aria-label":i.text,className:le(ae.default,{[ae.skipped]:i.skip}),onMouseDown:g=>g.preventDefault(),onMouseMove:()=>{i.skip||h({type:8,index:d})},onClick:()=>{i.skip||(typeof u=="function"&&u(i),h({type:9}))}},typeof o=="function"&&o({suggestions:r,highlight:f,value:i}))}),l.createElement("div",{className:te})),Ne=we(({field:{className:e,...t},eventHandlers:n,validation:a,suffixed:r,prefixed:s,isLoading:o,fieldIcon:u=ve,isFocused:h,className:p,size:i,clearLabel:d,...f})=>{let g;const R=c.useRef(null),V=c.useCallback(()=>{R.current?.focus()},[]),{onReset:I,...T}=n,S=c.useCallback(q=>{t.ref&&Z(t.ref,q),Z(R,q)},[t]),y=c.useCallback(()=>{typeof I=="function"&&I(),g=setTimeout(()=>R.current?.focus(),100)},[I,g]),b=c.useMemo(()=>o?null:t.value&&h?l.createElement(E,{as:"button",type:"button","aria-label":d,paddingY:i==="small"?"1":"3",paddingRight:i==="small"?"2":"3",flexShrink:0,onMouseDown:y},l.createElement(X,{size:i==="large"?i:"medium",icon:re})):u?l.createElement(E,{flexShrink:0,paddingY:i==="medium"?"3":"2",paddingRight:i==="medium"?"3":"2",onClick:V},l.createElement(X,{size:i==="large"?i:"medium",icon:u})):null,[t.value,o,u,h,y,d]);return c.useEffect(()=>()=>g?clearTimeout(g):void 0,[]),l.createElement(E,{display:"flex",flexWrap:"nowrap",alignItems:"center",justifyContent:"center",className:p},l.createElement(E,{as:"input",flexGrow:1,...T,...t,ref:S,autoCapitalize:"none",spellCheck:"false",autoComplete:"off",className:[e,Se],...f,type:"search"}),b)},{primitiveType:"text",withPrefixIcon:!0,withSuffixIcon:!1}),ce=(e,t)=>`${e}-option-${t}`,Ce=({alignment:e,isOpen:t,triggerOffset:n,triggerRef:a,autoWidth:r,children:s})=>l.createElement(be,{triggerRef:a,alignment:e,isOpen:t,triggerOffset:n},l.createElement(E,{borderWidth:"1",borderColor:"default",borderRadius:"md",backgroundColor:"white",boxShadow:"4",style:{width:a.current&&!r?a.current.clientWidth:void 0},onMouseDown:o=>o.preventDefault()},s)),ue=({value:e,highlight:t})=>l.createElement(Me,{highlight:t,text:e.text}),Me=({text:e,highlight:t})=>l.createElement("div",{className:le(Ae,{[Be]:t})},l.createElement(xe,{as:"span"},e)),Y=(e,t,n)=>{if(!Array.isArray(n)||n.length===0)return-1;const a=n.length-1;let r=-1,s=-1,o;do{++r;const u=Math.trunc((s===-1?t:s)+e);u<0?s=u>a?0:a:s=u>a?0:u,o=n[s]?.skip??!1}while(o&&r<=a);return r>a?-1:s};try{D.displayName="AutoSuggest",D.__docgenInfo={description:"",displayName:"AutoSuggest",props:{autoFocus:{defaultValue:null,description:"Focus the field when it mounts.",name:"autoFocus",required:!1,type:{name:"boolean"}},autoWidth:{defaultValue:null,description:"Size the suggestion flyout to its content rather than to the field.",name:"autoWidth",required:!1,type:{name:"boolean"}},inlineOptions:{defaultValue:null,description:`Render the suggestions in the page below the field rather than in a
flyout. This also turns off the full-screen view on small screens.`,name:"inlineOptions",required:!1,type:{name:"boolean"}},fieldIcon:{defaultValue:null,description:"Icon at the end of the field while there is nothing to clear. Defaults to a down caret.",name:"fieldIcon",required:!1,type:{name:"IconType"}},value:{defaultValue:null,description:"The current text and, once a suggestion is chosen, its payload.",name:"value",required:!0,type:{name:"AutoSuggestValue<PayloadType> | null"}},suggestions:{defaultValue:null,description:"The suggestions to offer for the current text.",name:"suggestions",required:!0,type:{name:"Suggestions<PayloadType>"}},itemRenderer:{defaultValue:null,description:"Renders one suggestion in the list.",name:"itemRenderer",required:!1,type:{name:"AutoSuggestItemRenderer<PayloadType>"}},lang:{defaultValue:null,description:`Language content override. \`clear\` is the accessible name of the button
that empties the field; \`close\` is the accessible name of the button
that closes the full-screen view on small screens.

A string is still forwarded to the input as the native \`lang\` attribute.
It is one or the other: with an object the input gets no \`lang\`
attribute. Set the language on an element that holds both the field
and the portal's mount point, usually the document root. A wrapper
around the field alone is not enough, because the suggestion flyout
and the full-screen view render in a portal outside it.`,name:"lang",required:!1,type:{name:"AutoSuggestLang"}},onChange:{defaultValue:null,description:"Called as the text changes and when a suggestion is chosen.",name:"onChange",required:!1,type:{name:"((value: AutoSuggestValue<PayloadType>) => void)"}},onEnter:{defaultValue:null,description:"Called with the current value when Enter is pressed.",name:"onEnter",required:!1,type:{name:"((value: AutoSuggestValue<PayloadType>) => void)"}},className:{defaultValue:{value:""},description:"",name:"className",required:!1,type:{name:"string"}},size:{defaultValue:null,description:"",name:"size",required:!1,type:{name:"enum",value:[{value:'"medium"'},{value:'"large"'},{value:'"small"'}]}},disabled:{defaultValue:null,description:"",name:"disabled",required:!1,type:{name:"boolean"}},name:{defaultValue:null,description:"",name:"name",required:!0,type:{name:"string"}},placeholder:{defaultValue:null,description:"",name:"placeholder",required:!0,type:{name:"string"}},id:{defaultValue:null,description:"",name:"id",required:!1,type:{name:"string"}},backgroundColour:{defaultValue:null,description:"@deprecated Use backgroundColor — removed in v5 (DS-2026 major).",name:"backgroundColour",required:!1,type:{name:"string"}},notch:{defaultValue:null,description:"",name:"notch",required:!1,type:{name:"boolean"}},testId:{defaultValue:null,description:"The test ID will be rendered as a data attribute `data-testid` on the element for use with test assertions",name:"testId",required:!1,type:{name:"string"}},isLoading:{defaultValue:null,description:"",name:"isLoading",required:!1,type:{name:"boolean"}},attach:{defaultValue:null,description:"",name:"attach",required:!1,type:{name:"enum",value:[{value:'"ALL"'},{value:'"BOTTOM"'},{value:'"LEFT"'},{value:'"NONE"'},{value:'"RIGHT"'},{value:'"TOP"'}]}},borderMerged:{defaultValue:null,description:"",name:"borderMerged",required:!1,type:{name:"enum",value:[{value:'"ALL"'},{value:'"BOTTOM"'},{value:'"LEFT"'},{value:'"NONE"'},{value:'"RIGHT"'},{value:'"TOP"'}]}},isFocused:{defaultValue:null,description:"",name:"isFocused",required:!1,type:{name:"boolean"}},hintText:{defaultValue:null,description:"",name:"hintText",required:!1,type:{name:"ReactNode"}},reserveHintSpace:{defaultValue:null,description:"",name:"reserveHintSpace",required:!1,type:{name:"boolean"}},prefixIcon:{defaultValue:null,description:"",name:"prefixIcon",required:!1,type:{name:"IconType"}},wrapperRef:{defaultValue:null,description:"",name:"wrapperRef",required:!1,type:{name:"Ref<HTMLDivElement>"}},isTouched:{defaultValue:null,description:"",name:"isTouched",required:!1,type:{name:"boolean"}},isValid:{defaultValue:null,description:"",name:"isValid",required:!1,type:{name:"boolean"}},ref:{defaultValue:null,description:"",name:"ref",required:!1,type:{name:"Ref<HTMLInputElement>"}}}}}catch{}const{action:F}=__STORYBOOK_MODULE_ACTIONS__,{expect:B,fn:_e,waitFor:He,within:k}=__STORYBOOK_MODULE_TEST__,$=["Alfa Romeo","Aston Martin","Bentley","BMW","Bugatti","Ferrari","Jaguar","Koenigsegg","Lamborghini","Lotus","Maserati","McLaren","Pontiac","Porsche"].map(e=>({text:e,payload:e})),Pe={NONE:"NONE",TOP:"TOP",RIGHT:"RIGHT",LEFT:"LEFT",BOTTOM:"BOTTOM",ALL:"ALL"},Tt={title:"Forms & Input Fields/Auto Suggest",component:D,decorators:[e=>l.createElement("div",{style:{minHeight:"420px"}},l.createElement(e,null))],args:{value:$[3],suggestions:$,disabled:void 0,name:"text",placeholder:"Pick an exotic car brand",isValid:void 0,isTouched:void 0,isLoading:void 0,isFocused:void 0,reserveHintSpace:void 0,hintText:"",notch:!0,prefixIcon:Ee,onReset:()=>F("onReset")(),onChange:e=>F("onChange")(e),onEnter:e=>F("onEnter")(e),onFocus:e=>F("onFocus")(e),onBlur:e=>F("onBlur")(e)},argTypes:{value:{options:{unselected:null,...Object.fromEntries($.map(e=>[e.text,e]))},defaultValue:null,control:{type:"select"}},attach:{defaultValue:"NONE",description:"Input attach",options:Object.values(Pe),control:{type:"select"}},fieldIcon:{defaultValue:null,description:"Input field Icon",...ee},prefixIcon:{defaultValue:null,description:"Input prefix Icon",...ee},wrapperRef:{control:{disable:!0}},ref:{control:{disable:!0}}}},N={},z={args:{size:"large"}},j={args:{size:"small"}},W={args:{isLoading:!0}},C={tags:["test","!autodocs","skip-themes"],parameters:{a11y:{test:"error"},chromatic:{disableSnapshot:!0}}},M={tags:["test","!autodocs","skip-themes"],parameters:{a11y:{test:"error"},chromatic:{disableSnapshot:!0}},play:async({canvasElement:e,userEvent:t})=>{const n=k(e).getByRole("searchbox");await t.click(n);const a=k(document.body);await He(async()=>{await B(a.getByRole("listbox")).toBeVisible()}),await B(a.getAllByRole("option").length).toBeGreaterThan(0)}},oe={clear:"Eingabe löschen",close:"Vollbildansicht schließen"},J={clear:"入力内容をクリア",close:"全画面表示を閉じる"},Q=e=>{const{width:t,height:n}=e.getBoundingClientRect();return{width:t,height:n}},_={args:{lang:oe,placeholder:"Automarke auswählen"},play:async({canvasElement:e,userEvent:t})=>{const[n]=k(e).getAllByRole("searchbox");await t.click(n);const[a]=await k(document.body).findAllByRole("button",{name:oe.clear});await B(a).toBeVisible()}},H={args:{lang:J,onChange:_e()},tags:["test","!autodocs","skip-themes"],parameters:{chromatic:{disableSnapshot:!0}},render:e=>l.createElement(me,{gap:"6"},l.createElement(D,{...e,name:"reference",lang:void 0}),l.createElement(D,{...e})),play:async({args:e,canvasElement:t,step:n,userEvent:a})=>{const r=k(t),[s,o]=r.getAllByRole("combobox"),[u,h]=r.getAllByRole("searchbox");let p=Q(o);await n("the clear button takes its name from lang",async()=>{await a.click(h);const[i]=await k(o).findAllByRole("button",{name:J.clear});await B(i).toBeVisible(),p=Q(o)}),await n("the default holds without lang",async()=>{await a.click(u);const[i]=await k(s).findAllByRole("button",{name:"clear"});await B(i).toBeVisible()}),await n("a translated label leaves the box unchanged",async()=>{await B(p).toEqual(Q(s))}),await n("the translated clear button empties the field",async()=>{await a.click(h);const[i]=await k(o).findAllByRole("button",{name:J.clear});await a.click(i),await B(e.onChange).toHaveBeenLastCalledWith({text:"",payload:void 0})})}};N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:"{}",...N.parameters?.docs?.source},description:{story:`Additional examples of shared input field states and variants can be seen in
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
