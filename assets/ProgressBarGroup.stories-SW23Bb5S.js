import{r as m,B as n,e}from"./iframe-CUFOCTfl.js";import{F as E}from"./FlexStack-Czs3BUlC.js";import{T as i}from"./Text-BI7wbXGG.js";import{V as L}from"./VisuallyHidden-CHZLZZkB.js";import{P as A}from"./ProgressBar-dcjSQPcV.js";/* empty css                                        */import"./preload-helper-PPVm8Dsz.js";import"./flex-CRfLlfDS.js";/* empty css                                      *//* empty css                              *//* empty css                                   */var T="_1e1wroi0",R="_1e1wroi1";const h=({prefixLabels:a,suffixLabels:o,values:t,count:l=t.reduce((r,d)=>r+d,0),colour:s,testId:u})=>{const r=Array.isArray(a),d=Array.isArray(o);return m.createElement(n,{className:T,alignItems:"center",style:{gridTemplateColumns:`${r?"auto ":""}1fr${d?" auto":""}`},odComponent:"progress-bar-group",testId:u},t.map((f,p)=>m.createElement(m.Fragment,{key:p},m.createElement(i,{size:"3",color:"gray700",className:R},r?a[p]:""),m.createElement(A,{colour:s,value:f/l}),m.createElement(i,{size:"3",color:"gray700"},d?o[p]:""))))};h.displayName="ProgressBarGroup";try{h.displayName="ProgressBarGroup",h.__docgenInfo={description:"",displayName:"ProgressBarGroup",props:{prefixLabels:{defaultValue:null,description:"Text before each bar, one per value, such as the name of each row.",name:"prefixLabels",required:!1,type:{name:"string[]"}},suffixLabels:{defaultValue:null,description:"Text after each bar, one per value, such as the formatted value.",name:"suffixLabels",required:!1,type:{name:"string[]"}},count:{defaultValue:{value:"values.reduce((result, item) => result + item, 0)"},description:"The total each value is a share of.",name:"count",required:!1,type:{name:"number"}},values:{defaultValue:null,description:"One value per bar, in the same unit as `count`.",name:"values",required:!0,type:{name:"number[]"}},colour:{defaultValue:{value:"'green'"},description:"The fill colour.",name:"colour",required:!1,type:{name:"enum",value:[{value:'"blue"'},{value:'"green"'},{value:'"red"'},{value:'"yellow"'},{value:'"neutral"'}]}},testId:{defaultValue:null,description:"The test ID will be rendered as a data attribute `data-testid` on the element for use with test assertions",name:"testId",required:!1,type:{name:"string"}}}}}catch{}const{expect:c,userEvent:_,within:v}=__STORYBOOK_MODULE_TEST__,$={title:"Components/Progress Bar Group",component:h},w=[48,16,24,0,3],x=["5 star","4 star","3 star","2 star","1 star"],k=new Intl.NumberFormat("en-AU"),B=w.map(a=>k.format(a)),y={args:{values:w,prefixLabels:x,suffixLabels:B}},H=({caption:a,tableToggleLabel:o,labelHeader:t,valueHeader:l,...s})=>{const u=m.useId(),r=s.prefixLabels??[],d=s.suffixLabels??[];return e.createElement(n,{maxWidth:"small"},e.createElement(E,{gap:"4"},e.createElement(n,{as:"figure",display:"flex",flexDirection:"column",gap:"3",margin:"none","aria-labelledby":u},e.createElement(n,{as:"figcaption",id:u},e.createElement(i,{weight:"bold",color:"primary"},a)),e.createElement(h,{...s})),e.createElement(n,{as:"details",color:"soft"},e.createElement("summary",null,e.createElement(i,{size:"3",color:"soft",display:"inline-block",paddingY:"2"},o)),e.createElement(n,{as:"table",marginTop:"1"},e.createElement("caption",null,e.createElement(L,null,a)),e.createElement("thead",null,e.createElement("tr",null,e.createElement(n,{as:"th",scope:"col",textAlign:"left",paddingRight:"6",paddingBottom:"1"},e.createElement(i,{size:"2",weight:"semiBold",color:"soft"},t)),e.createElement(n,{as:"th",scope:"col",textAlign:"right",paddingBottom:"1"},e.createElement(i,{size:"2",weight:"semiBold",color:"soft"},l)))),e.createElement("tbody",null,r.map((f,p)=>e.createElement("tr",{key:f},e.createElement(n,{as:"th",scope:"row",textAlign:"left",paddingRight:"6"},e.createElement(i,{size:"3"},f)),e.createElement(n,{as:"td",textAlign:"right"},e.createElement(i,{size:"3"},d[p])))))))))},b={tags:["test","skip-themes"],args:{caption:"Reviews by rating",tableToggleLabel:"Reviews by rating as a table",labelHeader:"Rating",valueHeader:"Reviews",values:w,prefixLabels:x,suffixLabels:B},render:a=>e.createElement(H,{...a}),play:async({args:a,canvasElement:o,step:t})=>{const l=v(o);await t("the bar list is a figure named by its caption",async()=>{await c(l.getAllByRole("figure",{name:a.caption})[0]).toBeVisible()}),await t("the table starts hidden behind the disclosure",async()=>{await c(l.getAllByRole("table")[0]).not.toBeVisible()})}},g={...b,tags:["test","!autodocs","skip-themes"],play:async({args:a,canvasElement:o,step:t})=>{const l=v(o),s=l.getAllByText(a.tableToggleLabel)[0].closest("summary");await t("the disclosure is in the tab order and takes focus",async()=>{await c(s.tabIndex).toBe(0),s.focus(),await c(s).toHaveFocus()}),await t("opening the disclosure shows the table",async()=>{await _.click(s);const u=l.getAllByRole("table",{name:a.caption})[0],r=v(u);await c(u).toBeVisible(),await c(r.getAllByRole("columnheader",{name:a.valueHeader})).toHaveLength(1),await c(r.getAllByRole("rowheader")).toHaveLength(a.values.length),await c(r.getAllByRole("row",{name:`${a.prefixLabels?.[0]} ${a.suffixLabels?.[0]}`})).toHaveLength(1)})}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    values: values,
    prefixLabels,
    suffixLabels
  }
}`,...y.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  tags: ['test', 'skip-themes'],
  args: {
    caption: 'Reviews by rating',
    tableToggleLabel: 'Reviews by rating as a table',
    labelHeader: 'Rating',
    valueHeader: 'Reviews',
    values,
    prefixLabels,
    suffixLabels
  },
  render: args => <BarListWithTable {...args} />,
  play: async ({
    args,
    canvasElement,
    step
  }) => {
    const canvas = within(canvasElement);
    await step('the bar list is a figure named by its caption', async () => {
      await expect(canvas.getAllByRole('figure', {
        name: args.caption
      })[0]).toBeVisible();
    });
    await step('the table starts hidden behind the disclosure', async () => {
      await expect(canvas.getAllByRole('table')[0]).not.toBeVisible();
    });
  }
}`,...b.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  ...BarListWithTableAlternative,
  tags: ['test', '!autodocs', 'skip-themes'],
  play: async ({
    args,
    canvasElement,
    step
  }) => {
    const canvas = within(canvasElement);
    const disclosure = canvas.getAllByText(args.tableToggleLabel)[0].closest('summary') as HTMLElement;
    await step('the disclosure is in the tab order and takes focus', async () => {
      await expect(disclosure.tabIndex).toBe(0);
      disclosure.focus();
      await expect(disclosure).toHaveFocus();
    });
    await step('opening the disclosure shows the table', async () => {
      await userEvent.click(disclosure);
      const table = canvas.getAllByRole('table', {
        name: args.caption
      })[0];
      const rows = within(table);
      await expect(table).toBeVisible();
      await expect(rows.getAllByRole('columnheader', {
        name: args.valueHeader
      })).toHaveLength(1);
      await expect(rows.getAllByRole('rowheader')).toHaveLength(args.values.length);
      await expect(rows.getAllByRole('row', {
        name: \`\${args.prefixLabels?.[0]} \${args.suffixLabels?.[0]}\`
      })).toHaveLength(1);
    });
  }
}`,...g.parameters?.docs?.source},description:{story:`The same story with the disclosure opened, to check that it takes focus and
to check the table it holds. The disclosure is the browser's own, so it
keeps the browser's focus ring.`,...g.parameters?.docs?.description}}};const C=["Standard","BarListWithTableAlternative","TableAlternativeOpen"];export{b as BarListWithTableAlternative,y as Standard,g as TableAlternativeOpen,C as __namedExportsOrder,$ as default};
