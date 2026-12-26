import{r as o,e,m as ye,c as fe,b as be,B as b,S as we}from"./iframe-BSHJ0V8d.js";import{B as ee}from"./Button-MYhRsuBU.js";import{F as te}from"./Flyout-Bxro0Mu3.js";import{I as L}from"./Icon-Cre7N5O2.js";import{u as ae}from"./OutsideClick-lel3Ol2b.js";/* empty css                            */import{I as ve,a as Ee,b as ne}from"./TrashIcon-h1xe9f0A.js";import{E as re}from"./Positioner-BZn0H2Fr.js";import{T as Y}from"./Text-BZ9Z7TR4.js";import{D as xe,a as $}from"./DropDownOption-NJPNV1cj.js";import{I as ke}from"./CaretDownIcon-DMFeBXLB.js";import{I as Ce}from"./GearIcon-CyQBPLnZ.js";import{I as Oe}from"./DownloadIcon-CwR5kfIG.js";import{I as Ie,a as De}from"./NotePencilIcon-DpXxgbfG.js";import{I as Ae}from"./CarIcon-abaxu_cS.js";import"./preload-helper-PPVm8Dsz.js";import"./ProgressSpinner-DWna5g_e.js";import"./ProgressSpinner.css-Fybo4h7V.js";import"./Button.css-DWKVdRzW.js";/* empty css                              */import"./resolveResponsiveProps-Dm4nKuEK.js";/* empty css                            *//* empty css                                  */import"./Portal-D2fuS1TB.js";import"./index-BlTjoR18.js";import"./index-De7AK4wk.js";/* empty css                                      */import"./flex-CnlX6Y8a.js";var Te="_1qoyv9h1 _1qoyv9h0 onxwjufe onxwju13a",_e="_1qoyv9h2",He="_1qoyv9h4 _1qoyv9h3 onxwjufe",Me="_1qoyv9h5";const j=o.createContext(null),Se=()=>o.useContext(j),qe='[role="menuitem"]',oe=t=>Array.from(t?.querySelectorAll(qe)??[]),Q=(t,r)=>{const s=oe(t);(r==="last"?s.at(-1):s[0])?.focus()},H=({label:t,hideLabel:r=!0,icon:s=ve,children:a,alignment:i=re.BOTTOM_RIGHT,isOpen:c,onOpenChange:u,minimal:x=!0,size:S="small",variant:q="secondary",testId:P,...z})=>{const h=o.useRef(null),m=o.useRef(null),k=o.useRef("first"),V=o.useId(),[w,ue]=o.useState(!1),y=c??w,G=n=>{u?.(n),c===void 0&&ue(n)},W=()=>{y&&G(!1)},R=()=>{W(),h.current?.focus()},J=n=>{if(y){Q(m.current,n);return}k.current=n,G(!0)},de=o.useCallback(n=>{m.current=n,n&&(Q(n,k.current),k.current="first")},[]),[me]=o.useState(()=>[m,h]);ae(me,W);const pe=n=>{n.key==="ArrowDown"||n.key==="ArrowUp"?(n.preventDefault(),J(n.key==="ArrowUp"?"last":"first")):n.key==="Escape"&&y&&(n.stopPropagation(),R())},he=n=>{const f=oe(m.current);if(f.length===0)return;const C=f.indexOf(document.activeElement),B=U=>{n.preventDefault(),f[(U+f.length)%f.length].focus()};switch(n.key){case"ArrowDown":{B(C+1);break}case"ArrowUp":{B(C===-1?-1:C-1);break}case"Home":{B(0);break}case"End":{B(-1);break}case"Escape":{n.preventDefault(),n.stopPropagation(),R();break}case"Tab":{R();break}default:{if(n.key.length!==1||n.altKey||n.ctrlKey||n.metaKey)break;const U=n.key.toLocaleLowerCase(),X=[...f.slice(C+1),...f.slice(0,C+1)].find(ge=>ge.dataset.label?.trim().toLocaleLowerCase().startsWith(U));X&&(n.preventDefault(),X.focus())}}};return e.createElement(e.Fragment,null,e.createElement(ee,{...z,ref:h,minimal:x,size:S,variant:q,"aria-label":r?t:void 0,"aria-haspopup":"menu","aria-expanded":y,"aria-controls":y?V:void 0,withDoubleClicks:!0,testId:P,onClick:()=>y?W():J("first"),onKeyDown:pe},r?e.createElement(L,{icon:s}):e.createElement(e.Fragment,null,t,e.createElement(L,{icon:s}))),e.createElement(te,{triggerRef:h,isOpen:y,alignment:i},e.createElement(j.Provider,{value:{close:R}},e.createElement("div",{ref:de,id:V,role:"menu",tabIndex:-1,"aria-label":t,"data-od-component":"menu",className:Te,onKeyDown:he},a))))};H.displayName="Menu";try{j.displayName="MenuContext",j.__docgenInfo={description:"",displayName:"MenuContext",props:{}}}catch{}try{H.displayName="Menu",H.__docgenInfo={description:`An accessible menu button for overflow (kebab) actions. The trigger opens a
list of \`MenuItem\` actions with \`role="menu"\` semantics and the keyboard
behaviour of the WAI-ARIA menu button pattern: the first item takes focus on
open, arrow keys move with wrap, Home and End jump to the ends, typing a
character moves to the next item starting with it, and Escape or Tab close
the menu and return focus to the trigger. Picking an item closes the menu.

The trigger is icon-only by default, so \`label\` must name the action set for
screen reader users.`,displayName:"Menu",props:{label:{defaultValue:null,description:`The trigger's accessible name. With \`hideLabel\` (the default) it is the
trigger's \`aria-label\`; otherwise it is the visible trigger text. Pass a
translated string that names what the menu acts on, such as
"Actions for HYSTER Forklift"`,name:"label",required:!0,type:{name:"string"}},hideLabel:{defaultValue:{value:"true"},description:"Show only the icon in the trigger, with `label` as its accessible name",name:"hideLabel",required:!1,type:{name:"boolean"}},icon:{defaultValue:{value:"DotsThreeVerticalIcon"},description:"The trigger icon",name:"icon",required:!1,type:{name:"IconType"}},children:{defaultValue:null,description:"`MenuItem` elements",name:"children",required:!0,type:{name:"ReactNode"}},alignment:{defaultValue:{value:"EPositionerAlignment.BOTTOM_RIGHT"},description:"Where the menu opens relative to the trigger",name:"alignment",required:!1,type:{name:"enum",value:[{value:'"top"'},{value:'"top_left"'},{value:'"top_right"'},{value:'"bottom"'},{value:'"bottom_left"'},{value:'"bottom_right"'},{value:'"left"'},{value:'"right"'}]}},isOpen:{defaultValue:null,description:`Controls the open state. When set the menu is controlled; otherwise it
manages its own state`,name:"isOpen",required:!1,type:{name:"boolean"}},onOpenChange:{defaultValue:null,description:"Called whenever the menu asks to open or close",name:"onOpenChange",required:!1,type:{name:"((isOpen: boolean) => void)"}},size:{defaultValue:{value:"small"},description:"Button sizing",name:"size",required:!1,type:{name:"enum",value:[{value:'"medium"'},{value:'"small"'},{value:'"xsmall"'}]}},disabled:{defaultValue:null,description:"Disabling the button will prevent it from receiving keyboard focus or click events",name:"disabled",required:!1,type:{name:"boolean"}},rounded:{defaultValue:null,description:"Pill shaped button appearance",name:"rounded",required:!1,type:{name:"boolean"}},minimal:{defaultValue:{value:"true"},description:'Present a borderless minimal appearance\n@deprecated Use `appearance="ghost"` with `variant="secondary"`. Still\nworks; it is removed at the DS-2026 major.',name:"minimal",required:!1,type:{name:"boolean"}},variant:{defaultValue:{value:"secondary"},description:"Button intentional colour scheme",name:"variant",required:!1,type:{name:"enum",value:[{value:'"brand"'},{value:'"success"'},{value:'"danger"'},{value:'"warning"'},{value:'"primary"'},{value:'"secondary"'},{value:'"information"'}]}},testId:{defaultValue:null,description:"The test ID will be rendered as a data attribute `data-testid` on the element for use with test assertions",name:"testId",required:!1,type:{name:"string"}}}}}catch{}const E=({label:t,icon:r,onClick:s,disabled:a=!1,closeOnSelect:i=!0,testId:c})=>{const u=Se();return ye.warning(u!==null,"`MenuItem` must be rendered inside a `Menu`"),e.createElement("button",{type:"button",role:"menuitem",tabIndex:-1,"aria-disabled":a||void 0,"data-testid":c,"data-od-component":"menu-item","data-label":t,className:fe(be({as:"button",display:"flex",alignItems:"center",gap:"2",width:"full",px:"3",py:"2"}),_e),onClick:x=>{a||(s?.(x),i&&u?.close())}},r?e.createElement("span",{"aria-hidden":"true",className:He},e.createElement(L,{icon:r,size:"medium"})):null,e.createElement(Y,{as:"span",size:"3",className:Me},t))};E.displayName="MenuItem";try{E.displayName="MenuItem",E.__docgenInfo={description:"One action in a `Menu`. Render it only as a child of `Menu`.",displayName:"MenuItem",props:{label:{defaultValue:null,description:"The item text, and its accessible name",name:"label",required:!0,type:{name:"string"}},icon:{defaultValue:null,description:"A decorative icon shown before the label",name:"icon",required:!1,type:{name:"IconType"}},onClick:{defaultValue:null,description:"Called when the item is picked by click, Enter or Space",name:"onClick",required:!1,type:{name:"((event: MouseEvent<HTMLButtonElement, MouseEvent>) => void)"}},disabled:{defaultValue:{value:"false"},description:`Disabled items stay visible and reachable with the arrow keys, so screen
reader users learn they exist, but picking one does nothing`,name:"disabled",required:!1,type:{name:"boolean"}},closeOnSelect:{defaultValue:{value:"true"},description:"Close the menu and return focus to the trigger once the item is picked",name:"closeOnSelect",required:!1,type:{name:"boolean"}},testId:{defaultValue:null,description:"The test ID will be rendered as a data attribute `data-testid` on the element for use with test assertions",name:"testId",required:!1,type:{name:"string"}}}}}catch{}const p=({children:t,label:r,icon:s=ke,alignment:a=re.BOTTOM_LEFT,isOpen:i,onOpenChange:c,onClick:u,...x})=>{const S=o.useRef(null),q=o.useRef(null),[P,z]=o.useState(!1),h=i??P,m=o.useCallback(w=>{c?.(w),i===void 0&&z(w)},[i,c]),k=o.useCallback(w=>{typeof u=="function"&&u(w),m(!h)},[h,u,m]),V=o.useCallback(()=>{m(!1)},[m]);return ae([q],V),o.createElement(o.Fragment,null,o.createElement(ee,{ref:S,onClick:k,...x},r,o.createElement(L,{icon:s})),o.createElement(te,{triggerRef:S,isOpen:h,alignment:a},o.createElement(xe,{ref:q},t)))};p.displayName="DropDown";try{p.displayName="DropDown",p.__docgenInfo={description:"",displayName:"DropDown",props:{label:{defaultValue:null,description:"",name:"label",required:!0,type:{name:"string"}},icon:{defaultValue:null,description:"",name:"icon",required:!1,type:{name:"IconType"}},isOpen:{defaultValue:null,description:"",name:"isOpen",required:!1,type:{name:"boolean"}},onOpenChange:{defaultValue:null,description:"",name:"onOpenChange",required:!1,type:{name:"((isOpen: boolean) => void)"}},onClick:{defaultValue:null,description:"",name:"onClick",required:!1,type:{name:"MouseEventHandler<HTMLButtonElement>"}},as:{defaultValue:null,description:"",name:"as",required:!1,type:{name:"ElementType | ReactElement<unknown, string | JSXElementConstructor<any>>"}},size:{defaultValue:null,description:"Button sizing",name:"size",required:!1,type:{name:"enum",value:[{value:'"medium"'},{value:'"small"'},{value:'"xsmall"'}]}},disabled:{defaultValue:null,description:"Disabling the button will prevent it from receiving keyboard focus or click events",name:"disabled",required:!1,type:{name:"boolean"}},appearance:{defaultValue:null,description:"Opts into the 2026 design, drawn from the `color.button.*` tokens at the\n2026 type, weight and radius. Medium stays 48px so it lines up with\ninputs; small is 36px and xsmall 28px.\n\nApplies to `variant` `primary`, `secondary` and `danger`, the three the\n2026 design covers. `solid` and `outlined` suit `primary` and\n`danger`; `outlined` and `ghost` suit `secondary`. Any other\ncombination is ignored, and so is `appearance` when `minimal` is set.\nLeave it unset and the button renders exactly as it always has.",name:"appearance",required:!1,type:{name:"enum",value:[{value:'"solid"'},{value:'"outlined"'},{value:'"ghost"'}]}},outlined:{defaultValue:null,description:'Transparent fill with a brand-coloured border and label.\n\nCurrently applies to `variant="primary"` only, and ignored when `minimal`\nor `appearance` is set.\n@deprecated Use `appearance="outlined"`. Still works; it is removed at\nthe DS-2026 major.',name:"outlined",required:!1,type:{name:"boolean"}},rounded:{defaultValue:null,description:"Pill shaped button appearance",name:"rounded",required:!1,type:{name:"boolean"}},minimal:{defaultValue:null,description:'Present a borderless minimal appearance\n@deprecated Use `appearance="ghost"` with `variant="secondary"`. Still\nworks; it is removed at the DS-2026 major.',name:"minimal",required:!1,type:{name:"boolean"}},isFullWidth:{defaultValue:null,description:"",name:"isFullWidth",required:!1,type:{name:"boolean"}},isLoading:{defaultValue:null,description:"",name:"isLoading",required:!1,type:{name:"boolean"}},withDoubleClicks:{defaultValue:null,description:"",name:"withDoubleClicks",required:!1,type:{name:"boolean"}},localeText:{defaultValue:null,description:"Language content overrides",name:"localeText",required:!1,type:{name:'Partial<Record<"loading", string>>'}},variant:{defaultValue:null,description:"Button intentional colour scheme",name:"variant",required:!1,type:{name:"enum",value:[{value:'"brand"'},{value:'"success"'},{value:'"danger"'},{value:'"warning"'},{value:'"primary"'},{value:'"secondary"'},{value:'"information"'}]}},testId:{defaultValue:null,description:"The test ID will be rendered as a data attribute `data-testid` on the element for use with test assertions",name:"testId",required:!1,type:{name:"string"}},alignment:{defaultValue:{value:"EPositionerAlignment.BOTTOM_LEFT"},description:"",name:"alignment",required:!1,type:{name:"enum",value:[{value:'"top"'},{value:'"top_left"'},{value:'"top_right"'},{value:'"bottom"'},{value:'"bottom_left"'},{value:'"bottom_right"'},{value:'"left"'},{value:'"right"'}]}}}}}catch{}const{action:ie}=__STORYBOOK_MODULE_ACTIONS__,{expect:l,userEvent:d,waitFor:Ve,within:Z}=__STORYBOOK_MODULE_TEST__,Re=ie("onClick"),M=ie("onOpenChange"),mt={title:"Components/Drop Down",component:p,tags:["updated"],decorators:[t=>e.createElement("div",{style:{display:"grid",gridGap:"12px",gridAutoFlow:"row dense"}},e.createElement(t,null))],args:{label:"Attachment",children:void 0,size:"medium",variant:"primary"},argTypes:{children:{control:!1},size:{options:["small","medium"],control:{type:"select"}},variant:{options:["primary","secondary","danger","information","warning","danger"],control:{type:"select"}}},render:t=>e.createElement(b,{style:{height:"100vh",width:"100vw",maxHeight:"350px"},display:"flex",alignItems:"center",justifyContent:"center"},e.createElement(p,{...t}))},g=e.createElement($,{label:"Download",icon:Oe}),se=e.createElement($,{label:"Delete",icon:ne}),K=e.createElement($,{disabled:!0,label:"Edit",icon:Ie}),v={args:{label:"Attachment",children:e.createElement(e.Fragment,null,g,g,K),onClick:Re,onOpenChange:M}},O={render:t=>{const[r,s]=o.useState(!0);return e.createElement(b,{style:{height:"100vh",width:"100vw",maxHeight:"350px"},display:"flex",alignItems:"center",justifyContent:"center"},e.createElement(p,{...t,isOpen:r,onOpenChange:a=>{M(a),s(a)}},g,g,K))},args:{label:"Attachment",variant:"primary"}},F={args:{...v.args,variant:"secondary"}},N={args:{...v.args,variant:"primary",minimal:!0}},I={render:t=>{const[r,s]=o.useState(!0);return e.createElement(b,{style:{height:"100vh",width:"100vw",maxHeight:"350px"},display:"flex",alignItems:"center",justifyContent:"center"},e.createElement(p,{...t,isOpen:r,onOpenChange:a=>{M(a),s(a)}},g,g,K))},args:{label:"Attachment",variant:"secondary",icon:Ce}},D={render:t=>{const[r,s]=o.useState(!0);return e.createElement(b,{style:{height:"100vh",width:"100vw",maxHeight:"350px"},display:"flex",alignItems:"center",justifyContent:"center"},e.createElement(p,{...t,isOpen:r,onOpenChange:a=>{M(a),s(a)}},Array.from({length:99}).map((a,i)=>e.createElement(e.Fragment,{key:i},i%2===0?g:se))))},args:{label:"Attachment",variant:"primary"}},A={render:t=>{const[r,s]=o.useState(!1);return e.createElement(b,{style:{height:"100vh",width:"100vw",maxHeight:"350px"},display:"flex",alignItems:"center",justifyContent:"center"},e.createElement(p,{...t,isOpen:r,onOpenChange:a=>{M(a),s(a)}},g,se,K))},args:{label:"Controlled Menu",variant:"primary"}},le=({children:t})=>e.createElement(b,{paddingBottom:"12",marginBottom:"12"},e.createElement(b,{display:"flex",alignItems:"center",justifyContent:"space-between",gap:"4",padding:"3",borderWidth:"1",borderColor:"default",borderRadius:"1"},e.createElement(we,{space:"1"},e.createElement(Y,{weight:"bold"},"HYSTER Forklift"),e.createElement(Y,{size:"2",colour:"muted"},"H2.5FT · 2019 · 4,210 hrs")),t)),ce=e.createElement(e.Fragment,null,e.createElement(E,{icon:Ae,label:"View asset details"}),e.createElement(E,{icon:De,label:"New booking"}),e.createElement(E,{icon:ne,label:"Archive asset",disabled:!0})),Be=t=>t.ownerDocument.querySelector(`#${CSS.escape(t.getAttribute("aria-controls")??"")}`),T={render:()=>e.createElement(le,null,e.createElement(H,{label:"Actions for HYSTER Forklift"},ce)),play:async({canvasElement:t,step:r})=>{const a=Z(t).getAllByRole("button",{name:/actions for hyster forklift/i})[0],i=t.ownerDocument;await r("Trigger announces a menu",async()=>{await l(a).toHaveAttribute("aria-haspopup","menu"),await l(a).toHaveAttribute("aria-expanded","false")}),await r("Opening focuses the first item",async()=>{a.focus(),await d.keyboard("{Enter}"),await l(a).toHaveAttribute("aria-expanded","true");const c=Be(a);await l(c).toHaveAttribute("role","menu");const u=Z(c).getAllByRole("menuitem",{name:/view asset details/i})[0];await Ve(()=>l(i.activeElement).toBe(u))}),await r("Focused items show the focus ring",async()=>{const c=i.activeElement;await l(c.matches(":focus-visible")).toBe(!0),await l(getComputedStyle(c).outlineStyle).toBe("solid")}),await r("Arrows wrap in both directions",async()=>{await d.keyboard("{ArrowDown}"),await l(i.activeElement).toHaveTextContent("New booking"),await d.keyboard("{ArrowDown}"),await l(i.activeElement).toHaveTextContent("Archive asset"),await d.keyboard("{ArrowDown}"),await l(i.activeElement).toHaveTextContent("View asset details"),await d.keyboard("{ArrowUp}"),await l(i.activeElement).toHaveTextContent("Archive asset")}),await r("A disabled item is reachable but inert",async()=>{await l(i.activeElement).toHaveAttribute("aria-disabled","true"),await d.keyboard("{Enter}"),await l(a).toHaveAttribute("aria-expanded","true")}),await r("Home and End jump to the ends",async()=>{await d.keyboard("{Home}"),await l(i.activeElement).toHaveTextContent("View asset details"),await d.keyboard("{End}"),await l(i.activeElement).toHaveTextContent("Archive asset")}),await r("Typing a character moves to the matching item",async()=>{await d.keyboard("n"),await l(i.activeElement).toHaveTextContent("New booking")}),await r("Escape closes and returns focus to the trigger",async()=>{await d.keyboard("{Escape}"),await l(a).toHaveAttribute("aria-expanded","false"),await l(i.activeElement).toBe(a)})}},_={render:()=>e.createElement(le,null,e.createElement(H,{label:"Actions for HYSTER Forklift",icon:Ee},ce))};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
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
}`,...v.parameters?.docs?.source}}};O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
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
}`,...O.parameters?.docs?.source},description:{story:"Example with the dropdown initially open in controlled mode",...O.parameters?.docs?.description}}};F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    variant: 'secondary'
  }
}`,...F.parameters?.docs?.source}}};N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    variant: 'primary',
    minimal: true
  }
}`,...N.parameters?.docs?.source}}};I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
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
}`,...I.parameters?.docs?.source},description:{story:"Example with custom icon in controlled mode",...I.parameters?.docs?.description}}};D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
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
}`,...D.parameters?.docs?.source},description:{story:"Example with many options in controlled mode",...D.parameters?.docs?.description}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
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
}`,...A.parameters?.docs?.source},description:{story:"Controlled example demonstrating the new onOpenChange callback",...A.parameters?.docs?.description}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () => <KebabRow>
            <Menu label="Actions for HYSTER Forklift">{kebabItems}</Menu>
        </KebabRow>,
  play: async ({
    canvasElement,
    step
  }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getAllByRole('button', {
      name: /actions for hyster forklift/i
    })[0];
    const doc = canvasElement.ownerDocument;
    await step('Trigger announces a menu', async () => {
      await expect(trigger).toHaveAttribute('aria-haspopup', 'menu');
      await expect(trigger).toHaveAttribute('aria-expanded', 'false');
    });
    await step('Opening focuses the first item', async () => {
      trigger.focus();
      await userEvent.keyboard('{Enter}');
      await expect(trigger).toHaveAttribute('aria-expanded', 'true');
      const menu = getMenu(trigger);
      await expect(menu).toHaveAttribute('role', 'menu');
      const view = within(menu as HTMLElement).getAllByRole('menuitem', {
        name: /view asset details/i
      })[0];
      await waitFor(() => expect(doc.activeElement).toBe(view));
    });
    await step('Focused items show the focus ring', async () => {
      const focused = doc.activeElement as HTMLElement;
      await expect(focused.matches(':focus-visible')).toBe(true);
      await expect(getComputedStyle(focused).outlineStyle).toBe('solid');
    });
    await step('Arrows wrap in both directions', async () => {
      await userEvent.keyboard('{ArrowDown}');
      await expect(doc.activeElement).toHaveTextContent('New booking');
      await userEvent.keyboard('{ArrowDown}');
      await expect(doc.activeElement).toHaveTextContent('Archive asset');
      await userEvent.keyboard('{ArrowDown}');
      await expect(doc.activeElement).toHaveTextContent('View asset details');
      await userEvent.keyboard('{ArrowUp}');
      await expect(doc.activeElement).toHaveTextContent('Archive asset');
    });
    await step('A disabled item is reachable but inert', async () => {
      await expect(doc.activeElement).toHaveAttribute('aria-disabled', 'true');
      await userEvent.keyboard('{Enter}');
      await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    });
    await step('Home and End jump to the ends', async () => {
      await userEvent.keyboard('{Home}');
      await expect(doc.activeElement).toHaveTextContent('View asset details');
      await userEvent.keyboard('{End}');
      await expect(doc.activeElement).toHaveTextContent('Archive asset');
    });
    await step('Typing a character moves to the matching item', async () => {
      await userEvent.keyboard('n');
      await expect(doc.activeElement).toHaveTextContent('New booking');
    });
    await step('Escape closes and returns focus to the trigger', async () => {
      await userEvent.keyboard('{Escape}');
      await expect(trigger).toHaveAttribute('aria-expanded', 'false');
      await expect(doc.activeElement).toBe(trigger);
    });
  }
}`,...T.parameters?.docs?.source},description:{story:"For a kebab or overflow menu of actions, use `Menu` and `MenuItem` rather\nthan `DropDown`. They bring menu semantics, full keyboard support and a\nfocus ring on each item. The trigger is icon-only, so `label` names the\nactions for screen reader users.",...T.parameters?.docs?.description}}};_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => <KebabRow>
            <Menu label="Actions for HYSTER Forklift" icon={DotsThreeIcon}>
                {kebabItems}
            </Menu>
        </KebabRow>
}`,..._.parameters?.docs?.source},description:{story:"The same `Menu` with a horizontal kebab: pass `icon={DotsThreeIcon}`.",..._.parameters?.docs?.description}}};const pt=["Primary","WithOpenMenu","Secondary","MinimalPrimary","WithCustomIcon","WithManyOptions","Controlled","KebabMenu","KebabMenuHorizontal"];export{A as Controlled,T as KebabMenu,_ as KebabMenuHorizontal,N as MinimalPrimary,v as Primary,F as Secondary,I as WithCustomIcon,D as WithManyOptions,O as WithOpenMenu,pt as __namedExportsOrder,mt as default};
