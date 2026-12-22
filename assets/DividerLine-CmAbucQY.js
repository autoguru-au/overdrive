import{r as t,B as n,c as i}from"./iframe-DfdXKZAF.js";import{T as g}from"./Text-5yjjoKAW.js";/* empty css                                   */var f={horizontal:{1:"k1y61r0",2:"k1y61r1",3:"k1y61r2"},vertical:{1:"k1y61r3",2:"k1y61r4",3:"k1y61r5"}},b={horizontal:"k1y61r6",vertical:"k1y61r7"},v="k1y61r8",w="k1y61r9",k="k1y61ra";const x=a=>a.some(e=>e!==""),l=({className:a="",isVertical:e=!1,space:s="3",colour:r,size:o=1,label:y,testId:d})=>{const u=e?f.vertical[o]:f.horizontal[o],c=e?void 0:s,h=e?s:void 0,m=t.Children.toArray(y);if(!x(m))return t.createElement(n,{backgroundColour:r??"primary",className:i(a,u),marginY:c,marginX:h,odComponent:"divider-line",testId:d});const p=t.createElement(n,{"aria-hidden":!0,backgroundColour:r,className:i(b[e?"vertical":"horizontal"],r===void 0&&v,u),flexGrow:"1"});return t.createElement(n,{alignItems:"center",className:a,display:"flex",flexDirection:e?"column":void 0,gap:e?"2":"3",marginY:c,marginX:h,odComponent:"divider-line",testId:d},p,t.createElement(g,{align:"center",className:i(w,!e&&k),color:"secondary",size:"2",transform:"uppercase",weight:"medium"},m),p)};l.displayName="DividerLine";try{l.displayName="DividerLine",l.__docgenInfo={description:"A thin rule that separates content, horizontal by default. Give it a\n`label` to sit text in the middle of the rule.",displayName:"DividerLine",props:{isVertical:{defaultValue:{value:"false"},description:"Draws a vertical rule for separating items that sit side by side",name:"isVertical",required:!1,type:{name:"boolean"}},className:{defaultValue:{value:""},description:"Additional class name for the root element",name:"className",required:!1,type:{name:"string"}},space:{defaultValue:{value:"3"},description:"Space on both sides of the divider: above and below, or left and right when vertical",name:"space",required:!1,type:{name:"ConditionalStyleWithResponsiveArray<Values<MapLeafNodes<{ '0': string; '1': string; '2': string; '3': string; '4': string; '5': string; '6': string; '7': string; '8': string; '9': string; '10': string; '11': string; '12': string; none: string; }, `var(--${string})`>, { ...; }>, (\"mobile\" | ... 2 more ... | \"largeDes..."}},colour:{defaultValue:null,description:`Colour of the rule, from the legacy palette. A bare divider defaults to
\`primary\`. Beside a label the rules default to the theme's border colour
instead, so they match the borders of the fields and cards around them.
The label keeps its own colour, so pick a rule colour that shows on the
surface.`,name:"colour",required:!1,type:{name:"string"}},size:{defaultValue:{value:"1"},description:"Thickness of the rule in pixels",name:"size",required:!1,type:{name:"string | number"}},label:{defaultValue:null,description:`Text shown in the middle of the divider, with a rule on either side. It is
set as a \`Badge\` sets its label: small, medium weight and uppercase, with
a little tracking. It takes the secondary text colour, which suits a light
surface. A few words read best. Pass translated copy: long copy wraps
between the rules of a horizontal divider, so keep it short on a
vertical one.

The label is plain text to assistive technology and the rules are hidden
from it. Do not wrap a labelled divider in \`role="separator"\`, which
hides the label as well.

A divider is taller with a label than without, so set the label from the
first render. Leave it unset or empty (\`undefined\`, \`null\`, \`false\`,
\`''\`) for a bare rule; an element always counts as a label.

As with any React children, pass a label that can be read on every
render: an array, not a generator. A generator is read once per render,
so a second render with the same one (React's StrictMode does this in
development) finds it empty and draws the bare rule.`,name:"label",required:!1,type:{name:"ReactNode"}},testId:{defaultValue:null,description:"The test ID will be rendered as a data attribute `data-testid` on the element for use with test assertions",name:"testId",required:!1,type:{name:"string"}}}}}catch{}export{l as D};
