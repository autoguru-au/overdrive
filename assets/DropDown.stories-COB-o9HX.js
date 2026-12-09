import{r as n,e,B as g}from"./iframe-CUFOCTfl.js";import{B as T}from"./Button-Hc_wV5o3.js";import{F as M}from"./Flyout-DRr_qSuD.js";import{I as F}from"./Icon-mZE1044T.js";import{u as j}from"./OutsideClick-GbMgVOwx.js";import{D as H,a as C}from"./DropDownOption-C2jDOaYu.js";import{I as P}from"./CaretDownIcon-B1Cvz7ez.js";import{E as R}from"./Positioner-CQgMVlCS.js";import{I as L}from"./GearIcon-BEFYs0g6.js";import{I as W}from"./DownloadIcon-CdQNMH6B.js";import{I as z}from"./TrashIcon-BIEhcEbm.js";import{I as $}from"./NotePencilIcon-CgDqh93Q.js";import"./preload-helper-PPVm8Dsz.js";import"./ProgressSpinner-DcXh9sOB.js";import"./ProgressSpinner.css-CHY4xgUc.js";import"./Button.css-0fiVQ-zZ.js";/* empty css                              */import"./resolveResponsiveProps-DkWOd-cN.js";/* empty css                            *//* empty css                                      */import"./flex-CRfLlfDS.js";import"./Text-BI7wbXGG.js";/* empty css                                  */import"./Portal-BO-NitSQ.js";import"./index-CNYtoJSh.js";import"./index-DVY-WYy-.js";const i=({children:t,label:r,icon:o=P,alignment:a=R.BOTTOM_LEFT,isOpen:l,onOpenChange:D,onClick:b,...k})=>{const I=n.useRef(null),E=n.useRef(null),[q,V]=n.useState(!1),x=l??q,y=n.useCallback(f=>{D?.(f),l===void 0&&V(f)},[l,D]),B=n.useCallback(f=>{typeof b=="function"&&b(f),y(!x)},[x,b,y]),A=n.useCallback(()=>{y(!1)},[y]);return j([E],A),n.createElement(n.Fragment,null,n.createElement(T,{ref:I,onClick:B,...k},r,n.createElement(F,{icon:o})),n.createElement(M,{triggerRef:I,isOpen:x,alignment:a},n.createElement(H,{ref:E},t)))};i.displayName="DropDown";try{i.displayName="DropDown",i.__docgenInfo={description:"",displayName:"DropDown",props:{label:{defaultValue:null,description:"",name:"label",required:!0,type:{name:"string"}},icon:{defaultValue:null,description:"",name:"icon",required:!1,type:{name:"IconType"}},isOpen:{defaultValue:null,description:"",name:"isOpen",required:!1,type:{name:"boolean"}},onOpenChange:{defaultValue:null,description:"",name:"onOpenChange",required:!1,type:{name:"((isOpen: boolean) => void)"}},onClick:{defaultValue:null,description:"",name:"onClick",required:!1,type:{name:"MouseEventHandler<HTMLButtonElement>"}},as:{defaultValue:null,description:"",name:"as",required:!1,type:{name:"ReactElement<unknown, string | JSXElementConstructor<any>> | ElementType"}},size:{defaultValue:null,description:"Button sizing",name:"size",required:!1,type:{name:"enum",value:[{value:'"medium"'},{value:'"small"'},{value:'"xsmall"'}]}},disabled:{defaultValue:null,description:"Disabling the button will prevent it from receiving keyboard focus or click events",name:"disabled",required:!1,type:{name:"boolean"}},appearance:{defaultValue:null,description:"Opts into the 2026 design, drawn from the `color.button.*` tokens at the\n2026 type, weight and radius. Medium stays 48px so it lines up with\ninputs; small is 36px and xsmall 28px.\n\nApplies to `variant` `primary`, `secondary` and `danger`, the three the\n2026 design covers. `solid` and `outlined` suit `primary` and\n`danger`; `outlined` and `ghost` suit `secondary`. Any other\ncombination is ignored, and so is `appearance` when `minimal` is set.\nLeave it unset and the button renders exactly as it always has.",name:"appearance",required:!1,type:{name:"enum",value:[{value:'"solid"'},{value:'"outlined"'},{value:'"ghost"'}]}},outlined:{defaultValue:null,description:'Transparent fill with a brand-coloured border and label.\n\nCurrently applies to `variant="primary"` only, and ignored when `minimal`\nor `appearance` is set.\n@deprecated Use `appearance="outlined"`. Still works; it is removed at\nthe DS-2026 major.',name:"outlined",required:!1,type:{name:"boolean"}},testId:{defaultValue:null,description:"The test ID will be rendered as a data attribute `data-testid` on the element for use with test assertions",name:"testId",required:!1,type:{name:"string"}},rounded:{defaultValue:null,description:"Pill shaped button appearance",name:"rounded",required:!1,type:{name:"boolean"}},minimal:{defaultValue:null,description:'Present a borderless minimal appearance\n@deprecated Use `appearance="ghost"` with `variant="secondary"`. Still\nworks; it is removed at the DS-2026 major.',name:"minimal",required:!1,type:{name:"boolean"}},isFullWidth:{defaultValue:null,description:"",name:"isFullWidth",required:!1,type:{name:"boolean"}},isLoading:{defaultValue:null,description:"",name:"isLoading",required:!1,type:{name:"boolean"}},withDoubleClicks:{defaultValue:null,description:"",name:"withDoubleClicks",required:!1,type:{name:"boolean"}},localeText:{defaultValue:null,description:"Language content overrides",name:"localeText",required:!1,type:{name:'Partial<Record<"loading", string>>'}},variant:{defaultValue:null,description:"Button intentional colour scheme",name:"variant",required:!1,type:{name:"enum",value:[{value:'"brand"'},{value:'"success"'},{value:'"danger"'},{value:'"warning"'},{value:'"primary"'},{value:'"secondary"'},{value:'"information"'}]}},alignment:{defaultValue:{value:"EPositionerAlignment.BOTTOM_LEFT"},description:"",name:"alignment",required:!1,type:{name:"enum",value:[{value:'"top"'},{value:'"top_left"'},{value:'"top_right"'},{value:'"bottom"'},{value:'"bottom_left"'},{value:'"bottom_right"'},{value:'"left"'},{value:'"right"'}]}}}}}catch{}const{action:S}=__STORYBOOK_MODULE_ACTIONS__,N=S("onClick"),h=S("onOpenChange"),ve={title:"Components/Drop Down",component:i,tags:["updated"],decorators:[t=>e.createElement("div",{style:{display:"grid",gridGap:"12px",gridAutoFlow:"row dense"}},e.createElement(t,null))],args:{label:"Attachment",children:void 0,size:"medium",variant:"primary"},argTypes:{children:{control:!1},size:{options:["small","medium"],control:{type:"select"}},variant:{options:["primary","secondary","danger","information","warning","danger"],control:{type:"select"}}},render:t=>e.createElement(g,{style:{height:"100vh",width:"100vw",maxHeight:"350px"},display:"flex",alignItems:"center",justifyContent:"center"},e.createElement(i,{...t}))},s=e.createElement(C,{label:"Download",icon:W}),_=e.createElement(C,{label:"Delete",icon:z}),w=e.createElement(C,{disabled:!0,label:"Edit",icon:$}),p={args:{label:"Attachment",children:e.createElement(e.Fragment,null,s,s,w),onClick:N,onOpenChange:h}},m={render:t=>{const[r,o]=n.useState(!0);return e.createElement(g,{style:{height:"100vh",width:"100vw",maxHeight:"350px"},display:"flex",alignItems:"center",justifyContent:"center"},e.createElement(i,{...t,isOpen:r,onOpenChange:a=>{h(a),o(a)}},s,s,w))},args:{label:"Attachment",variant:"primary"}},v={args:{...p.args,variant:"secondary"}},O={args:{...p.args,variant:"primary",minimal:!0}},d={render:t=>{const[r,o]=n.useState(!0);return e.createElement(g,{style:{height:"100vh",width:"100vw",maxHeight:"350px"},display:"flex",alignItems:"center",justifyContent:"center"},e.createElement(i,{...t,isOpen:r,onOpenChange:a=>{h(a),o(a)}},s,s,w))},args:{label:"Attachment",variant:"secondary",icon:L}},c={render:t=>{const[r,o]=n.useState(!0);return e.createElement(g,{style:{height:"100vh",width:"100vw",maxHeight:"350px"},display:"flex",alignItems:"center",justifyContent:"center"},e.createElement(i,{...t,isOpen:r,onOpenChange:a=>{h(a),o(a)}},Array.from({length:99}).map((a,l)=>e.createElement(e.Fragment,{key:l},l%2===0?s:_))))},args:{label:"Attachment",variant:"primary"}},u={render:t=>{const[r,o]=n.useState(!1);return e.createElement(g,{style:{height:"100vh",width:"100vw",maxHeight:"350px"},display:"flex",alignItems:"center",justifyContent:"center"},e.createElement(i,{...t,isOpen:r,onOpenChange:a=>{h(a),o(a)}},s,_,w))},args:{label:"Controlled Menu",variant:"primary"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Attachment',
    children: <>
                {option1}
                {option1}
                {optionDisabled}
            </>,
    onClick,
    onOpenChange
  }
}`,...p.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: args => {
    const [isOpen, setIsOpen] = useState(true);
    return <Box style={{
      height: '100vh',
      width: '100vw',
      maxHeight: '350px'
    }} display="flex" alignItems="center" justifyContent="center">
                <DropDown {...args} isOpen={isOpen} onOpenChange={open => {
        onOpenChange(open);
        setIsOpen(open);
      }}>
                    {option1}
                    {option1}
                    {optionDisabled}
                </DropDown>
            </Box>;
  },
  args: {
    label: 'Attachment',
    variant: 'primary'
  }
}`,...m.parameters?.docs?.source},description:{story:"Example with the dropdown initially open in controlled mode",...m.parameters?.docs?.description}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    variant: 'secondary'
  }
}`,...v.parameters?.docs?.source}}};O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    variant: 'primary',
    minimal: true
  }
}`,...O.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: args => {
    const [isOpen, setIsOpen] = useState(true);
    return <Box style={{
      height: '100vh',
      width: '100vw',
      maxHeight: '350px'
    }} display="flex" alignItems="center" justifyContent="center">
                <DropDown {...args} isOpen={isOpen} onOpenChange={open => {
        onOpenChange(open);
        setIsOpen(open);
      }}>
                    {option1}
                    {option1}
                    {optionDisabled}
                </DropDown>
            </Box>;
  },
  args: {
    label: 'Attachment',
    variant: 'secondary',
    icon: GearIcon
  }
}`,...d.parameters?.docs?.source},description:{story:"Example with custom icon in controlled mode",...d.parameters?.docs?.description}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: args => {
    const [isOpen, setIsOpen] = useState(true);
    return <Box style={{
      height: '100vh',
      width: '100vw',
      maxHeight: '350px'
    }} display="flex" alignItems="center" justifyContent="center">
                <DropDown {...args} isOpen={isOpen} onOpenChange={open => {
        onOpenChange(open);
        setIsOpen(open);
      }}>
                    {Array.from({
          length: 99
        }).map((_, index) => <React.Fragment key={index}>
                            {index % 2 === 0 ? option1 : option2}
                        </React.Fragment>)}
                </DropDown>
            </Box>;
  },
  args: {
    label: 'Attachment',
    variant: 'primary'
  }
}`,...c.parameters?.docs?.source},description:{story:"Example with many options in controlled mode",...c.parameters?.docs?.description}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: args => {
    const [isOpen, setIsOpen] = useState(false);
    return <Box style={{
      height: '100vh',
      width: '100vw',
      maxHeight: '350px'
    }} display="flex" alignItems="center" justifyContent="center">
                <DropDown {...args} isOpen={isOpen} onOpenChange={open => {
        onOpenChange(open);
        setIsOpen(open);
      }}>
                    {option1}
                    {option2}
                    {optionDisabled}
                </DropDown>
            </Box>;
  },
  args: {
    label: 'Controlled Menu',
    variant: 'primary'
  }
}`,...u.parameters?.docs?.source},description:{story:"Controlled example demonstrating the new onOpenChange callback",...u.parameters?.docs?.description}}};const Oe=["Primary","WithOpenMenu","Secondary","MinimalPrimary","WithCustomIcon","WithManyOptions","Controlled"];export{u as Controlled,O as MinimalPrimary,p as Primary,v as Secondary,d as WithCustomIcon,c as WithManyOptions,m as WithOpenMenu,Oe as __namedExportsOrder,ve as default};
