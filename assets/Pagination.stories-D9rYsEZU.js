import{r as l,B as P,c as z,t as I,p as R,e as h}from"./iframe-CUFOCTfl.js";import{i as q}from"./flex-CRfLlfDS.js";import{I as j}from"./Icon-mZE1044T.js";/* empty css                                  */import{I as D}from"./CaretLeftIcon-Cgv1Cgdo.js";import{I as O}from"./CaretRightIcon-C3twNeuU.js";import"./preload-helper-PPVm8Dsz.js";import"./resolveResponsiveProps-DkWOd-cN.js";/* empty css                            */var N="_9nf7kx0",M="_9nf7kx1",H="_9nf7kx2";const _=({className:e="",selected:t=!1,gap:a=!1,children:n,disabled:o,onClick:r})=>{let s="transparent";return t?s="green900":o&&(s="gray200"),l.createElement(P,{as:"button",backgroundColor:s,display:"flex",overflow:"hidden",alignItems:"center",flexDirection:"row",justifyContent:"center",textAlign:"center",borderRadius:"pill",pointerEvents:o?"none":void 0,className:z(e,I({colour:t?"white":"light",size:"3",weight:"bold"}),{[M]:t,[N]:a,[H]:!a}),onClick:r},a?"...":n)};try{_.displayName="Bubble",_.__docgenInfo={description:"",displayName:"Bubble",props:{selected:{defaultValue:{value:"false"},description:"",name:"selected",required:!1,type:{name:"boolean"}},disabled:{defaultValue:null,description:"",name:"disabled",required:!1,type:{name:"boolean"}},gap:{defaultValue:{value:"false"},description:"",name:"gap",required:!1,type:{name:"boolean"}},onClick:{defaultValue:null,description:"",name:"onClick",required:!1,type:{name:"MouseEventHandler<HTMLButtonElement>"}},className:{defaultValue:{value:""},description:"",name:"className",required:!1,type:{name:"string"}}}}}catch{}const A={label:"pagination",next:"navigate forward",prev:"navigate back"},E=({icon:e,disabled:t,label:a="",onClick:n=R})=>l.createElement(P,{as:"button","aria-disabled":t,"aria-label":a,display:"flex",overflow:"hidden",alignItems:"center",flexDirection:"row",justifyContent:"center",textAlign:"center",borderRadius:"pill",padding:"2",userSelect:"none",pointerEvents:t?"none":void 0,className:z(I({colour:"light"}),{[N]:t}),onClick:n},l.createElement(j,{size:"medium",icon:e})),F=({placeholderBubblesNum:e=3})=>l.createElement("span",{className:q({gap:"3"})},l.createElement(E,{disabled:!0,icon:D}),Array.from({length:e}).fill("").map((t,a)=>l.createElement(_,{key:a,disabled:!0,className:N})),l.createElement(E,{disabled:!0,icon:O})),p=({total:e,pageSize:t,activePage:a,numPagesDisplayed:n=5,loading:o=!1,onChange:r=R,lang:s})=>{const d=l.useMemo(()=>J(e,t),[e,t]),k=l.useCallback(i=>()=>{r({pageNumber:T(i,d)})},[d]),v=l.useMemo(()=>T(a,d),[a,d]);return!o&&e&&t&&a&&n?l.createElement("span",{className:q({gap:"3"}),"aria-label":s?.label??A.label},l.createElement(E,{disabled:a<=1,label:s?.prev??A.prev,icon:D,onClick:k(a-1)}),U(d,v,n,d-n).map(i=>l.createElement(_,{key:i,gap:i<0,selected:v===i,"aria-current":v===i?"page":"false",onClick:k(i)},i)),l.createElement(E,{disabled:a>=d,label:s?.next??A.next,icon:O,onClick:k(v+1)})):l.createElement(F,{placeholderBubblesNum:3})};p.displayName="Pagination";function J(e,t){return Math.ceil(e/t)}function T(e,t){return Math.min(Math.max(1,e),t)}function L(e){return Array.from({length:e}).fill(-1).map((t,a)=>a+1)}function Y(e,t,a){return L(a).map((n,o)=>{const r=o+1,s=a-1;return r<s?t+o:r===s?-1:e})}function W(e,t){return L(e).map((a,n)=>t+n+1)}function K(e,t){return L(t).map((a,n)=>{const o=n+1,r=2;return o===1?1:o===r?-1:e-4+n})}function U(e,t,a,n){return e<=a?L(e):t<=n?Y(e,t,a):t>n&&t<=n+2?W(a,n):K(e,a)}try{p.displayName="Pagination",p.__docgenInfo={description:"",displayName:"Pagination",props:{numPagesDisplayed:{defaultValue:{value:"5"},description:"Maximum number of page bubbles shown at once, counting the gap. Defaults to `5`.",name:"numPagesDisplayed",required:!1,type:{name:"number"}},activePage:{defaultValue:null,description:"The current page, counted from 1.",name:"activePage",required:!0,type:{name:"number"}},total:{defaultValue:null,description:"Total number of items across every page.",name:"total",required:!0,type:{name:"number"}},pageSize:{defaultValue:null,description:"Number of items on each page.",name:"pageSize",required:!0,type:{name:"number"}},loading:{defaultValue:{value:"false"},description:"Show placeholder bubbles in place of the page numbers.",name:"loading",required:!1,type:{name:"boolean"}},onChange:{defaultValue:{value:"() => {}"},description:"Called with the page to move to, as `{ pageNumber }`.",name:"onChange",required:!1,type:{name:"TOnChangeEventHandler"}},lang:{defaultValue:null,description:"Language content override. `label` is the `aria-label` on the root\nelement; `next` and `prev` are the accessible names of the two arrow\nbuttons.",name:"lang",required:!1,type:{name:"Partial<PaginationTextContent>"}}}}}catch{}const{action:f}=__STORYBOOK_MODULE_ACTIONS__,{expect:c,fn:G,userEvent:V,within:g}=__STORYBOOK_MODULE_TEST__,oe={title:"Components/Pagination",component:p},Q={label:"Seitennavigation",next:"Nächste Seite",prev:"Vorherige Seite"},u={label:"ページナビゲーション",next:"次のページ",prev:"前のページ"},w=e=>{const{width:t,height:a}=e.getBoundingClientRect();return{width:t,height:a}},y=e=>h.createElement(P,{alignItems:"center",display:"flex",justifyContent:"center",paddingY:"6",style:{maxHeight:"350px"},width:"full"},h.createElement(p,{...e})),x={args:{activePage:5,total:100,pageSize:10,numPagesDisplayed:5,loading:!1,onChange:f("onChange")},render:y},C={args:{activePage:5,total:100,pageSize:10,numPagesDisplayed:5,loading:!0,onChange:f("onChange")},render:y},B={args:{activePage:1,total:45,pageSize:10,numPagesDisplayed:5,loading:!1,onChange:f("onChange")},render:y},S={args:{activePage:1,total:638,pageSize:10,numPagesDisplayed:5,loading:!1,onChange:f("onChange")},render:y},m={args:{activePage:5,total:100,pageSize:10,numPagesDisplayed:5,loading:!1,onChange:f("onChange"),lang:Q},render:y},b={args:{activePage:5,total:100,pageSize:10,numPagesDisplayed:5,loading:!1,onChange:G(),lang:u},tags:["test","!autodocs","skip-themes"],parameters:{chromatic:{disableSnapshot:!0}},render:e=>h.createElement(P,{alignItems:"center",display:"flex",flexDirection:"column",gap:"6",paddingY:"6",width:"full"},h.createElement(p,{...e,lang:void 0}),h.createElement(p,{...e})),play:async({args:e,canvasElement:t,step:a})=>{const n=g(t),o=n.getAllByLabelText("pagination")[0],r=n.getAllByLabelText(u.label)[0],s=w(r);await a("every label reaches the accessibility tree",async()=>{await c(g(r).getAllByRole("button",{name:u.prev})[0]).toBeVisible(),await c(g(r).getAllByRole("button",{name:u.next})[0]).toBeVisible()}),await a("the defaults hold without lang",async()=>{await c(g(o).getAllByRole("button",{name:"navigate back"})[0]).toBeVisible(),await c(g(o).getAllByRole("button",{name:"navigate forward"})[0]).toBeVisible()}),await a("the translated buttons change the page",async()=>{await V.click(g(r).getAllByRole("button",{name:u.next})[0]),await c(e.onChange).toHaveBeenLastCalledWith({pageNumber:6}),await V.click(g(r).getAllByRole("button",{name:u.prev})[0]),await c(e.onChange).toHaveBeenLastCalledWith({pageNumber:4})}),await a("translated labels leave the box unchanged",async()=>{await c(w(r)).toEqual(s),await c(w(r)).toEqual(w(o))})}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    activePage: 5,
    total: 100,
    pageSize: 10,
    numPagesDisplayed: 5,
    loading: false,
    onChange: action('onChange')
  },
  render: renderPagination
}`,...x.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    activePage: 5,
    total: 100,
    pageSize: 10,
    numPagesDisplayed: 5,
    loading: true,
    onChange: action('onChange')
  },
  render: renderPagination
}`,...C.parameters?.docs?.source}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: {
    activePage: 1,
    total: 45,
    pageSize: 10,
    numPagesDisplayed: 5,
    loading: false,
    onChange: action('onChange')
  },
  render: renderPagination
}`,...B.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    activePage: 1,
    total: 638,
    pageSize: 10,
    numPagesDisplayed: 5,
    loading: false,
    onChange: action('onChange')
  },
  render: renderPagination
}`,...S.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    activePage: 5,
    total: 100,
    pageSize: 10,
    numPagesDisplayed: 5,
    loading: false,
    onChange: action('onChange'),
    lang: germanLabels
  },
  render: renderPagination
}`,...m.parameters?.docs?.source},description:{story:"`lang` replaces every label the component owns: the label on the root\nelement and the names of both arrow buttons. None of them is visible text, so the story\nlooks like `Standard`.",...m.parameters?.docs?.description}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    activePage: 5,
    total: 100,
    pageSize: 10,
    numPagesDisplayed: 5,
    loading: false,
    onChange: fn(),
    lang: japaneseLabels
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
  render: args => <Box alignItems="center" display="flex" flexDirection="column" gap="6" paddingY="6" width="full">
            <Pagination {...args} lang={undefined} />
            <Pagination {...args} />
        </Box>,
  play: async ({
    args,
    canvasElement,
    step
  }) => {
    const canvas = within(canvasElement);
    const reference = canvas.getAllByLabelText('pagination')[0];
    const translated = canvas.getAllByLabelText(japaneseLabels.label)[0];
    const initialBox = boxSize(translated);
    await step('every label reaches the accessibility tree', async () => {
      await expect(within(translated).getAllByRole('button', {
        name: japaneseLabels.prev
      })[0]).toBeVisible();
      await expect(within(translated).getAllByRole('button', {
        name: japaneseLabels.next
      })[0]).toBeVisible();
    });
    await step('the defaults hold without lang', async () => {
      await expect(within(reference).getAllByRole('button', {
        name: 'navigate back'
      })[0]).toBeVisible();
      await expect(within(reference).getAllByRole('button', {
        name: 'navigate forward'
      })[0]).toBeVisible();
    });
    await step('the translated buttons change the page', async () => {
      await userEvent.click(within(translated).getAllByRole('button', {
        name: japaneseLabels.next
      })[0]);
      await expect(args.onChange).toHaveBeenLastCalledWith({
        pageNumber: 6
      });
      await userEvent.click(within(translated).getAllByRole('button', {
        name: japaneseLabels.prev
      })[0]);
      await expect(args.onChange).toHaveBeenLastCalledWith({
        pageNumber: 4
      });
    });
    await step('translated labels leave the box unchanged', async () => {
      await expect(boxSize(translated)).toEqual(initialBox);
      await expect(boxSize(translated)).toEqual(boxSize(reference));
    });
  }
}`,...b.parameters?.docs?.source},description:{story:"The first pagination keeps the English defaults and the second takes its\nlabels from `lang`, so the two boxes can be compared.",...b.parameters?.docs?.description}}};const se=["Standard","Loading","AllPagesFit","JumpForwardStart","TranslatedLabels","TranslatedLabelsInteractionTest"];export{B as AllPagesFit,S as JumpForwardStart,C as Loading,x as Standard,m as TranslatedLabels,b as TranslatedLabelsInteractionTest,se as __namedExportsOrder,oe as default};
