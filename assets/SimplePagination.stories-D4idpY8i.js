import{r as p,p as E,e as u,B as C}from"./iframe-CUFOCTfl.js";import{B as w}from"./Button-Hc_wV5o3.js";import{i as S}from"./flex-CRfLlfDS.js";import{I as f}from"./Icon-mZE1044T.js";import{I as L}from"./CaretLeftIcon-Cgv1Cgdo.js";import{I as _}from"./CaretRightIcon-C3twNeuU.js";import"./preload-helper-PPVm8Dsz.js";import"./ProgressSpinner-DcXh9sOB.js";import"./ProgressSpinner.css-CHY4xgUc.js";import"./Button.css-0fiVQ-zZ.js";/* empty css                              */import"./resolveResponsiveProps-DkWOd-cN.js";/* empty css                            */const y={label:"pagination",next:"next page",prev:"previous page"},l=({hasNext:e=!1,hasPrevious:c=!1,onChange:n=E,lang:s})=>{const o=a=>()=>{n(a)};return p.createElement("nav",{className:S({gap:"6",center:!0}),"aria-label":s?.label??y.label},p.createElement(w,{rounded:!0,withDoubleClicks:!0,disabled:!c,size:"small",variant:"secondary","aria-label":s?.prev??y.prev,onClick:o("previous")},p.createElement(f,{size:"medium",icon:L})),p.createElement(w,{rounded:!0,withDoubleClicks:!0,disabled:!e,size:"small",variant:"secondary","aria-label":s?.next??y.next,onClick:o("next")},p.createElement(f,{size:"medium",icon:_})))};l.displayName="SimplePagination";try{l.displayName="SimplePagination",l.__docgenInfo={description:"",displayName:"SimplePagination",props:{hasNext:{defaultValue:{value:"false"},description:"Whether there is a next page. The next button is disabled without one.",name:"hasNext",required:!1,type:{name:"boolean"}},hasPrevious:{defaultValue:{value:"false"},description:"Whether there is a previous page. The previous button is disabled without one.",name:"hasPrevious",required:!1,type:{name:"boolean"}},onChange:{defaultValue:{value:"() => {}"},description:"Called with the direction when either button is pressed.",name:"onChange",required:!1,type:{name:"TOnChangeEventHandler"}},lang:{defaultValue:null,description:"Language content override. `label` names the navigation landmark;\n`next` and `prev` are the accessible names of the two buttons.",name:"lang",required:!1,type:{name:"Partial<SimplePaginationTextContent>"}}}}}catch{}const{action:x}=__STORYBOOK_MODULE_ACTIONS__,{expect:t,fn:R,userEvent:B,within:i}=__STORYBOOK_MODULE_TEST__,F={title:"Components/Simple Pagination",component:l,decorators:[e=>u.createElement(C,{style:{height:"100vh",width:"100vw",maxHeight:"120px"},display:"flex",alignItems:"center",justifyContent:"center"},u.createElement(e,null))]},A={label:"Seitennavigation",next:"Nächste Seite",prev:"Vorherige Seite"},r={label:"ページナビゲーション",next:"次のページ",prev:"前のページ"},d=e=>{const{width:c,height:n}=e.getBoundingClientRect();return{width:c,height:n}},m={args:{hasNext:!0,hasPrevious:!0,onChange:x("onChange")}},b={args:{hasNext:!0,hasPrevious:!1,onChange:x("onChange")}},v={args:{hasNext:!1,hasPrevious:!0,onChange:x("onChange")}},h={args:{hasNext:!0,hasPrevious:!0,onChange:x("onChange"),lang:A}},g={args:{hasNext:!0,hasPrevious:!0,onChange:R(),lang:r},tags:["test","!autodocs","skip-themes"],parameters:{chromatic:{disableSnapshot:!0}},render:e=>u.createElement(C,{display:"flex",flexDirection:"column",gap:"6"},u.createElement(l,{...e,lang:void 0}),u.createElement(l,{...e})),play:async({args:e,canvasElement:c,step:n})=>{const s=i(c),[o,a]=s.getAllByRole("navigation"),P=d(a);await n("every label reaches the accessibility tree",async()=>{await t(s.getAllByRole("navigation",{name:r.label})[0]).toBe(a),await t(i(a).getAllByRole("button",{name:r.prev})[0]).toBeVisible(),await t(i(a).getAllByRole("button",{name:r.next})[0]).toBeVisible()}),await n("the defaults hold without lang",async()=>{await t(s.getAllByRole("navigation",{name:"pagination"})[0]).toBe(o),await t(i(o).getAllByRole("button",{name:"previous page"})[0]).toBeVisible(),await t(i(o).getAllByRole("button",{name:"next page"})[0]).toBeVisible()}),await n("the translated buttons change the page",async()=>{await B.click(i(a).getAllByRole("button",{name:r.next})[0]),await t(e.onChange).toHaveBeenLastCalledWith("next"),await B.click(i(a).getAllByRole("button",{name:r.prev})[0]),await t(e.onChange).toHaveBeenLastCalledWith("previous")}),await n("translated labels leave the box unchanged",async()=>{await t(d(a)).toEqual(P),await t(d(a)).toEqual(d(o))})}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    hasNext: true,
    hasPrevious: true,
    onChange: action('onChange')
  }
}`,...m.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    hasNext: true,
    hasPrevious: false,
    onChange: action('onChange')
  }
}`,...b.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    hasNext: false,
    hasPrevious: true,
    onChange: action('onChange')
  }
}`,...v.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    hasNext: true,
    hasPrevious: true,
    onChange: action('onChange'),
    lang: germanLabels
  }
}`,...h.parameters?.docs?.source},description:{story:"`lang` replaces every label the component owns: the name of the navigation\nlandmark and of both buttons. None of them is visible text, so the story\nlooks like `MiddlePage`.",...h.parameters?.docs?.description}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    hasNext: true,
    hasPrevious: true,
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
  render: args => <Box display="flex" flexDirection="column" gap="6">
            <SimplePagination {...args} lang={undefined} />
            <SimplePagination {...args} />
        </Box>,
  play: async ({
    args,
    canvasElement,
    step
  }) => {
    const canvas = within(canvasElement);
    const [reference, translated] = canvas.getAllByRole('navigation');
    const initialBox = boxSize(translated);
    await step('every label reaches the accessibility tree', async () => {
      await expect(canvas.getAllByRole('navigation', {
        name: japaneseLabels.label
      })[0]).toBe(translated);
      await expect(within(translated).getAllByRole('button', {
        name: japaneseLabels.prev
      })[0]).toBeVisible();
      await expect(within(translated).getAllByRole('button', {
        name: japaneseLabels.next
      })[0]).toBeVisible();
    });
    await step('the defaults hold without lang', async () => {
      await expect(canvas.getAllByRole('navigation', {
        name: 'pagination'
      })[0]).toBe(reference);
      await expect(within(reference).getAllByRole('button', {
        name: 'previous page'
      })[0]).toBeVisible();
      await expect(within(reference).getAllByRole('button', {
        name: 'next page'
      })[0]).toBeVisible();
    });
    await step('the translated buttons change the page', async () => {
      await userEvent.click(within(translated).getAllByRole('button', {
        name: japaneseLabels.next
      })[0]);
      await expect(args.onChange).toHaveBeenLastCalledWith('next');
      await userEvent.click(within(translated).getAllByRole('button', {
        name: japaneseLabels.prev
      })[0]);
      await expect(args.onChange).toHaveBeenLastCalledWith('previous');
    });
    await step('translated labels leave the box unchanged', async () => {
      await expect(boxSize(translated)).toEqual(initialBox);
      await expect(boxSize(translated)).toEqual(boxSize(reference));
    });
  }
}`,...g.parameters?.docs?.source},description:{story:"The first pagination keeps the English defaults and the second takes its\nlabels from `lang`, so the two boxes can be compared.",...g.parameters?.docs?.description}}};const K=["MiddlePage","FirstPage","LastPage","TranslatedLabels","TranslatedLabelsInteractionTest"];export{b as FirstPage,v as LastPage,m as MiddlePage,h as TranslatedLabels,g as TranslatedLabelsInteractionTest,K as __namedExportsOrder,F as default};
