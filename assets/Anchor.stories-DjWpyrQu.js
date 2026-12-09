import{a as h}from"./argTypes-3FLP4ARv.js";import{n as u,c as y,b as f,r as n,B as g}from"./iframe-CUFOCTfl.js";import{f as w}from"./focusOutline.css-DGe6kQsZ.js";import{I as A}from"./Icon-mZE1044T.js";import"./CheckIcon-GUoxzv1O.js";import"./StarIcon-Crfg-1KN.js";import"./PlusIcon-wHPNz_O-.js";import"./CurrencyDollarIcon-4p5P4m33.js";import"./AlertCircleIcon-BkJxVmMx.js";import"./NotePencilIcon-CgDqh93Q.js";import"./CarMultipleIcon-AXhcsy8Z.js";import"./PhoneIcon-_oWNdBHy.js";import"./CarIcon-B67wVz3_.js";import"./MagnifyingGlassIcon-2QHOvB6X.js";import"./preload-helper-PPVm8Dsz.js";import"./resolveResponsiveProps-DkWOd-cN.js";/* empty css                            */const I="a",c=({className:e,as:t=I,disabled:o=!1,testId:l,children:a,icon:s,...m})=>{const d={className:y(f({as:t,colour:"link",display:"inline-flex"}),w,e),disabled:o,...u({testid:l}),...m},p=n.createElement(g,{as:"span",alignItems:"center",colour:"link",display:"inline-flex",fontSize:"4",fontWeight:"bold",gap:"2"},s&&n.createElement(A,{icon:s,size:"small"}),n.createElement("span",null,a));return n.isValidElement(t)?n.cloneElement(t,d,p):n.createElement(t,d,p)};try{c.displayName="Anchor",c.__docgenInfo={description:"",displayName:"Anchor",props:{as:{defaultValue:{value:"a"},description:"",name:"as",required:!1,type:{name:"ReactElement<unknown, string | JSXElementConstructor<any>> | ElementType"}},disabled:{defaultValue:{value:"false"},description:"",name:"disabled",required:!1,type:{name:"boolean"}},icon:{defaultValue:null,description:"",name:"icon",required:!1,type:{name:"IconType"}},testId:{defaultValue:null,description:"The test ID will be rendered as a data attribute `data-testid` on the element for use with test assertions",name:"testId",required:!1,type:{name:"string"}}}}}catch{}const{expect:r,within:v}=__STORYBOOK_MODULE_TEST__,C={title:"Content/Anchor",tags:["polymorphic"],component:c,args:{href:"tel:07 5612 5347",icon:"Phone",children:"07 5612 5347"},argTypes:{icon:{description:"Input field Icon",...h}}},i={args:{id:"story-anchor",testId:"test-anchor"},play:async({args:e,canvasElement:t,step:o})=>{const a=v(t).getAllByRole("link")[0],s=t.querySelector("svg");await o("<Anchor /> renders content, href and ids",async()=>{await r(a).toHaveTextContent(e.children),await r(a).toHaveAttribute("href",e.href),await r(a).toHaveAttribute("id",e.id),await r(a).toHaveAttribute("data-testid",e.testId)}),await o("<Anchor /> renders the icon",async()=>{await r(s).toBeInTheDocument()})}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
}`,...i.parameters?.docs?.source}}};const G=["WithIcon"];export{i as WithIcon,G as __namedExportsOrder,C as default};
