import{r as y,B as b,e}from"./iframe-4ySu__hK.js";import{u as C}from"./index-Bgv4aiha.js";import{B as x}from"./Button-BIWkgtyo.js";import{T as n}from"./Text-FkWMH2G_.js";import{S as q}from"./StandardModal-BP6GpCUO.js";import"./preload-helper-PPVm8Dsz.js";import"./styles.css-K6k2GhVs.js";import"./Icon-BMneHP-C.js";import"./resolveResponsiveProps-CxhLSyfB.js";import"./ProgressSpinner-BdjAlIIv.js";import"./Modal-BUCFrIIK.js";import"./Portal-JX_chZ7l.js";import"./index-B8WHU9Wr.js";import"./index-Bp5iCRkX.js";import"./XIcon-CJjFyzBy.js";const w=({primaryLabel:t,onPrimaryClick:a,secondaryLabel:i,onSecondaryClick:s,className:o,testId:r})=>y.createElement(b,{odComponent:"modal-footer",testId:r,display:"flex",alignItems:"center",justifyContent:"flexEnd",gap:"3",width:"full",paddingY:"5",paddingX:"5",className:o},i?y.createElement(x,{variant:"secondary",size:"medium",onClick:s},i):null,y.createElement(x,{variant:"primary",size:"medium",onClick:a},t));w.displayName="ModalFooter";try{w.displayName="ModalFooter",w.__docgenInfo={description:"Locked-down footer for the `footer` slot on `StandardModal`: one primary\naction and an optional secondary action, right-aligned with a 12px gap and\nstandard padding. Button variant, size and ordering are fixed so every\nmodal footer looks the same — only the labels and click handlers are the\nconsumer's.",displayName:"ModalFooter",props:{primaryLabel:{defaultValue:null,description:"Label for the primary action button, rendered on the far right.",name:"primaryLabel",required:!0,type:{name:"string"}},onPrimaryClick:{defaultValue:null,description:`Called when the primary button is clicked. Closing the modal is the
consumer's job — nothing here closes it, so a Save that validates or
awaits an async call never closes the modal before the work finishes.`,name:"onPrimaryClick",required:!1,type:{name:"MouseEventHandler<HTMLButtonElement>"}},secondaryLabel:{defaultValue:null,description:`Label for the optional secondary button (e.g. Cancel), rendered to the
left of the primary. Omit for a single-button footer.`,name:"secondaryLabel",required:!1,type:{name:"string"}},onSecondaryClick:{defaultValue:null,description:"Called when the secondary button is clicked.",name:"onSecondaryClick",required:!1,type:{name:"MouseEventHandler<HTMLButtonElement>"}},className:{defaultValue:null,description:"Flexible className that accepts strings, arrays and objects",name:"className",required:!1,type:{name:"ClassValue"}},testId:{defaultValue:null,description:"The test ID will be rendered as a data attribute `data-testid` on the element for use with test assertions",name:"testId",required:!1,type:{name:"string"}}}}}catch{}const{action:g}=__STORYBOOK_MODULE_ACTIONS__,{expect:u,fn:T,userEvent:E,waitFor:M,within:v}=__STORYBOOK_MODULE_TEST__,X={title:"Components/Modal: Standard with Title",tags:["skip-themes"],component:q,argTypes:{children:{control:!1}},render:({isOpen:t,onRequestClose:a,...i})=>e.createElement(q,{...i,...C(t,a)})},B=t=>e.createElement("div",{style:{minHeight:"880px"}},e.createElement(t,null),e.createElement(n,{size:"p1",color:"secondary"},"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis convallis neque a laoreet maximus. Vestibulum hendrerit quam at mi venenatis faucibus at vel nisi. In ut risus et ipsum tincidunt tempor. Suspendisse potenti. Praesent faucibus posuere risus, at congue mauris porttitor ut. Donec sit amet elit vitae purus dictum aliquet quis ut ligula. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Vestibulum dui sapien, porttitor ac erat vel, malesuada rutrum mauris. Nam arcu tellus, pretium ut aliquet eget, ultrices vel est. Maecenas dapibus volutpat eros a volutpat."),e.createElement("br",null),e.createElement(n,{size:"p1",color:"secondary"},"Sed ante dui, sagittis sit amet tortor nec, egestas tincidunt mauris. Phasellus sed felis arcu. Etiam sit amet pharetra risus, a posuere magna. Pellentesque finibus arcu vitae orci luctus sagittis. Proin porta metus ut dapibus pharetra. Sed interdum mi et tristique aliquam. Curabitur finibus at dolor eu fermentum. Cras diam mauris, malesuada quis lacinia eu, porttitor at lectus. Duis pellentesque ante eget efficitur lacinia. Vivamus ornare venenatis tortor euismod imperdiet."),e.createElement("br",null),e.createElement(n,{size:"p1",color:"secondary"},"Nulla condimentum iaculis nisi, quis lobortis ligula. Nulla tempus semper velit, id ullamcorper orci molestie vel. Sed maximus nisi ac risus malesuada, quis varius purus interdum. Donec volutpat dolor in euismod hendrerit. Integer posuere tortor sit amet turpis viverra euismod. Mauris scelerisque ex diam, eget sodales erat accumsan vel. Etiam interdum odio a tortor fermentum, molestie interdum tellus bibendum. Vivamus vitae pulvinar ante. Aenean convallis aliquam velit congue ultricies. Aenean vel blandit erat. Mauris quis auctor nibh. Morbi dui ipsum, lobortis non nisi vitae, convallis pulvinar nunc."),e.createElement("br",null),e.createElement(n,{size:"p1",color:"secondary"},"Morbi mollis massa in eros tempus, ut venenatis ligula posuere. Nam ut ante lectus. Integer congue risus arcu, et ornare odio hendrerit eu. Mauris arcu ligula, interdum vitae consectetur vitae, volutpat a elit. Nulla luctus faucibus ipsum vitae maximus. Quisque in est nec libero commodo egestas. Donec faucibus, felis eget euismod facilisis, urna tortor molestie ex, eu eleifend leo tellus vel ligula. Mauris et urna massa. Integer ultrices massa commodo eleifend facilisis. Vestibulum dapibus magna cursus metus pellentesque tempor. Donec blandit elementum feugiat. Sed nec congue est."),e.createElement("br",null),e.createElement(n,{size:"p1",color:"secondary"},"Nulla quam magna, aliquet et odio non, porta condimentum tellus. Maecenas fringilla sodales erat eu facilisis. Nunc rutrum purus quis diam tempus laoreet. Fusce gravida arcu et lectus ultricies suscipit. Quisque sagittis tempus diam, malesuada posuere lorem sagittis et. Duis eget eros nibh. Aenean at augue tincidunt nunc consequat porta."),e.createElement("br",null),e.createElement(n,{size:"p1",color:"secondary"},"Nunc ac congue lacus, ac vulputate lectus. Suspendisse vel malesuada tellus. In nec fringilla elit. Cras vitae metus et leo convallis consectetur. Cras quis congue sapien, vitae aliquet ante. Integer sed lorem pretium, vestibulum arcu eu, imperdiet mauris. Nam blandit pharetra feugiat. Maecenas eget ante metus. Vivamus pretium ipsum justo, a faucibus ex dictum non. Vestibulum et dui diam.")),f={args:{title:"Title",isOpen:!0,onRequestClose:g("onChange"),children:e.createElement(b,{padding:"7"},e.createElement(n,{size:"p1",color:"secondary"},"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis convallis neque a laoreet maximus. Vestibulum hendrerit quam at mi venenatis faucibus at vel nisi. In ut risus et ipsum tincidunt tempor. Suspendisse potenti. Praesent faucibus posuere risus, at congue mauris porttitor ut. Donec sit amet elit vitae purus dictum aliquet quis ut ligula. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Vestibulum dui sapien, porttitor ac erat vel, malesuada rutrum mauris. Nam arcu tellus, pretium ut aliquet eget, ultrices vel est. Maecenas dapibus volutpat eros a volutpat."),e.createElement("br",null),e.createElement(n,{size:"p1",color:"secondary"},"Sed ante dui, sagittis sit amet tortor nec, egestas tincidunt mauris. Phasellus sed felis arcu. Etiam sit amet pharetra risus, a posuere magna. Pellentesque finibus arcu vitae orci luctus sagittis. Proin porta metus ut dapibus pharetra. Sed interdum mi et tristique aliquam. Curabitur finibus at dolor eu fermentum. Cras diam mauris, malesuada quis lacinia eu, porttitor at lectus. Duis pellentesque ante eget efficitur lacinia. Vivamus ornare venenatis tortor euismod imperdiet."),e.createElement("br",null),e.createElement(n,{size:"p1",color:"secondary"},"Nulla condimentum iaculis nisi, quis lobortis ligula. Nulla tempus semper velit, id ullamcorper orci molestie vel. Sed maximus nisi ac risus malesuada, quis varius purus interdum. Donec volutpat dolor in euismod hendrerit. Integer posuere tortor sit amet turpis viverra euismod. Mauris scelerisque ex diam, eget sodales erat accumsan vel. Etiam interdum odio a tortor fermentum, molestie interdum tellus bibendum. Vivamus vitae pulvinar ante. Aenean convallis aliquam velit congue ultricies. Aenean vel blandit erat. Mauris quis auctor nibh. Morbi dui ipsum, lobortis non nisi vitae, convallis pulvinar nunc."),e.createElement("br",null),e.createElement(n,{size:"p1",color:"secondary"},"Morbi mollis massa in eros tempus, ut venenatis ligula posuere. Nam ut ante lectus. Integer congue risus arcu, et ornare odio hendrerit eu. Mauris arcu ligula, interdum vitae consectetur vitae, volutpat a elit. Nulla luctus faucibus ipsum vitae maximus. Quisque in est nec libero commodo egestas. Donec faucibus, felis eget euismod facilisis, urna tortor molestie ex, eu eleifend leo tellus vel ligula. Mauris et urna massa. Integer ultrices massa commodo eleifend facilisis. Vestibulum dapibus magna cursus metus pellentesque tempor. Donec blandit elementum feugiat. Sed nec congue est."),e.createElement("br",null),e.createElement(n,{size:"p1",color:"secondary"},"Nulla quam magna, aliquet et odio non, porta condimentum tellus. Maecenas fringilla sodales erat eu facilisis. Nunc rutrum purus quis diam tempus laoreet. Fusce gravida arcu et lectus ultricies suscipit. Quisque sagittis tempus diam, malesuada posuere lorem sagittis et. Duis eget eros nibh. Aenean at augue tincidunt nunc consequat porta."),e.createElement("br",null),e.createElement(n,{size:"p1",color:"secondary"},"Nunc ac congue lacus, ac vulputate lectus. Suspendisse vel malesuada tellus. In nec fringilla elit. Cras vitae metus et leo convallis consectetur. Cras quis congue sapien, vitae aliquet ante. Integer sed lorem pretium, vestibulum arcu eu, imperdiet mauris. Nam blandit pharetra feugiat. Maecenas eget ante metus. Vivamus pretium ipsum justo, a faucibus ex dictum non. Vestibulum et dui diam."))},decorators:[B]},L=e.createElement(b,{padding:"7"},e.createElement(n,{size:"p1",color:"secondary"},"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis convallis neque a laoreet maximus.")),c={args:{title:"Add asset",isOpen:!0,onRequestClose:g("onRequestClose"),children:L,buttonCount:2},argTypes:{buttonCount:{control:{type:"inline-radio"},options:[1,2]},footer:{control:!1},children:{control:!1}},render:({buttonCount:t,isOpen:a,onRequestClose:i,...s})=>e.createElement(q,{...s,...C(a,i),footer:e.createElement(w,{primaryLabel:"Confirm",onPrimaryClick:g("confirm"),secondaryLabel:t>=2?"Cancel":void 0,onSecondaryClick:g("cancel")})}),decorators:[B]},N={close:"Dialogfenster schließen"},k=e.createElement(b,{padding:"7"},e.createElement(n,{size:"p1",color:"secondary"},"Das Fahrzeug wurde zu Ihrer Flotte hinzugefügt.")),S={close:"ダイアログを閉じる"},m={args:{title:"Fahrzeug hinzugefügt",isOpen:!0,onRequestClose:g("onRequestClose"),children:k,lang:N},decorators:[B]},z=({switchLabel:t,lang:a,isOpen:i,onRequestClose:s,...o})=>{const[r,l]=y.useState(!1);return e.createElement(q,{...o,...C(i,s),lang:r?a:void 0},e.createElement(b,{padding:"7"},e.createElement(x,{onClick:()=>l(h=>!h)},t)))},I=()=>new Promise(t=>{requestAnimationFrame(()=>t())}),p=async(t,a="",i=0)=>{if(i===3)return a;await I();const{left:s,top:o,width:r,height:l}=t.getBoundingClientRect(),h=[s,o,r,l].join(" ");return p(t,h,h===a?i+1:0)},d={args:{title:"車両を追加",isOpen:!0,onRequestClose:T(),lang:S,switchLabel:"ラベルを切り替える"},argTypes:{children:{control:!1}},tags:["test","!autodocs","skip-themes"],parameters:{chromatic:{disableSnapshot:!0}},render:t=>e.createElement(z,{...t}),play:async({args:t,step:a})=>{const i=v(document.body),[s]=await i.findAllByRole("dialog"),o=v(s).getAllByRole("button",{name:"close"})[0];await M(async()=>{await u(s).toBeVisible()});const r=await p(s),l=await p(o);await a("the close button takes its name from lang",async()=>{await E.click(v(s).getAllByRole("button",{name:t.switchLabel})[0]),await u(v(s).getAllByRole("button",{name:S.close})[0]).toBe(o)}),await a("switching labels leaves the box unchanged",async()=>{await u(await p(s)).toBe(r),await u(await p(o)).toBe(l)}),await a("the translated close button closes the modal",async()=>{await E.click(o),await u(t.onRequestClose).toHaveBeenCalledWith("button"),await M(async()=>{await u(i.queryByRole("dialog")).not.toBeInTheDocument()})})}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Title',
    isOpen: true,
    onRequestClose: action('onChange'),
    children: <Box padding="7">
                <Text size="p1" color="secondary">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                    Duis convallis neque a laoreet maximus. Vestibulum hendrerit
                    quam at mi venenatis faucibus at vel nisi. In ut risus et
                    ipsum tincidunt tempor. Suspendisse potenti. Praesent
                    faucibus posuere risus, at congue mauris porttitor ut. Donec
                    sit amet elit vitae purus dictum aliquet quis ut ligula.
                    Orci varius natoque penatibus et magnis dis parturient
                    montes, nascetur ridiculus mus. Vestibulum dui sapien,
                    porttitor ac erat vel, malesuada rutrum mauris. Nam arcu
                    tellus, pretium ut aliquet eget, ultrices vel est. Maecenas
                    dapibus volutpat eros a volutpat.
                </Text>
                <br />
                <Text size="p1" color="secondary">
                    Sed ante dui, sagittis sit amet tortor nec, egestas
                    tincidunt mauris. Phasellus sed felis arcu. Etiam sit amet
                    pharetra risus, a posuere magna. Pellentesque finibus arcu
                    vitae orci luctus sagittis. Proin porta metus ut dapibus
                    pharetra. Sed interdum mi et tristique aliquam. Curabitur
                    finibus at dolor eu fermentum. Cras diam mauris, malesuada
                    quis lacinia eu, porttitor at lectus. Duis pellentesque ante
                    eget efficitur lacinia. Vivamus ornare venenatis tortor
                    euismod imperdiet.
                </Text>
                <br />
                <Text size="p1" color="secondary">
                    Nulla condimentum iaculis nisi, quis lobortis ligula. Nulla
                    tempus semper velit, id ullamcorper orci molestie vel. Sed
                    maximus nisi ac risus malesuada, quis varius purus interdum.
                    Donec volutpat dolor in euismod hendrerit. Integer posuere
                    tortor sit amet turpis viverra euismod. Mauris scelerisque
                    ex diam, eget sodales erat accumsan vel. Etiam interdum odio
                    a tortor fermentum, molestie interdum tellus bibendum.
                    Vivamus vitae pulvinar ante. Aenean convallis aliquam velit
                    congue ultricies. Aenean vel blandit erat. Mauris quis
                    auctor nibh. Morbi dui ipsum, lobortis non nisi vitae,
                    convallis pulvinar nunc.
                </Text>
                <br />
                <Text size="p1" color="secondary">
                    Morbi mollis massa in eros tempus, ut venenatis ligula
                    posuere. Nam ut ante lectus. Integer congue risus arcu, et
                    ornare odio hendrerit eu. Mauris arcu ligula, interdum vitae
                    consectetur vitae, volutpat a elit. Nulla luctus faucibus
                    ipsum vitae maximus. Quisque in est nec libero commodo
                    egestas. Donec faucibus, felis eget euismod facilisis, urna
                    tortor molestie ex, eu eleifend leo tellus vel ligula.
                    Mauris et urna massa. Integer ultrices massa commodo
                    eleifend facilisis. Vestibulum dapibus magna cursus metus
                    pellentesque tempor. Donec blandit elementum feugiat. Sed
                    nec congue est.
                </Text>
                <br />
                <Text size="p1" color="secondary">
                    Nulla quam magna, aliquet et odio non, porta condimentum
                    tellus. Maecenas fringilla sodales erat eu facilisis. Nunc
                    rutrum purus quis diam tempus laoreet. Fusce gravida arcu et
                    lectus ultricies suscipit. Quisque sagittis tempus diam,
                    malesuada posuere lorem sagittis et. Duis eget eros nibh.
                    Aenean at augue tincidunt nunc consequat porta.
                </Text>
                <br />
                <Text size="p1" color="secondary">
                    Nunc ac congue lacus, ac vulputate lectus. Suspendisse vel
                    malesuada tellus. In nec fringilla elit. Cras vitae metus et
                    leo convallis consectetur. Cras quis congue sapien, vitae
                    aliquet ante. Integer sed lorem pretium, vestibulum arcu eu,
                    imperdiet mauris. Nam blandit pharetra feugiat. Maecenas
                    eget ante metus. Vivamus pretium ipsum justo, a faucibus ex
                    dictum non. Vestibulum et dui diam.
                </Text>
            </Box>
  },
  decorators: [withPageBackground]
}`,...f.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Add asset',
    isOpen: true,
    onRequestClose: action('onRequestClose'),
    children: shortBody,
    buttonCount: 2
  },
  argTypes: {
    buttonCount: {
      control: {
        type: 'inline-radio'
      },
      options: [1, 2]
    },
    footer: {
      control: false
    },
    children: {
      control: false
    }
  },
  render: ({
    buttonCount,
    isOpen,
    onRequestClose,
    ...args
  }) => <StandardModal {...args} {...useModalOpenState(isOpen, onRequestClose)} footer={<ModalFooter primaryLabel="Confirm" onPrimaryClick={action('confirm')} secondaryLabel={buttonCount >= 2 ? 'Cancel' : undefined} onSecondaryClick={action('cancel')} />} />,
  decorators: [withPageBackground]
}`,...c.parameters?.docs?.source},description:{story:"The `footer` prop pins its content to the bottom of the modal with a 1px\ntop divider. The body area above scrolls; the footer stays put.\n`ModalFooter` is the locked-down footer for it: one primary action and an\noptional secondary action, with variant, size and ordering fixed so every\nmodal footer looks the same. Use the `buttonCount` control to preview one\nor two buttons.",...c.parameters?.docs?.description}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Fahrzeug hinzugefügt',
    isOpen: true,
    onRequestClose: action('onRequestClose'),
    children: germanBody,
    lang: germanLabels
  },
  decorators: [withPageBackground]
}`,...m.parameters?.docs?.source},description:{story:"`lang` replaces the one label the modal owns: the accessible name of the\nclose button in the header. It is not visible text.",...m.parameters?.docs?.description}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    title: '車両を追加',
    isOpen: true,
    onRequestClose: fn(),
    lang: japaneseLabels,
    switchLabel: 'ラベルを切り替える'
  },
  argTypes: {
    children: {
      control: false
    }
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
  render: args => <LabelSwitchingModal {...args} />,
  play: async ({
    args,
    step
  }) => {
    const body = within(document.body);
    const [dialog] = await body.findAllByRole('dialog');
    const closeButton = within(dialog).getAllByRole('button', {
      name: 'close'
    })[0];
    await waitFor(async () => {
      await expect(dialog).toBeVisible();
    });
    const dialogBox = await settledBox(dialog);
    const closeButtonBox = await settledBox(closeButton);
    await step('the close button takes its name from lang', async () => {
      await userEvent.click(within(dialog).getAllByRole('button', {
        name: args.switchLabel
      })[0]);
      await expect(within(dialog).getAllByRole('button', {
        name: japaneseLabels.close
      })[0]).toBe(closeButton);
    });
    await step('switching labels leaves the box unchanged', async () => {
      await expect(await settledBox(dialog)).toBe(dialogBox);
      await expect(await settledBox(closeButton)).toBe(closeButtonBox);
    });
    await step('the translated close button closes the modal', async () => {
      await userEvent.click(closeButton);
      await expect(args.onRequestClose).toHaveBeenCalledWith('button');
      await waitFor(async () => {
        await expect(body.queryByRole('dialog')).not.toBeInTheDocument();
      });
    });
  }
}`,...d.parameters?.docs?.source},description:{story:"The button in the body switches the modal between its English default and\nthe labels in `lang`, so one modal can be measured in both states.",...d.parameters?.docs?.description}}};const G=["Standard","WithFooterActions","TranslatedLabels","TranslatedLabelsInteractionTest"];export{f as Standard,m as TranslatedLabels,d as TranslatedLabelsInteractionTest,c as WithFooterActions,G as __namedExportsOrder,X as default};
