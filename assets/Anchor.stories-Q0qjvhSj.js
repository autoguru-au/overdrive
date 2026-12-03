import{a as h}from"./argTypes-BfsIx2eY.js";import{m as u,c as y,E as f,r as n,B as g}from"./iframe-D5kSnteo.js";import{f as w}from"./focusOutline.css-PaAEJ_Xr.js";import{I as A}from"./Icon-BF0MFoD2.js";import"./CheckIcon-D69xTMoh.js";import"./StarIcon-DvC1K6rw.js";import"./PlusIcon-lNL_sYDF.js";import"./CurrencyDollarIcon-DtDo3h4-.js";import"./AlertCircleIcon-xKXdTFfb.js";import"./NotePencilIcon-BRRNWcDr.js";import"./CarMultipleIcon-ByppMW-s.js";import"./PhoneIcon-M2liBIAV.js";import"./CarIcon-C9Zqwa5i.js";import"./MagnifyingGlassIcon-BIgd9w8g.js";import"./preload-helper-PPVm8Dsz.js";import"./resolveResponsiveProps-DrMIjYNp.js";const I="a",c=({className:e,as:t=I,disabled:o=!1,testId:l,children:a,icon:s,...m})=>{const d={className:y(f({as:t,colour:"link",display:"inline-flex"}),w,e),disabled:o,...u({testid:l}),...m},p=n.createElement(g,{as:"span",alignItems:"center",colour:"link",display:"inline-flex",fontSize:"4",fontWeight:"bold",gap:"2"},s&&n.createElement(A,{icon:s,size:"small"}),n.createElement("span",null,a));return n.isValidElement(t)?n.cloneElement(t,d,p):n.createElement(t,d,p)};try{c.displayName="Anchor",c.__docgenInfo={description:"",displayName:"Anchor",props:{as:{defaultValue:{value:"a"},description:"",name:"as",required:!1,type:{name:"ElementType | ReactElement<unknown, string | JSXElementConstructor<any>>"}},disabled:{defaultValue:{value:"false"},description:"",name:"disabled",required:!1,type:{name:"boolean"}},icon:{defaultValue:null,description:"",name:"icon",required:!1,type:{name:"IconType"}},testId:{defaultValue:null,description:"The test ID will be rendered as a data attribute `data-testid` on the element for use with test assertions",name:"testId",required:!1,type:{name:"string"}}}}}catch{}const{expect:r,within:v}=__STORYBOOK_MODULE_TEST__,z={title:"Content/Anchor",tags:["polymorphic"],component:c,args:{href:"tel:07 5612 5347",icon:"Phone",children:"07 5612 5347"},argTypes:{icon:{description:"Input field Icon",...h}}},i={args:{id:"story-anchor",testId:"test-anchor"},play:async({args:e,canvasElement:t,step:o})=>{const a=v(t).getAllByRole("link")[0],s=t.querySelector("svg");await o("<Anchor /> renders content, href and ids",async()=>{await r(a).toHaveTextContent(e.children),await r(a).toHaveAttribute("href",e.href),await r(a).toHaveAttribute("id",e.id),await r(a).toHaveAttribute("data-testid",e.testId)}),await o("<Anchor /> renders the icon",async()=>{await r(s).toBeInTheDocument()})}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
}`,...i.parameters?.docs?.source}}};const C=["WithIcon"];export{i as WithIcon,C as __namedExportsOrder,z as default};
