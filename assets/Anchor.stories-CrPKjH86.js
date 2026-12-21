import{o as A,c as B,b as x,r as c,B as E,e as o,w as m,J as v}from"./iframe-DuyH2foq.js";import{a as I}from"./argTypes-CX7LiGcd.js";import{B as k}from"./Button-q8prmgAE.js";import{F as _}from"./FlexInline-l6IO_Hzm.js";import{F as S}from"./FlexStack-CL6RT_JW.js";import{f as D}from"./focusOutline.css-C27nvmjq.js";import{I as R}from"./Icon-DSyMKCDk.js";import"./preload-helper-PPVm8Dsz.js";import"./CheckIcon-E--A7aCr.js";import"./StarIcon-C6GUSH-1.js";import"./PlusIcon-5ZePfOzD.js";import"./CurrencyDollarIcon-DWaJIO-Q.js";import"./AlertCircleIcon-D0yML0DJ.js";import"./NotePencilIcon-BCagjc8j.js";import"./CarMultipleIcon-BnrLKwRF.js";import"./PhoneIcon-CGaBr0_6.js";import"./CarIcon-Py8CZ35w.js";import"./MagnifyingGlassIcon-D8OO-2Ix.js";import"./ProgressSpinner-DNMM6Bsd.js";import"./ProgressSpinner.css-DodHd4Sg.js";import"./Button.css-Db7oCTy3.js";/* empty css                              *//* empty css                            */import"./flex-DnBnC7vs.js";import"./resolveResponsiveProps-C7s117NW.js";/* empty css                            */const T="a",l=({className:e,as:n=T,disabled:i=!1,testId:s,children:t,icon:a,...p})=>{const u={className:B(x({as:n,colour:"link",display:"inline-flex"}),D,e),disabled:i,...A({testid:s}),...p},g=c.createElement(E,{as:"span",alignItems:"center",display:"inline-flex",fontSize:"4",fontWeight:"bold",gap:"2"},a&&c.createElement(R,{icon:a,size:"small"}),c.createElement("span",null,t));return c.isValidElement(n)?c.cloneElement(n,u,g):c.createElement(n,u,g)};try{l.displayName="Anchor",l.__docgenInfo={description:"",displayName:"Anchor",props:{as:{defaultValue:{value:"a"},description:"",name:"as",required:!1,type:{name:"ReactElement<unknown, string | JSXElementConstructor<any>> | ElementType"}},disabled:{defaultValue:{value:"false"},description:"",name:"disabled",required:!1,type:{name:"boolean"}},icon:{defaultValue:null,description:"",name:"icon",required:!1,type:{name:"IconType"}},testId:{defaultValue:null,description:"The test ID will be rendered as a data attribute `data-testid` on the element for use with test assertions",name:"testId",required:!1,type:{name:"string"}}}}}catch{}const{expect:r,within:b}=__STORYBOOK_MODULE_TEST__,ie={title:"Content/Anchor",tags:["polymorphic"],component:l,args:{href:"tel:07 5612 5347",icon:"Phone",children:"07 5612 5347"},argTypes:{icon:{description:"Input field Icon",...I}}},y={args:{id:"story-anchor",testId:"test-anchor"},play:async({args:e,canvasElement:n,step:i})=>{const t=b(n).getAllByRole("link")[0],a=n.querySelector("svg");await i("<Anchor /> renders content, href and ids",async()=>{await r(t).toHaveTextContent(e.children),await r(t).toHaveAttribute("href",e.href),await r(t).toHaveAttribute("id",e.id),await r(t).toHaveAttribute("data-testid",e.testId)}),await i("<Anchor /> renders the icon",async()=>{await r(a).toBeInTheDocument()})}},h={link:"#f6f5f1",primaryFill:"#ffc001",primaryInk:"#1a1a1a",page:"#121212"},f="rgb(246, 245, 241)",L="rgb(26, 26, 26)",K=v({[m.typography.colour.link]:h.link,[m.colours.intent.primary.background.standard]:h.primaryFill,[m.colours.intent.primary.background.strong]:h.primaryFill,[m.colours.intent.primary.foreground]:h.primaryInk}),w=({mode:e})=>o.createElement(_,{gap:"4"},o.createElement(l,{href:"#plain"},`${e} link`),o.createElement(k,{variant:"primary",as:o.createElement(l,{href:"#primary"})},`${e} primary`),o.createElement(k,{variant:"secondary",as:o.createElement(l,{href:"#secondary"})},`${e} secondary`)),F=({children:e})=>o.createElement("div",{style:{...K,backgroundColor:h.page,padding:m.space[4]}},e),d={parameters:{controls:{disable:!0}},render:()=>o.createElement(S,{gap:"4"},o.createElement(w,{mode:"Light"}),o.createElement(F,null,o.createElement(w,{mode:"Dark"}))),play:async({canvasElement:e,step:n})=>{const i=b(e),s=t=>{const a=i.getAllByRole("link",{name:t})[0];return{host:getComputedStyle(a).color,label:getComputedStyle(a.querySelector("span")).color}};await n("a plain Anchor keeps the link colour",async()=>{const t=s("Light link");await r(t.label).toBe(t.host),await r(s("Dark link").label).toBe(f)}),await n("a light Button as Anchor keeps its foreground",async()=>{const t=s("Light link").label,a=s("Light primary"),p=s("Light secondary");await r(a.label).toBe(a.host),await r(p.label).toBe(p.host),await r(p.label).not.toBe(t)}),await n("a dark Button as Anchor keeps its foreground",async()=>{const t=s("Dark primary"),a=s("Dark secondary");await r(t.label).toBe(L),await r(a.label).toBe(a.host),await r(a.label).not.toBe(f)})}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    id: 'story-anchor',
    testId: 'test-anchor'
  },
  play: async ({
    args,
    canvasElement,
    step
  }) => {
    const canvas = within(canvasElement);
    const anchor = canvas.getAllByRole('link')[0];
    const icon = canvasElement.querySelector('svg');
    await step('<Anchor /> renders content, href and ids', async () => {
      await expect(anchor).toHaveTextContent(args.children as string);
      await expect(anchor).toHaveAttribute('href', args.href);
      await expect(anchor).toHaveAttribute('id', args.id);
      await expect(anchor).toHaveAttribute('data-testid', args.testId);
    });
    await step('<Anchor /> renders the icon', async () => {
      await expect(icon).toBeInTheDocument();
    });
  }
}`,...y.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <FlexStack gap="4">
            <AnchorRow mode="Light" />
            <DarkScope>
                <AnchorRow mode="Dark" />
            </DarkScope>
        </FlexStack>,
  play: async ({
    canvasElement,
    step
  }) => {
    const canvas = within(canvasElement);
    const colours = (name: string) => {
      const host = canvas.getAllByRole('link', {
        name
      })[0];
      return {
        host: getComputedStyle(host).color,
        label: getComputedStyle(host.querySelector('span')!).color
      };
    };
    await step('a plain Anchor keeps the link colour', async () => {
      const light = colours('Light link');
      await expect(light.label).toBe(light.host);
      await expect(colours('Dark link').label).toBe(DARK_LINK_RGB);
    });
    await step('a light Button as Anchor keeps its foreground', async () => {
      const link = colours('Light link').label;
      const primary = colours('Light primary');
      const secondary = colours('Light secondary');
      await expect(primary.label).toBe(primary.host);
      await expect(secondary.label).toBe(secondary.host);
      await expect(secondary.label).not.toBe(link);
    });
    await step('a dark Button as Anchor keeps its foreground', async () => {
      const primary = colours('Dark primary');
      const secondary = colours('Dark secondary');
      await expect(primary.label).toBe(DARK_INK_RGB);
      await expect(secondary.label).toBe(secondary.host);
      await expect(secondary.label).not.toBe(DARK_LINK_RGB);
    });
  }
}`,...d.parameters?.docs?.source},description:{story:`A Button rendered as an Anchor keeps the button's own foreground; a plain
Anchor keeps the link colour. The label inherits from its host rather than
restating the link colour, which in a dark theme put pale link text on an
amber primary fill.`,...d.parameters?.docs?.description}}};const ce=["WithIcon","AsButton"];export{d as AsButton,y as WithIcon,ce as __namedExportsOrder,ie as default};
