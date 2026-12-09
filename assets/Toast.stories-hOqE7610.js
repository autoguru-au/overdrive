import{r as e,m as k,B as R,h as _}from"./iframe-CUFOCTfl.js";import{A as O}from"./Actions-BpKPezEz.js";import{B as u}from"./Button-Hc_wV5o3.js";import{S as N}from"./StandardModal-CQMu8uui.js";import{T as C}from"./Text-BI7wbXGG.js";import{A as D}from"./Alert-C_7dIGFR.js";import{s as A}from"./flex-CRfLlfDS.js";import{_ as I}from"./Portal-BO-NitSQ.js";/* empty css                              *//* empty css                             */import"./preload-helper-PPVm8Dsz.js";import"./Column-CCwE5hLv.js";import"./Column.css-CFZJPkX_.js";import"./resolveResponsiveProps-DkWOd-cN.js";/* empty css                                            */import"./Icon-mZE1044T.js";/* empty css                            */import"./ProgressSpinner-DcXh9sOB.js";import"./ProgressSpinner.css-CHY4xgUc.js";import"./Button.css-0fiVQ-zZ.js";import"./Modal-BVRECrL_.js";/* empty css                             *//* empty css                                     */import"./XIcon-Bhzi_i4-.js";import"./IntentStripe-DuocFwCy.js";/* empty css                                    */import"./Alert.css-BY50owf3.js";import"./InformationIcon-P9W09wLM.js";import"./AlertCircleIcon-BkJxVmMx.js";import"./index-CNYtoJSh.js";import"./index-DVY-WYy-.js";var M="vlw1ec0",F="vlw1ec2";const m=5e3;let P=-1;const q=()=>++P,J=(t,a)=>{switch(a.type){case 0:return{...t,toasts:[...t.toasts,a.config]};case 1:return{...t,toasts:t.toasts.filter(({id:s})=>s!==a.id)};default:return t}},E=e.createContext(null),U=({children:t})=>{const[{toasts:a},s]=e.useReducer(J,{toasts:[]}),o=e.useCallback(r=>{s({type:0,config:{...r,id:q()}})},[]),n=e.useCallback(r=>{s({type:1,id:r})},[]);return e.createElement(E.Provider,{value:o},t,e.createElement(I,null,e.createElement(R,{display:"flex",position:"fixed",alignItems:"center",justifyContent:"center",className:M},e.createElement("div",{className:A({gap:"2"})},a.map(r=>e.createElement(L,{key:r.id,...r,remove:n}))))))},y=({children:t})=>e.useContext(E)!==null?e.createElement(e.Fragment,null,t):e.createElement(U,null,t),h=()=>{const t=e.useContext(E);return k.invariant(t!==null,"No `ToastProvider` setup"),e.useMemo(()=>{const a=(s,o=m,n)=>t({...n,message:s,duration:o,intent:"information"});return a.success=(s,o=m,n)=>t({...n,message:s,duration:o,intent:"success"}),a.danger=(s,o=m,n)=>t({...n,message:s,duration:o,intent:"danger"}),a.information=(s,o=m,n)=>t({...n,message:s,duration:o,intent:"information"}),a.warning=(s,o=m,n)=>t({...n,message:s,duration:o,intent:"warning"}),a},[t])},L=({remove:t,duration:a,message:s,id:o,intent:n,appearance:r})=>{const i=e.useCallback(()=>{t(o)},[o,t]);return _&&e.useLayoutEffect(()=>{const c=setTimeout(()=>{i()},a);return()=>{clearTimeout(c)}},[i]),e.createElement(D,{dismissible:!0,appearance:r,intent:n,className:F,onRequestClose:i},s)};try{y.displayName="ToastProvider",y.__docgenInfo={description:"",displayName:"ToastProvider",props:{}}}catch{}const{expect:l,waitFor:K,within:S}=__STORYBOOK_MODULE_TEST__,St={title:"Components/Toast (useToast)",decorators:[t=>e.createElement(y,null,e.createElement(t,null))]},p=()=>{const t=h();return e.createElement(O,null,e.createElement(u,{onClick:()=>t.success("Successful message!")},"Success"),e.createElement(u,{onClick:()=>t.danger("Danger  message!")},"Danger"),e.createElement(u,{onClick:()=>t.information(e.createElement(C,null,"Im some text, which is ",e.createElement(C,{strong:!0},"bolded!")))},"Custom"))},f={render:()=>{const t=h();return e.createElement(N,{isOpen:!0,title:"Test inside modal"},e.createElement("div",{style:{padding:20}},e.createElement(u,{onClick:()=>t.success("Successful message!")},"Success")))},parameters:{chromatic:{disable:!0}}},Y="(prefers-reduced-motion: reduce)",w="Saved the booking",T="Sent the invoice",v=t=>{const{animationName:a,animationDuration:s}=getComputedStyle(t);if(a==="none")return null;const n=Array.from(document.styleSheets).flatMap(r=>Array.from(r.cssRules)).find(r=>r instanceof CSSKeyframesRule&&r.name===a)?.cssRules[0];return{duration:s,from:{opacity:n?.style.opacity,fromAbove:/translateY\(calc\(.+\* -1\)\)/.test(n?.style.transform??"")}}},x={duration:"0.2s",from:{opacity:"0",fromAbove:!0}},B=()=>Promise.all(Array.from(document.querySelectorAll('[role="alert"]')).flatMap(t=>t.getAnimations({subtree:!0})).map(({finished:t})=>t)),d={tags:["test","!autodocs","skip-themes"],parameters:{chromatic:{disable:!0}},render:()=>{const t=h();return e.createElement(O,null,e.createElement(u,{withDoubleClicks:!0,onClick:()=>t.success(w)},"First"),e.createElement(u,{withDoubleClicks:!0,onClick:()=>t.success(T)},"Second"))},play:async({canvasElement:t,userEvent:a,step:s})=>{const o=globalThis.matchMedia(Y).matches,n=S(t),r=S(document.body),i=async c=>(await r.findByText(c)).closest('[role="alert"]');await s(o?"a toast appears in place":"a toast drops in as it fades in",async()=>{await a.click(n.getAllByRole("button",{name:"First"})[0]);const c=await i(w);await l(v(c)).toEqual(o?null:x),await B(),await l(getComputedStyle(c).opacity).toBe("1"),await l(getComputedStyle(c).transform).toBe("none")}),await s("the next toast leaves the first where it is",async()=>{const c=await i(w),g=c.getBoundingClientRect().toJSON();await a.click(n.getAllByRole("button",{name:"Second"})[0]);const b=await i(T);await l(v(b)).toEqual(o?null:x),await l(c.getBoundingClientRect().toJSON()).toEqual(g),await B(),await K(()=>l(c.getBoundingClientRect().toJSON()).toEqual(g))})}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`() => {
  const toast = useToast();
  return <Actions>
            <Button onClick={() => toast.success('Successful message!')}>
                Success
            </Button>
            <Button onClick={() => toast.danger('Danger  message!')}>
                Danger
            </Button>
            <Button onClick={() => toast.information(<Text>
                            Im some text, which is <Text strong>bolded!</Text>
                        </Text>)}>
                Custom
            </Button>
        </Actions>;
}`,...p.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => {
    const toast = useToast();
    return <StandardModal isOpen title="Test inside modal">
                <div style={{
        padding: 20
      }}>
                    <Button onClick={() => toast.success('Successful message!')}>
                        Success
                    </Button>
                </div>
            </StandardModal>;
  },
  parameters: {
    chromatic: {
      disable: true
    }
  }
}`,...f.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  // Out of Chromatic and the theme matrix: it asserts on animations
  // mid-flight and has no stable visual state to capture.
  tags: ['test', '!autodocs', 'skip-themes'],
  parameters: {
    chromatic: {
      disable: true
    }
  },
  render: () => {
    const toast = useToast();
    return <Actions>
                <Button withDoubleClicks onClick={() => toast.success(FIRST)}>
                    First
                </Button>
                <Button withDoubleClicks onClick={() => toast.success(SECOND)}>
                    Second
                </Button>
            </Actions>;
  },
  play: async ({
    canvasElement,
    userEvent,
    step
  }) => {
    const reduced = globalThis.matchMedia(REDUCED_MOTION).matches;
    const canvas = within(canvasElement);
    const page = within(document.body);
    const toastOf = async (text: string) => {
      const found = await page.findByText(text);
      return found.closest('[role="alert"]') as HTMLElement;
    };
    await step(reduced ? 'a toast appears in place' : 'a toast drops in as it fades in', async () => {
      await userEvent.click(canvas.getAllByRole('button', {
        name: 'First'
      })[0]);
      const first = await toastOf(FIRST);
      await expect(entranceOf(first)).toEqual(reduced ? null : DROP_IN);
      await settle();
      await expect(getComputedStyle(first).opacity).toBe('1');
      await expect(getComputedStyle(first).transform).toBe('none');
    });
    await step('the next toast leaves the first where it is', async () => {
      const first = await toastOf(FIRST);
      const before = first.getBoundingClientRect().toJSON();
      await userEvent.click(canvas.getAllByRole('button', {
        name: 'Second'
      })[0]);
      const second = await toastOf(SECOND);
      await expect(entranceOf(second)).toEqual(reduced ? null : DROP_IN);
      await expect(first.getBoundingClientRect().toJSON()).toEqual(before);
      await settle();
      await waitFor(() => expect(first.getBoundingClientRect().toJSON()).toEqual(before));
    });
  }
}`,...d.parameters?.docs?.source},description:{story:`Each toast drops in as it fades in, and a toast that arrives leaves the ones
already showing where they are. Nothing moves for a reader who has asked
for less motion.`,...d.parameters?.docs?.description}}};const Tt=["Standard","InsideModal","EntranceTest"];export{d as EntranceTest,f as InsideModal,p as Standard,Tt as __namedExportsOrder,St as default};
