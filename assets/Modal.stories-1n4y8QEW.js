import{r as e,B as k}from"./iframe-CUFOCTfl.js";import{u as B}from"./index-hbJY7_be.js";import{B as x}from"./Button-Hc_wV5o3.js";import{T as c}from"./Text-BI7wbXGG.js";import{M as E}from"./Modal-BVRECrL_.js";import"./preload-helper-PPVm8Dsz.js";import"./styles.css-Z0GgGdSZ.js";import"./Icon-mZE1044T.js";import"./resolveResponsiveProps-DkWOd-cN.js";/* empty css                            */import"./ProgressSpinner-DcXh9sOB.js";import"./ProgressSpinner.css-CHY4xgUc.js";import"./Button.css-0fiVQ-zZ.js";/* empty css                              */import"./Portal-BO-NitSQ.js";import"./index-CNYtoJSh.js";import"./index-DVY-WYy-.js";/* empty css                             */const{action:M}=__STORYBOOK_MODULE_ACTIONS__,{expect:s,fn:T,waitFor:y,within:q}=__STORYBOOK_MODULE_TEST__,Z={title:"Components/Modal",component:E,parameters:{chromatic:{disable:!0}},argTypes:{children:{control:!1}},render:({isOpen:t,onRequestClose:n,...a})=>e.createElement(E,{...a,...B(t,n)})},C=()=>e.createElement(e.Fragment,null,e.createElement(k,{backgroundColor:"gray200",padding:"5",borderRadius:"medium"},e.createElement("p",null,"Hello, I am a modal body!")),e.createElement(c,{size:"p1",color:"secondary"},"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis convallis neque a laoreet maximus. Vestibulum hendrerit quam at mi venenatis faucibus at vel nisi. In ut risus et ipsum tincidunt tempor. Suspendisse potenti. Praesent faucibus posuere risus, at congue mauris porttitor ut. Donec sit amet elit vitae purus dictum aliquet quis ut ligula. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Vestibulum dui sapien, porttitor ac erat vel, malesuada rutrum mauris. Nam arcu tellus, pretium ut aliquet eget, ultrices vel est. Maecenas dapibus volutpat eros a volutpat."),e.createElement("br",null),e.createElement(c,{size:"p1",color:"secondary"},"Sed ante dui, sagittis sit amet tortor nec, egestas tincidunt mauris. Phasellus sed felis arcu. Etiam sit amet pharetra risus, a posuere magna. Pellentesque finibus arcu vitae orci luctus sagittis. Proin porta metus ut dapibus pharetra. Sed interdum mi et tristique aliquam. Curabitur finibus at dolor eu fermentum. Cras diam mauris, malesuada quis lacinia eu, porttitor at lectus. Duis pellentesque ante eget efficitur lacinia. Vivamus ornare venenatis tortor euismod imperdiet."),e.createElement("br",null),e.createElement(c,{size:"p1",color:"secondary"},"Nulla condimentum iaculis nisi, quis lobortis ligula. Nulla tempus semper velit, id ullamcorper orci molestie vel. Sed maximus nisi ac risus malesuada, quis varius purus interdum. Donec volutpat dolor in euismod hendrerit. Integer posuere tortor sit amet turpis viverra euismod. Mauris scelerisque ex diam, eget sodales erat accumsan vel. Etiam interdum odio a tortor fermentum, molestie interdum tellus bibendum. Vivamus vitae pulvinar ante. Aenean convallis aliquam velit congue ultricies. Aenean vel blandit erat. Mauris quis auctor nibh. Morbi dui ipsum, lobortis non nisi vitae, convallis pulvinar nunc."),e.createElement("br",null),e.createElement(c,{size:"p1",color:"secondary"},"Morbi mollis massa in eros tempus, ut venenatis ligula posuere. Nam ut ante lectus. Integer congue risus arcu, et ornare odio hendrerit eu. Mauris arcu ligula, interdum vitae consectetur vitae, volutpat a elit. Nulla luctus faucibus ipsum vitae maximus. Quisque in est nec libero commodo egestas. Donec faucibus, felis eget euismod facilisis, urna tortor molestie ex, eu eleifend leo tellus vel ligula. Mauris et urna massa. Integer ultrices massa commodo eleifend facilisis. Vestibulum dapibus magna cursus metus pellentesque tempor. Donec blandit elementum feugiat. Sed nec congue est."),e.createElement("br",null),e.createElement(c,{size:"p1",color:"secondary"},"Nulla quam magna, aliquet et odio non, porta condimentum tellus. Maecenas fringilla sodales erat eu facilisis. Nunc rutrum purus quis diam tempus laoreet. Fusce gravida arcu et lectus ultricies suscipit. Quisque sagittis tempus diam, malesuada posuere lorem sagittis et. Duis eget eros nibh. Aenean at augue tincidunt nunc consequat porta."),e.createElement("br",null),e.createElement(c,{size:"p1",color:"secondary"},"Nunc ac congue lacus, ac vulputate lectus. Suspendisse vel malesuada tellus. In nec fringilla elit. Cras vitae metus et leo convallis consectetur. Cras quis congue sapien, vitae aliquet ante. Integer sed lorem pretium, vestibulum arcu eu, imperdiet mauris. Nam blandit pharetra feugiat. Maecenas eget ante metus. Vivamus pretium ipsum justo, a faucibus ex dictum non. Vestibulum et dui diam.")),h={args:{isOpen:!0,onRequestClose:M("onRequestClose"),children:e.createElement(C,null)}},m={tags:["test","!autodocs","skip-themes"],args:{isOpen:!0,onRequestClose:T(),children:e.createElement(C,null)},play:async({args:t,userEvent:n,step:a})=>{const d=q(document.body);await a("other keys leave the modal open",async()=>{await n.keyboard("{Enter}"),await s(d.getAllByRole("presentation")[0]).toBeInTheDocument()}),await a("Escape closes the modal",async()=>{await n.keyboard("{Escape}"),await y(async()=>{await s(d.queryAllByRole("presentation")).toHaveLength(0)})}),await a("reports the escapeKeyDown reason",async()=>{await s(t.onRequestClose).toHaveBeenCalledWith("escapeKeyDown")})}},R="(prefers-reduced-motion: reduce)",O="Open the modal",D=()=>{const t=document.createElement("div");t.style.transition="opacity 1s",document.body.append(t);const n=getComputedStyle(t).transitionProperty==="none";return t.remove(),n},N=t=>{const[n,a]=e.useState(!1);return e.createElement(e.Fragment,null,e.createElement(x,{withDoubleClicks:!0,onClick:()=>a(!0)},O),e.createElement(E,{...t,isOpen:n,onRequestClose:()=>a(!1)}))},p={tags:["test","!autodocs","skip-themes"],parameters:{chromatic:{disable:!0}},args:{children:e.createElement(C,null)},render:t=>e.createElement(N,{...t}),play:async({canvasElement:t,userEvent:n,step:a})=>{const d=globalThis.matchMedia(R).matches,g=D(),b=[],S=r=>{const o=r.target,l=o.getAnimations().find(u=>u instanceof CSSTransition&&u.transitionProperty===r.propertyName),[f]=l?.effect?.getKeyframes()??[];b.push({property:r.propertyName,target:o,from:f?.[r.propertyName]})};document.addEventListener("transitionrun",S);try{await n.click(q(t).getAllByRole("button",{name:O})[0]);const r=q(document.body),[o]=await r.findAllByRole("presentation"),l=o.previousElementSibling,f=i=>b.filter(w=>w.target===i).map(({property:w})=>w).toSorted();await a(g?"the backdrop appears without a transition":"the backdrop fades in from clear",async()=>{await y(()=>s(f(l)).toEqual(g?[]:["opacity"])),g||await s(b.find(({target:i})=>i===l)?.from).toBe("0")});let u="the dialog fades in as it grows to size",v=["opacity","transform"];g?(u="the dialog appears without a transition",v=[]):d&&(u="the dialog fades in, without growing",v=["opacity"]),await a(u,async()=>{await y(()=>s(f(o)).toEqual(v))}),await a("both come to rest at full strength",async()=>{await Promise.all([l,o].flatMap(i=>i.getAnimations()).map(({finished:i})=>i)),await y(()=>{s(getComputedStyle(l).opacity).toBe("0.75"),s(getComputedStyle(o).opacity).toBe("1"),s(getComputedStyle(o).transform).toBe("none")})})}finally{document.removeEventListener("transitionrun",S)}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    isOpen: true,
    onRequestClose: action('onRequestClose'),
    children: <ModalContent />
  }
}`,...h.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  tags: ['test', '!autodocs', 'skip-themes'],
  args: {
    isOpen: true,
    onRequestClose: fn(),
    children: <ModalContent />
  },
  play: async ({
    args,
    userEvent,
    step
  }) => {
    // The modal renders through a Portal, so it sits outside \`canvasElement\`
    // — scope queries to the document body rather than the story canvas.
    const portal = within(document.body);
    await step('other keys leave the modal open', async () => {
      await userEvent.keyboard('{Enter}');
      await expect(portal.getAllByRole('presentation')[0]).toBeInTheDocument();
    });
    await step('Escape closes the modal', async () => {
      await userEvent.keyboard('{Escape}');
      await waitFor(async () => {
        await expect(portal.queryAllByRole('presentation')).toHaveLength(0);
      });
    });
    await step('reports the escapeKeyDown reason', async () => {
      await expect(args.onRequestClose).toHaveBeenCalledWith('escapeKeyDown');
    });
  }
}`,...m.parameters?.docs?.source},description:{story:"Keyboard behaviour for `closeOnEscapeKeyDown`. Kept off the docs page but\nleft in the sidebar, so you can watch the steps run in the Interactions\npanel.",...m.parameters?.docs?.description}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  // Out of Chromatic and the theme matrix: it asserts on transition events
  // mid-flight and has no stable visual state to capture.
  tags: ['test', '!autodocs', 'skip-themes'],
  parameters: {
    chromatic: {
      disable: true
    }
  },
  args: {
    children: <ModalContent />
  },
  render: args => <OpenOnClick {...args} />,
  play: async ({
    canvasElement,
    userEvent,
    step
  }) => {
    const reduced = globalThis.matchMedia(REDUCED_MOTION).matches;
    const off = transitionsOff();
    const started: {
      property: string;
      target: EventTarget | null;
      from?: string;
    }[] = [];
    const record = (event: TransitionEvent) => {
      const target = event.target as Element;
      // Where it starts from, read while it runs.
      const transition = target.getAnimations().find((animation): animation is CSSTransition => animation instanceof CSSTransition && animation.transitionProperty === event.propertyName);
      const [first] = (transition?.effect as KeyframeEffect | undefined)?.getKeyframes() ?? [];
      started.push({
        property: event.propertyName,
        target,
        from: first?.[event.propertyName] as string | undefined
      });
    };
    document.addEventListener('transitionrun', record);
    try {
      await userEvent.click(within(canvasElement).getAllByRole('button', {
        name: OPEN_LABEL
      })[0]);
      const portal = within(document.body);
      const [dialog] = await portal.findAllByRole('presentation');
      const backdrop = dialog.previousElementSibling as HTMLElement;
      const propertiesOf = (target: Element) => started.filter(entry => entry.target === target).map(({
        property
      }) => property).toSorted();
      await step(off ? 'the backdrop appears without a transition' : 'the backdrop fades in from clear', async () => {
        await waitFor(() => expect(propertiesOf(backdrop)).toEqual(off ? [] : ['opacity']));
        if (!off) await expect(started.find(({
          target
        }) => target === backdrop)?.from).toBe('0');
      });
      let dialogStep = 'the dialog fades in as it grows to size';
      let expected = ['opacity', 'transform'];
      if (off) {
        dialogStep = 'the dialog appears without a transition';
        expected = [];
      } else if (reduced) {
        dialogStep = 'the dialog fades in, without growing';
        expected = ['opacity'];
      }
      await step(dialogStep, async () => {
        await waitFor(() => expect(propertiesOf(dialog)).toEqual(expected));
      });
      await step('both come to rest at full strength', async () => {
        await Promise.all([backdrop, dialog].flatMap(element => element.getAnimations()).map(({
          finished
        }) => finished));
        // With transitions off there is nothing to wait for, so wait
        // for the open state itself.
        await waitFor(() => {
          expect(getComputedStyle(backdrop).opacity).toBe('0.75');
          expect(getComputedStyle(dialog).opacity).toBe('1');
          expect(getComputedStyle(dialog).transform).toBe('none');
        });
      });
    } finally {
      document.removeEventListener('transitionrun', record);
    }
  }
}`,...p.parameters?.docs?.source},description:{story:`The entrance: the backdrop fades in from clear with the dialog, and the
dialog grows from just below its size. A reader who has asked for less
motion gets the fades without the growth.`,...p.parameters?.docs?.description}}};const $=["Standard","KeyboardTest","EntranceTest"];export{p as EntranceTest,m as KeyboardTest,h as Standard,$ as __namedExportsOrder,Z as default};
