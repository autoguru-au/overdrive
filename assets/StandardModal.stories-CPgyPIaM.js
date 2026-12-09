import{r as w,B as d,e}from"./iframe-CUFOCTfl.js";import{u as T}from"./index-hbJY7_be.js";import{B as C}from"./Button-Hc_wV5o3.js";import{T as o}from"./Text-BI7wbXGG.js";import{T as F}from"./TextInput-DoShHhT2.js";import{S as q}from"./StandardModal-CQMu8uui.js";import"./preload-helper-PPVm8Dsz.js";import"./styles.css-Z0GgGdSZ.js";import"./Icon-mZE1044T.js";import"./resolveResponsiveProps-DkWOd-cN.js";/* empty css                            */import"./ProgressSpinner-DcXh9sOB.js";import"./ProgressSpinner.css-CHY4xgUc.js";import"./Button.css-0fiVQ-zZ.js";/* empty css                              */import"./withEnhancedInput-D8MdJSZG.js";/* empty css                                   */import"./withEnhancedInput.css-D-1x0f2l.js";/* empty css                                         */import"./Modal-BVRECrL_.js";import"./Portal-BO-NitSQ.js";import"./index-CNYtoJSh.js";import"./index-DVY-WYy-.js";/* empty css                             *//* empty css                                     */import"./XIcon-Bhzi_i4-.js";const E=({primaryLabel:t,onPrimaryClick:a,secondaryLabel:i,onSecondaryClick:s,className:n,testId:r})=>w.createElement(d,{odComponent:"modal-footer",testId:r,display:"flex",alignItems:"center",justifyContent:"flexEnd",gap:"3",width:"full",paddingY:"5",paddingX:"5",className:n},i?w.createElement(C,{variant:"secondary",size:"medium",onClick:s},i):null,w.createElement(C,{variant:"primary",size:"medium",onClick:a},t));E.displayName="ModalFooter";try{E.displayName="ModalFooter",E.__docgenInfo={description:"Locked-down footer for the `footer` slot on `StandardModal`: one primary\naction and an optional secondary action, right-aligned with a 12px gap and\nstandard padding. Button variant, size and ordering are fixed so every\nmodal footer looks the same — only the labels and click handlers are the\nconsumer's.",displayName:"ModalFooter",props:{primaryLabel:{defaultValue:null,description:"Label for the primary action button, rendered on the far right.",name:"primaryLabel",required:!0,type:{name:"string"}},onPrimaryClick:{defaultValue:null,description:`Called when the primary button is clicked. Closing the modal is the
consumer's job — nothing here closes it, so a Save that validates or
awaits an async call never closes the modal before the work finishes.`,name:"onPrimaryClick",required:!1,type:{name:"MouseEventHandler<HTMLButtonElement>"}},secondaryLabel:{defaultValue:null,description:`Label for the optional secondary button (e.g. Cancel), rendered to the
left of the primary. Omit for a single-button footer.`,name:"secondaryLabel",required:!1,type:{name:"string"}},onSecondaryClick:{defaultValue:null,description:"Called when the secondary button is clicked.",name:"onSecondaryClick",required:!1,type:{name:"MouseEventHandler<HTMLButtonElement>"}},className:{defaultValue:null,description:"Flexible className that accepts strings, arrays and objects",name:"className",required:!1,type:{name:"ClassValue"}},testId:{defaultValue:null,description:"The test ID will be rendered as a data attribute `data-testid` on the element for use with test assertions",name:"testId",required:!1,type:{name:"string"}}}}}catch{}const{action:c}=__STORYBOOK_MODULE_ACTIONS__,{expect:u,fn:k,userEvent:R,waitFor:m,within:l}=__STORYBOOK_MODULE_TEST__,le={title:"Components/Modal: Standard with Title",tags:["skip-themes"],component:q,argTypes:{children:{control:!1}},render:({isOpen:t,onRequestClose:a,...i})=>e.createElement(q,{...i,...T(t,a)})},S=t=>e.createElement("div",{style:{minHeight:"880px"}},e.createElement(t,null),e.createElement(o,{size:"p1",color:"secondary"},"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis convallis neque a laoreet maximus. Vestibulum hendrerit quam at mi venenatis faucibus at vel nisi. In ut risus et ipsum tincidunt tempor. Suspendisse potenti. Praesent faucibus posuere risus, at congue mauris porttitor ut. Donec sit amet elit vitae purus dictum aliquet quis ut ligula. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Vestibulum dui sapien, porttitor ac erat vel, malesuada rutrum mauris. Nam arcu tellus, pretium ut aliquet eget, ultrices vel est. Maecenas dapibus volutpat eros a volutpat."),e.createElement("br",null),e.createElement(o,{size:"p1",color:"secondary"},"Sed ante dui, sagittis sit amet tortor nec, egestas tincidunt mauris. Phasellus sed felis arcu. Etiam sit amet pharetra risus, a posuere magna. Pellentesque finibus arcu vitae orci luctus sagittis. Proin porta metus ut dapibus pharetra. Sed interdum mi et tristique aliquam. Curabitur finibus at dolor eu fermentum. Cras diam mauris, malesuada quis lacinia eu, porttitor at lectus. Duis pellentesque ante eget efficitur lacinia. Vivamus ornare venenatis tortor euismod imperdiet."),e.createElement("br",null),e.createElement(o,{size:"p1",color:"secondary"},"Nulla condimentum iaculis nisi, quis lobortis ligula. Nulla tempus semper velit, id ullamcorper orci molestie vel. Sed maximus nisi ac risus malesuada, quis varius purus interdum. Donec volutpat dolor in euismod hendrerit. Integer posuere tortor sit amet turpis viverra euismod. Mauris scelerisque ex diam, eget sodales erat accumsan vel. Etiam interdum odio a tortor fermentum, molestie interdum tellus bibendum. Vivamus vitae pulvinar ante. Aenean convallis aliquam velit congue ultricies. Aenean vel blandit erat. Mauris quis auctor nibh. Morbi dui ipsum, lobortis non nisi vitae, convallis pulvinar nunc."),e.createElement("br",null),e.createElement(o,{size:"p1",color:"secondary"},"Morbi mollis massa in eros tempus, ut venenatis ligula posuere. Nam ut ante lectus. Integer congue risus arcu, et ornare odio hendrerit eu. Mauris arcu ligula, interdum vitae consectetur vitae, volutpat a elit. Nulla luctus faucibus ipsum vitae maximus. Quisque in est nec libero commodo egestas. Donec faucibus, felis eget euismod facilisis, urna tortor molestie ex, eu eleifend leo tellus vel ligula. Mauris et urna massa. Integer ultrices massa commodo eleifend facilisis. Vestibulum dapibus magna cursus metus pellentesque tempor. Donec blandit elementum feugiat. Sed nec congue est."),e.createElement("br",null),e.createElement(o,{size:"p1",color:"secondary"},"Nulla quam magna, aliquet et odio non, porta condimentum tellus. Maecenas fringilla sodales erat eu facilisis. Nunc rutrum purus quis diam tempus laoreet. Fusce gravida arcu et lectus ultricies suscipit. Quisque sagittis tempus diam, malesuada posuere lorem sagittis et. Duis eget eros nibh. Aenean at augue tincidunt nunc consequat porta."),e.createElement("br",null),e.createElement(o,{size:"p1",color:"secondary"},"Nunc ac congue lacus, ac vulputate lectus. Suspendisse vel malesuada tellus. In nec fringilla elit. Cras vitae metus et leo convallis consectetur. Cras quis congue sapien, vitae aliquet ante. Integer sed lorem pretium, vestibulum arcu eu, imperdiet mauris. Nam blandit pharetra feugiat. Maecenas eget ante metus. Vivamus pretium ipsum justo, a faucibus ex dictum non. Vestibulum et dui diam.")),x={args:{title:"Title",isOpen:!0,onRequestClose:c("onChange"),children:e.createElement(d,{padding:"7"},e.createElement(o,{size:"p1",color:"secondary"},"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis convallis neque a laoreet maximus. Vestibulum hendrerit quam at mi venenatis faucibus at vel nisi. In ut risus et ipsum tincidunt tempor. Suspendisse potenti. Praesent faucibus posuere risus, at congue mauris porttitor ut. Donec sit amet elit vitae purus dictum aliquet quis ut ligula. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Vestibulum dui sapien, porttitor ac erat vel, malesuada rutrum mauris. Nam arcu tellus, pretium ut aliquet eget, ultrices vel est. Maecenas dapibus volutpat eros a volutpat."),e.createElement("br",null),e.createElement(o,{size:"p1",color:"secondary"},"Sed ante dui, sagittis sit amet tortor nec, egestas tincidunt mauris. Phasellus sed felis arcu. Etiam sit amet pharetra risus, a posuere magna. Pellentesque finibus arcu vitae orci luctus sagittis. Proin porta metus ut dapibus pharetra. Sed interdum mi et tristique aliquam. Curabitur finibus at dolor eu fermentum. Cras diam mauris, malesuada quis lacinia eu, porttitor at lectus. Duis pellentesque ante eget efficitur lacinia. Vivamus ornare venenatis tortor euismod imperdiet."),e.createElement("br",null),e.createElement(o,{size:"p1",color:"secondary"},"Nulla condimentum iaculis nisi, quis lobortis ligula. Nulla tempus semper velit, id ullamcorper orci molestie vel. Sed maximus nisi ac risus malesuada, quis varius purus interdum. Donec volutpat dolor in euismod hendrerit. Integer posuere tortor sit amet turpis viverra euismod. Mauris scelerisque ex diam, eget sodales erat accumsan vel. Etiam interdum odio a tortor fermentum, molestie interdum tellus bibendum. Vivamus vitae pulvinar ante. Aenean convallis aliquam velit congue ultricies. Aenean vel blandit erat. Mauris quis auctor nibh. Morbi dui ipsum, lobortis non nisi vitae, convallis pulvinar nunc."),e.createElement("br",null),e.createElement(o,{size:"p1",color:"secondary"},"Morbi mollis massa in eros tempus, ut venenatis ligula posuere. Nam ut ante lectus. Integer congue risus arcu, et ornare odio hendrerit eu. Mauris arcu ligula, interdum vitae consectetur vitae, volutpat a elit. Nulla luctus faucibus ipsum vitae maximus. Quisque in est nec libero commodo egestas. Donec faucibus, felis eget euismod facilisis, urna tortor molestie ex, eu eleifend leo tellus vel ligula. Mauris et urna massa. Integer ultrices massa commodo eleifend facilisis. Vestibulum dapibus magna cursus metus pellentesque tempor. Donec blandit elementum feugiat. Sed nec congue est."),e.createElement("br",null),e.createElement(o,{size:"p1",color:"secondary"},"Nulla quam magna, aliquet et odio non, porta condimentum tellus. Maecenas fringilla sodales erat eu facilisis. Nunc rutrum purus quis diam tempus laoreet. Fusce gravida arcu et lectus ultricies suscipit. Quisque sagittis tempus diam, malesuada posuere lorem sagittis et. Duis eget eros nibh. Aenean at augue tincidunt nunc consequat porta."),e.createElement("br",null),e.createElement(o,{size:"p1",color:"secondary"},"Nunc ac congue lacus, ac vulputate lectus. Suspendisse vel malesuada tellus. In nec fringilla elit. Cras vitae metus et leo convallis consectetur. Cras quis congue sapien, vitae aliquet ante. Integer sed lorem pretium, vestibulum arcu eu, imperdiet mauris. Nam blandit pharetra feugiat. Maecenas eget ante metus. Vivamus pretium ipsum justo, a faucibus ex dictum non. Vestibulum et dui diam."))},decorators:[S]},O=e.createElement(d,{padding:"7"},e.createElement(o,{size:"p1",color:"secondary"},"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis convallis neque a laoreet maximus.")),g={args:{title:"Add asset",isOpen:!0,onRequestClose:c("onRequestClose"),children:O,buttonCount:2},argTypes:{buttonCount:{control:{type:"inline-radio"},options:[1,2]},footer:{control:!1},children:{control:!1}},render:({buttonCount:t,isOpen:a,onRequestClose:i,...s})=>e.createElement(q,{...s,...T(a,i),footer:e.createElement(E,{primaryLabel:"Confirm",onPrimaryClick:c("confirm"),secondaryLabel:t>=2?"Cancel":void 0,onSecondaryClick:c("cancel")})}),decorators:[S]},I={close:"Dialogfenster schließen"},A=e.createElement(d,{padding:"7"},e.createElement(o,{size:"p1",color:"secondary"},"Das Fahrzeug wurde zu Ihrer Flotte hinzugefügt.")),M={close:"ダイアログを閉じる"},b={args:{title:"Fahrzeug hinzugefügt",isOpen:!0,onRequestClose:c("onRequestClose"),children:A,lang:I},decorators:[S]},L=({switchLabel:t,lang:a,isOpen:i,onRequestClose:s,...n})=>{const[r,p]=w.useState(!1);return e.createElement(q,{...n,...T(i,s),lang:r?a:void 0},e.createElement(d,{padding:"7"},e.createElement(C,{onClick:()=>p(B=>!B)},t)))},N=()=>new Promise(t=>{requestAnimationFrame(()=>t())}),v=async(t,a="",i=0)=>{if(i===3)return a;await N();const{left:s,top:n,width:r,height:p}=t.getBoundingClientRect(),B=[s,n,r,p].join(" ");return v(t,B,B===a?i+1:0)},h={args:{title:"車両を追加",isOpen:!0,onRequestClose:k(),lang:M,switchLabel:"ラベルを切り替える"},argTypes:{children:{control:!1}},tags:["test","!autodocs","skip-themes"],parameters:{chromatic:{disableSnapshot:!0}},render:t=>e.createElement(L,{...t}),play:async({args:t,step:a})=>{const i=l(document.body),[s]=await i.findAllByRole("dialog"),n=l(s).getAllByRole("button",{name:"close"})[0];await m(async()=>{await u(s).toBeVisible()});const r=await v(s),p=await v(n);await a("the close button takes its name from lang",async()=>{await R.click(l(s).getAllByRole("button",{name:t.switchLabel})[0]),await u(l(s).getAllByRole("button",{name:M.close})[0]).toBe(n)}),await a("switching labels leaves the box unchanged",async()=>{await u(await v(s)).toBe(r),await u(await v(n)).toBe(p)}),await a("the translated close button closes the modal",async()=>{await R.click(n),await u(t.onRequestClose).toHaveBeenCalledWith("button"),await m(async()=>{await u(i.queryByRole("dialog")).not.toBeInTheDocument()})})}},y={args:{title:"Find an asset",isOpen:!1,onRequestClose:k(),children:O},tags:["test","!autodocs"],parameters:{chromatic:{disableSnapshot:!0}},render:({isOpen:t,onRequestClose:a,...i})=>{const[s,n]=w.useState(t);return e.createElement(e.Fragment,null,e.createElement(C,{onClick:()=>n(!0)},"Open modal"),e.createElement(q,{...i,isOpen:s,onRequestClose:r=>{a?.(r),n(!1)}}))},play:async({canvasElement:t,step:a})=>{const i=l(t),s=l(document.body),n=i.getAllByRole("button",{name:"Open modal"})[0];await a("opening moves focus to the close button",async()=>{await R.click(n);const[r]=await s.findAllByRole("dialog");await m(async()=>{await u(l(r).getAllByRole("button",{name:"close"})[0]).toHaveFocus()})}),await a("Escape closes it and focus returns to the trigger",async()=>{await R.keyboard("{Escape}"),await m(async()=>{await u(s.queryByRole("dialog")).not.toBeInTheDocument()}),await m(async()=>{await u(n).toHaveFocus()})})}},f={args:{title:"Register an asset",isOpen:!0,onRequestClose:c("onRequestClose"),children:e.createElement(d,{padding:"7"},e.createElement(F,{name:"registration",placeholder:"Registration",autoFocus:!0}))},decorators:[S],play:async()=>{const[t]=await l(document.body).findAllByRole("dialog");await m(async()=>{await u(l(t).getAllByRole("textbox")[0]).toHaveFocus()})}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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
}`,...x.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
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
}`,...g.parameters?.docs?.source},description:{story:"The `footer` prop pins its content to the bottom of the modal with a 1px\ntop divider. The body area above scrolls; the footer stays put.\n`ModalFooter` is the locked-down footer for it: one primary action and an\noptional secondary action, with variant, size and ordering fixed so every\nmodal footer looks the same. Use the `buttonCount` control to preview one\nor two buttons.",...g.parameters?.docs?.description}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Fahrzeug hinzugefügt',
    isOpen: true,
    onRequestClose: action('onRequestClose'),
    children: germanBody,
    lang: germanLabels
  },
  decorators: [withPageBackground]
}`,...b.parameters?.docs?.source},description:{story:"`lang` replaces the one label the modal owns: the accessible name of the\nclose button in the header. It is not visible text.",...b.parameters?.docs?.description}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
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
}`,...h.parameters?.docs?.source},description:{story:"The button in the body switches the modal between its English default and\nthe labels in `lang`, so one modal can be measured in both states.",...h.parameters?.docs?.description}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Find an asset',
    isOpen: false,
    onRequestClose: fn(),
    children: shortBody
  },
  // Out of Chromatic: \`Standard\` already snapshots the open modal, and this
  // play function checks where focus goes, not how anything looks. Theme
  // runs are already skipped by the meta's \`skip-themes\` tag.
  tags: ['test', '!autodocs'],
  parameters: {
    chromatic: {
      disableSnapshot: true
    }
  },
  render: ({
    isOpen,
    onRequestClose,
    ...args
  }) => {
    const [open, setOpen] = useState(isOpen);
    return <>
                <Button onClick={() => setOpen(true)}>Open modal</Button>
                <StandardModal {...args} isOpen={open} onRequestClose={reason => {
        onRequestClose?.(reason);
        setOpen(false);
      }} />
            </>;
  },
  play: async ({
    canvasElement,
    step
  }) => {
    const canvas = within(canvasElement);
    const body = within(document.body);
    const trigger = canvas.getAllByRole('button', {
      name: 'Open modal'
    })[0];
    await step('opening moves focus to the close button', async () => {
      await userEvent.click(trigger);
      const [dialog] = await body.findAllByRole('dialog');
      await waitFor(async () => {
        await expect(within(dialog).getAllByRole('button', {
          name: 'close'
        })[0]).toHaveFocus();
      });
    });
    await step('Escape closes it and focus returns to the trigger', async () => {
      await userEvent.keyboard('{Escape}');
      await waitFor(async () => {
        await expect(body.queryByRole('dialog')).not.toBeInTheDocument();
      });
      await waitFor(async () => {
        await expect(trigger).toHaveFocus();
      });
    });
  }
}`,...y.parameters?.docs?.source},description:{story:`Opening the modal moves focus into it, to the first tabbable element: the
close button in the header. Closing it returns focus to the button that
opened it.`,...y.parameters?.docs?.description}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Register an asset',
    isOpen: true,
    onRequestClose: action('onRequestClose'),
    children: <Box padding="7">
                <TextInput name="registration" placeholder="Registration" autoFocus />
            </Box>
  },
  decorators: [withPageBackground],
  play: async () => {
    const [dialog] = await within(document.body).findAllByRole('dialog');
    await waitFor(async () => {
      await expect(within(dialog).getAllByRole('textbox')[0]).toHaveFocus();
    });
  }
}`,...f.parameters?.docs?.source},description:{story:"A field given `autoFocus`, or any focusable element marked\n`data-autofocus`, takes focus when the modal opens instead of the close\nbutton.",...f.parameters?.docs?.description}}};const ce=["Standard","WithFooterActions","TranslatedLabels","TranslatedLabelsInteractionTest","FocusInteractionTest","InitialFocus"];export{y as FocusInteractionTest,f as InitialFocus,x as Standard,b as TranslatedLabels,h as TranslatedLabelsInteractionTest,g as WithFooterActions,ce as __namedExportsOrder,le as default};
