import{e,r as S,B as O}from"./iframe-BSHJ0V8d.js";import{B as _}from"./Badge-j1rsPhDM.js";import{B as $}from"./Button-MYhRsuBU.js";import{F as P}from"./FlexInline-Db3wEEKd.js";import{F as R}from"./FlexStack-Di_KybYX.js";import{S as F}from"./SearchBar-DPAT39ns.js";import{T as p}from"./Text-BZ9Z7TR4.js";import{T as z}from"./TextInput-CdeUsaHp.js";import{V as L}from"./VisuallyHidden-CIryP6h4.js";import{a as g,d as U,T as A,b as c,c as s}from"./TableRowGroup-BquGcAdP.js";import"./preload-helper-PPVm8Dsz.js";import"./Icon-Cre7N5O2.js";import"./resolveResponsiveProps-Dm4nKuEK.js";/* empty css                            */import"./Badge.css-DeyhbDZv.js";import"./ProgressSpinner-DWna5g_e.js";import"./ProgressSpinner.css-Fybo4h7V.js";import"./Button.css-DWKVdRzW.js";/* empty css                              *//* empty css                            */import"./flex-CnlX6Y8a.js";import"./useButton-D3Uoe1nc.js";import"./usePress-BaQYveUF.js";import"./mergeProps-BMWn2STg.js";import"./useEffectEvent-XFENADdX.js";import"./useGlobalListeners-DaxOXpqq.js";import"./index-BlTjoR18.js";import"./index-De7AK4wk.js";import"./useFocusRing-BtEK_OMq.js";import"./useFocusWithin-CEdEWNeL.js";import"./useField-lkrdFRWK.js";import"./useLabel-DhLV0PaO.js";import"./useLabels-D_SWz8UH.js";import"./useFormReset-D-7EfCsC.js";import"./useFormValidationState-DGXm_5EJ.js";import"./useControlledState-BfZqP8km.js";import"./useLocalizedStringFormatter-tfT263dV.js";import"./SearchBar.css-C2A58B41.js";import"./MagnifyingGlassIcon-Dg80Y6WW.js";import"./XIcon-B8NE5hq_.js";import"./withEnhancedInput-Bl57t55U.js";/* empty css                                   */import"./withEnhancedInput.css-qWfvxr9i.js";/* empty css                                         *//* empty css                                      *//* empty css                                     */import"./ArrowsDownUpIcon-q6OT40Ij.js";import"./IntentStripe-_VwY7tRa.js";/* empty css                                    */import"./CaretDownIcon-DMFeBXLB.js";const{expect:o,userEvent:d,within:H}=__STORYBOOK_MODULE_TEST__,Fe={title:"Components/Table/Expandable Rows",component:g,parameters:{docs:{description:{component:["Roll-up tables: a parent `TableRow` that expands to show child rows, free content, or both.","","Pass `expandable`, `expanded` and `onExpandedChange` to make the row a controlled disclosure, like `TableHeadCell`'s `sort` and `onSort`. Keep the open state in a map keyed by row id, so it survives sorting and filtering. `childRows` takes an array of `TableRow` elements; `expandedContent` takes any node and shows it in one full-width row."].join(`
`)}}}},h=[{id:"p1",reference:"1HGCM82605069",description:"3 bookings collected",amount:"$165.00",children:[{id:"p1-1",supplier:"Bridgestone",location:"Albion Park Rail NSW",amount:"$55.00"},{id:"p1-2",supplier:"Bob Jane T-Marts",location:"Wollongong NSW",amount:"$55.00"},{id:"p1-3",supplier:"Tyrepower",location:"Shellharbour NSW",amount:"$55.00"}]},{id:"p2",reference:"2FMDK3GC4BBA",description:"2 bookings collected",amount:"$110.00",children:[{id:"p2-1",supplier:"Midas",location:"Fortitude Valley QLD",amount:"$55.00"},{id:"p2-2",supplier:"Ultra Tune",location:"Newstead QLD",amount:"$55.00"}]},{id:"p3",reference:"3VWFE21C04M",description:"1 booking collected",amount:"$55.00",children:[]}],I=(a,n)=>{const r=n.trim().toLowerCase();return r?[a.reference,a.description,...a.children.flatMap(t=>[t.supplier,t.location])].some(t=>t.toLowerCase().includes(r)):!0},k=({initiallyOpen:a=[],withSearch:n=!1})=>{const[r,t]=S.useState(()=>Object.fromEntries(a.map(l=>[l,!0]))),[i,m]=S.useState(""),B=h.filter(l=>I(l,i));return e.createElement(R,{gap:"4"},n?e.createElement(F,{placeholder:"Search payments and suppliers",onChange:m}):null,e.createElement(U,{columnTemplate:"auto 1fr 2fr auto auto"},e.createElement(A,null,e.createElement(g,null,e.createElement(c,null,e.createElement(L,null,"Expand")),e.createElement(c,null,"Reference"),e.createElement(c,null,"Description"),e.createElement(c,{align:"right"},"Amount"),e.createElement(c,null,"Actions"))),e.createElement(A,null,B.map(l=>e.createElement(g,{key:l.id,expandable:l.children.length>0,expanded:r[l.id],onExpandedChange:u=>t(D=>({...D,[l.id]:u})),expandLabel:`Bookings in ${l.reference}`,childRows:l.children.map(u=>e.createElement(g,{key:u.id},e.createElement(s,null),e.createElement(s,null,e.createElement(R,{gap:"1"},e.createElement(p,{size:"3",strong:!0},u.supplier),e.createElement(p,{size:"2",color:"secondary"},u.location))),e.createElement(s,{align:"right"},u.amount),e.createElement(s,null)))},e.createElement(s,null,e.createElement(p,{size:"3",strong:!0},l.reference)),e.createElement(s,null,l.description),e.createElement(s,{align:"right"},l.amount),e.createElement(s,null,e.createElement($,{size:"small",variant:"secondary",minimal:!0,"aria-label":`Download ${l.reference}`},"Download")))))))},w={a11y:{test:"error"}},b={parameters:w,render:()=>e.createElement(k,null)},y={parameters:w,render:()=>e.createElement(k,{initiallyOpen:["p1"]})},E={parameters:w,render:()=>e.createElement(k,{initiallyOpen:["p1","p2"]})},x={parameters:w,render:()=>e.createElement(k,{withSearch:!0})},f={tags:["test","!autodocs","skip-themes"],parameters:{...w,chromatic:{disable:!0}},render:()=>e.createElement(k,null),play:async({canvasElement:a,step:n})=>{const r=H(a),t=()=>r.getAllByRole("button",{name:`Bookings in ${h[0].reference}`})[0],i=h[0].children[0].supplier;await n("Tab reaches the toggle, collapsed",async()=>{await d.tab(),await o(t()).toHaveFocus(),await o(t()).toHaveAttribute("aria-expanded","false"),await o(r.queryByText(i)).toBeNull()}),await n("Enter expands and adds the children",async()=>{await d.keyboard("{Enter}"),await o(t()).toHaveAttribute("aria-expanded","true"),await o(r.getByText(i)).toBeVisible()}),await n("Space collapses and removes the children",async()=>{await d.keyboard(" "),await o(t()).toHaveAttribute("aria-expanded","false"),await o(r.queryByText(i)).toBeNull()}),await n("A row click expands it",async()=>{await d.click(r.getByText(h[0].description)),await o(t()).toHaveAttribute("aria-expanded","true")}),await n("Download does not toggle the row",async()=>{await d.click(r.getAllByRole("button",{name:`Download ${h[0].reference}`})[0]),await o(t()).toHaveAttribute("aria-expanded","true")})}},C=({label:a,value:n})=>e.createElement(P,{gap:"2"},e.createElement(p,{size:"3",color:"secondary"},a),e.createElement(p,{size:"3",strong:!0},n)),M=a=>{switch(a.id){case"p1":return e.createElement(R,{gap:"3"},e.createElement(p,{size:"3",color:"secondary"},"Add a note for the fleet manager about this payment."),e.createElement(z,{name:`note-${a.id}`,placeholder:`Note for ${a.reference}`}),e.createElement(O,null,e.createElement($,{size:"small",variant:"secondary"},"Save note")));case"p2":return e.createElement(O,{backgroundColor:"default",borderColor:"default",borderRadius:"md",borderWidth:"1",padding:"4"},e.createElement(R,{gap:"2"},e.createElement(P,{gap:"2",align:"center"},e.createElement(p,{size:"3",strong:!0},"Payment summary"),e.createElement(_,{label:"Settled",colour:"green"})),e.createElement(C,{label:"Paid by",value:"Northline Freight"}),e.createElement(C,{label:"Method",value:"Credit card ending 4920"}),e.createElement(C,{label:"Settled on",value:"Mon 9 Nov, 4:32 pm"})));default:return e.createElement(p,{size:"3",color:"secondary"},`${a.description} at one supplier, so there is nothing to roll up. The full invoice is in the Download menu.`)}},N=({allOpen:a=!1})=>{const[n,r]=S.useState(()=>a?Object.fromEntries(h.map(t=>[t.id,!0])):{});return e.createElement(U,{columnTemplate:"auto 1fr 2fr auto"},e.createElement(A,null,e.createElement(g,null,e.createElement(c,null,e.createElement(L,null,"Expand")),e.createElement(c,null,"Reference"),e.createElement(c,null,"Description"),e.createElement(c,{align:"right"},"Amount"))),e.createElement(A,null,h.map(t=>e.createElement(g,{key:t.id,expandable:!0,expanded:n[t.id],onExpandedChange:i=>r(m=>({...m,[t.id]:i})),expandLabel:`Details of ${t.reference}`,expandedContent:M(t)},e.createElement(s,null,e.createElement(p,{size:"3",strong:!0},t.reference)),e.createElement(s,null,t.description),e.createElement(s,{align:"right"},t.amount)))))},v={parameters:{a11y:{test:"error",config:{rules:[{id:"color-contrast",enabled:!1}]}}},render:()=>e.createElement(N,{allOpen:!0})},T={tags:["test","!autodocs","skip-themes"],parameters:{...w,chromatic:{disable:!0}},render:()=>e.createElement(N,null),play:async({canvasElement:a,step:n})=>{const r=H(a),t=h[0],i=()=>r.getAllByRole("button",{name:`Details of ${t.reference}`})[0],m=()=>r.queryAllByRole("textbox",{name:`Note for ${t.reference}`})[0]??null;await n("Collapsed, the content is not rendered",async()=>{await o(i()).toHaveAttribute("aria-expanded","false"),await o(m()).toBeNull()}),await n("Expanding shows the content in a full-width row",async()=>{await d.click(i()),await o(i()).toHaveAttribute("aria-expanded","true");const B=a.querySelector(`[id="${i().getAttribute("aria-controls")}"]`);await o(B).toHaveAttribute("role","row");const l=H(B).getAllByRole("gridcell")[0],u=r.getAllByRole("grid")[0];await o(l.getBoundingClientRect().width).toBeCloseTo(u.getBoundingClientRect().width,0)}),await n("Typing and clicking inside keep the row open",async()=>{await d.type(m(),"Checked with supplier"),await o(m()).toHaveValue("Checked with supplier"),await d.click(r.getAllByRole("button",{name:"Save note"})[0]),await o(i()).toHaveAttribute("aria-expanded","true")}),await n("Collapsing removes the content",async()=>{await d.click(i()),await o(m()).toBeNull()})}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  parameters: rollUpParameters,
  render: () => <RollUpTable />
}`,...b.parameters?.docs?.source},description:{story:"Roll-up rows, collapsed. `expandable` adds a leading cell with a disclosure\nbutton; the row itself toggles too. The leading cell is an extra column, so\nthe table gives it a track in `columnTemplate` and the header row a\n`TableHeadCell` holding a visually hidden label. A payment with no children\npasses `expandable={false}`, which keeps the leading cell empty so its\ncolumns still line up.\n\nA click on a button or link inside the row, such as Download here, does\nnot toggle the row.",...b.parameters?.docs?.description}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  parameters: rollUpParameters,
  render: () => <RollUpTable initiallyOpen={['p1']} />
}`,...y.parameters?.docs?.source},description:{story:"One parent expanded. Its child rows follow it, rest on\n`background.emphasisLight` and take their own hover. The parent takes\n`background.emphasisInactive`. Child rows get an empty leading cell, so\ntheir columns line up with the parent's.",...y.parameters?.docs?.description}}};E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  parameters: rollUpParameters,
  render: () => <RollUpTable initiallyOpen={['p1', 'p2']} />
}`,...E.parameters?.docs?.source},description:{story:`Several parents stay open at once: the open state is a map keyed by row
id, not a single value, so opening one never closes another.`,...E.parameters?.docs?.description}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  parameters: rollUpParameters,
  render: () => <RollUpTable withSearch />
}`,...x.parameters?.docs?.source},description:{story:`Search matches child fields but returns the parent. Filter the parents
with a predicate that also reads their children, and render the children
through \`childRows\` unchanged. Because the open state is keyed by row id,
an open parent stays open while the search narrows and widens.

Try "Midas": the second payment stays, and opening it shows the match.`,...x.parameters?.docs?.description}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  tags: ['test', '!autodocs', 'skip-themes'],
  parameters: {
    ...rollUpParameters,
    chromatic: {
      disable: true
    }
  },
  render: () => <RollUpTable />,
  play: async ({
    canvasElement,
    step
  }) => {
    const canvas = within(canvasElement);
    const toggle = () => canvas.getAllByRole('button', {
      name: \`Bookings in \${ROLL_UP[0].reference}\`
    })[0];
    const childText = ROLL_UP[0].children[0].supplier;
    await step('Tab reaches the toggle, collapsed', async () => {
      await userEvent.tab();
      await expect(toggle()).toHaveFocus();
      await expect(toggle()).toHaveAttribute('aria-expanded', 'false');
      await expect(canvas.queryByText(childText)).toBeNull();
    });
    await step('Enter expands and adds the children', async () => {
      await userEvent.keyboard('{Enter}');
      await expect(toggle()).toHaveAttribute('aria-expanded', 'true');
      await expect(canvas.getByText(childText)).toBeVisible();
    });
    await step('Space collapses and removes the children', async () => {
      await userEvent.keyboard(' ');
      await expect(toggle()).toHaveAttribute('aria-expanded', 'false');
      await expect(canvas.queryByText(childText)).toBeNull();
    });
    await step('A row click expands it', async () => {
      await userEvent.click(canvas.getByText(ROLL_UP[0].description));
      await expect(toggle()).toHaveAttribute('aria-expanded', 'true');
    });
    await step('Download does not toggle the row', async () => {
      await userEvent.click(canvas.getAllByRole('button', {
        name: \`Download \${ROLL_UP[0].reference}\`
      })[0]);
      await expect(toggle()).toHaveAttribute('aria-expanded', 'true');
    });
  }
}`,...f.parameters?.docs?.source},description:{story:"Interaction test: the disclosure button is reachable by Tab, flips\n`aria-expanded` on Enter, Space and a row click, and adds and removes the\nchild rows from the accessibility tree.",...f.parameters?.docs?.description}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  parameters: {
    a11y: {
      test: 'error',
      config: {
        rules: [{
          id: 'color-contrast',
          enabled: false
        }]
      }
    }
  },
  render: () => <PaymentNoteTable allOpen />
}`,...v.parameters?.docs?.source},description:{story:`Free content instead of child rows. \`expandedContent\` takes any node and
shows it in one full-width row under the parent while it is expanded. Each
row here passes something different: a form, a summary card and a plain
description. Its single cell spans every column
and gets the table's cell padding. A click or typing inside it never
toggles the row.`,...v.parameters?.docs?.description}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  tags: ['test', '!autodocs', 'skip-themes'],
  parameters: {
    ...rollUpParameters,
    chromatic: {
      disable: true
    }
  },
  render: () => <PaymentNoteTable />,
  play: async ({
    canvasElement,
    step
  }) => {
    const canvas = within(canvasElement);
    const payment = ROLL_UP[0];
    const toggle = () => canvas.getAllByRole('button', {
      name: \`Details of \${payment.reference}\`
    })[0];
    const note = () => canvas.queryAllByRole('textbox', {
      name: \`Note for \${payment.reference}\`
    })[0] ?? null;
    await step('Collapsed, the content is not rendered', async () => {
      await expect(toggle()).toHaveAttribute('aria-expanded', 'false');
      await expect(note()).toBeNull();
    });
    await step('Expanding shows the content in a full-width row', async () => {
      await userEvent.click(toggle());
      await expect(toggle()).toHaveAttribute('aria-expanded', 'true');
      const row = canvasElement.querySelector<HTMLElement>(\`[id="\${toggle().getAttribute('aria-controls')}"]\`)!;
      await expect(row).toHaveAttribute('role', 'row');
      const cell = within(row).getAllByRole('gridcell')[0];
      const grid = canvas.getAllByRole('grid')[0];
      await expect(cell.getBoundingClientRect().width).toBeCloseTo(grid.getBoundingClientRect().width, 0);
    });
    await step('Typing and clicking inside keep the row open', async () => {
      await userEvent.type(note()!, 'Checked with supplier');
      await expect(note()).toHaveValue('Checked with supplier');
      await userEvent.click(canvas.getAllByRole('button', {
        name: 'Save note'
      })[0]);
      await expect(toggle()).toHaveAttribute('aria-expanded', 'true');
    });
    await step('Collapsing removes the content', async () => {
      await userEvent.click(toggle());
      await expect(note()).toBeNull();
    });
  }
}`,...T.parameters?.docs?.source},description:{story:"Interaction test: `expandedContent` mounts only while expanded, sits in a\nfull-width row the toggle's `aria-controls` points at, and a click or\ntyping inside it leaves the row open.",...T.parameters?.docs?.description}}};const ze=["Collapsed","Expanded","TwoOpen","SearchReturnsParent","InteractionTest","WithContent","WithContentInteractionTest"];export{b as Collapsed,y as Expanded,f as InteractionTest,x as SearchReturnsParent,E as TwoOpen,v as WithContent,T as WithContentInteractionTest,ze as __namedExportsOrder,Fe as default};
