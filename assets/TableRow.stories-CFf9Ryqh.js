import{e,B as H,H as K,r as V}from"./iframe-BSHJ0V8d.js";import{B as Z}from"./Button-MYhRsuBU.js";import{D as z}from"./DataTable-2lXWjtyw.js";import{F as O}from"./FlexStack-Di_KybYX.js";import{T as I}from"./Text-BZ9Z7TR4.js";import{a as u,T as m,b as i,c as r,r as U,d as S,e as J}from"./TableRowGroup-BquGcAdP.js";import"./preload-helper-PPVm8Dsz.js";import"./Icon-Cre7N5O2.js";import"./resolveResponsiveProps-Dm4nKuEK.js";/* empty css                            */import"./ProgressSpinner-DWna5g_e.js";import"./ProgressSpinner.css-Fybo4h7V.js";import"./Button.css-DWKVdRzW.js";/* empty css                              */import"./ScrollPane-Dk89vyok.js";/* empty css                                  *//* empty css                                 */import"./flex-CnlX6Y8a.js";/* empty css                                     */import"./ArrowsDownUpIcon-q6OT40Ij.js";import"./IntentStripe-_VwY7tRa.js";/* empty css                                    */import"./CaretDownIcon-DMFeBXLB.js";const{expect:c,userEvent:X,within:g}=__STORYBOOK_MODULE_TEST__,He={title:"Components/Table/TableRow",component:u,parameters:{docs:{description:{component:["`TableRow` is the row primitive used inside `Table` and `DataTable`.","","It renders as a native `<tr>` with `display: contents`, so the row participates in the parent grid layout without adding a layout box of its own. The row also opts into a staggered entrance animation via the `staggerIndex` prop."].join(`
`)}}},argTypes:{staggerIndex:{control:{type:"number",min:0,max:20,step:1},description:"Opt-in entrance animation. Pass the row index to cascade a slide-up-and-fade across rows (delay = `staggerIndex * 50ms`). Omit to disable.",table:{type:{summary:"number"},defaultValue:{summary:"undefined (no animation)"}}},intent:{control:"select",options:[void 0,"danger","information","success","warning"],description:"Opt-in intent accent. Paints an `IntentStripe` along the left edge of the row's first cell and sets `data-intent` on the row. Decorative: put the status it stands for in a cell as text too.",table:{type:{summary:"'danger' | 'information' | 'success' | 'warning'"},defaultValue:{summary:"undefined (no accent)"}}},hover:{control:"boolean",description:"Controls whether hovering a cell in this row paints the hover background across the whole row. Defaults to `true`. Cells can override it with their own `hover` prop.",table:{type:{summary:"boolean"},defaultValue:{summary:"true"}}},onClick:{action:"click",description:"Click handler fired when the row is clicked.",table:{type:{summary:"MouseEventHandler<HTMLTableRowElement>"}}},className:{control:"text",description:"Custom className applied to the underlying `<tr>`."},style:{control:"object",description:"Inline style applied to the underlying `<tr>`."},children:{control:!1}}},w={args:{},render:t=>e.createElement(S,{columnTemplate:"auto 1fr auto"},e.createElement(m,null,e.createElement(u,null,e.createElement(i,null,"ID"),e.createElement(i,null,"Name"),e.createElement(i,{align:"right"},"Price"))),e.createElement(m,null,e.createElement(u,{...t},e.createElement(r,null,"100001"),e.createElement(r,null,"My Auto Service"),e.createElement(r,{align:"right"},"$99.00"))))},b={args:{hover:!1},render:t=>e.createElement(S,{columnTemplate:"auto 1fr auto"},e.createElement(m,null,e.createElement(u,null,e.createElement(i,null,"ID"),e.createElement(i,null,"Name"),e.createElement(i,{align:"right"},"Price"))),e.createElement(m,null,e.createElement(u,{...t},e.createElement(r,null,"100001 (Row hover=false)"),e.createElement(r,null,"Disabled row hover"),e.createElement(r,{align:"right"},"$99.00")),e.createElement(u,null,e.createElement(r,{hover:!1},"100002 (Cell hover=false)"),e.createElement(r,null,"Cell with hover=true"),e.createElement(r,{align:"right"},"$120.00")),e.createElement(u,{hover:!1},e.createElement(r,null,"100003 (Row hover=false)"),e.createElement(r,{hover:!0},"Cell hover=true (cell-only wash)"),e.createElement(r,{align:"right"},"$150.00"))))},Q=[100001,100002,100003,100004,100005].map(t=>({id:t})),D={args:{staggerIndex:0},render:t=>e.createElement(z,{columnTemplate:"auto 1fr auto",minWidth:"500px"},e.createElement(m,null,e.createElement(u,null,e.createElement(i,null,"ID"),e.createElement(i,null,"Name"),e.createElement(i,{align:"right"},"Price"))),e.createElement(m,null,Q.map(({id:n},s)=>e.createElement(u,{key:n,staggerIndex:typeof t.staggerIndex=="number"?t.staggerIndex+s:void 0},e.createElement(r,null,n),e.createElement(r,null,"Row ",s+1),e.createElement(r,{align:"right"},"$",(99+s*10).toFixed(2))))))},N=[{asset:"Mitsubishi Triton",rego:"DB40ZI",year:2021,id:1523036,supplier:"Ultra Tune Beenleigh",price:"1,284.00"},{asset:"Mitsubishi Outlander",rego:"CX72RM",year:2019,id:1522939,supplier:"Kmart Tyre & Auto Slacks Creek",price:"642.50"},{asset:"Toyota HiLux",rego:"FA18PQ",year:2022,id:1522871,supplier:"Midas Underwood",price:"918.25"}],P=t=>Array.from(t.querySelectorAll('[role="gridcell"]')),F=t=>{const{left:n,top:s,width:d,height:o}=t.getBoundingClientRect();return document.elementFromPoint(n+d/2,s+o/2)?.closest('[role="gridcell"]')},T={tags:["test","!autodocs","skip-themes"],parameters:{chromatic:{disable:!0}},render:()=>e.createElement(S,{columnTemplate:"1.4fr auto auto auto 1.4fr auto"},e.createElement(m,null,e.createElement(u,null,e.createElement(i,null,"Asset"),e.createElement(i,null,"Rego"),e.createElement(i,null,"Year"),e.createElement(i,null,"Booking ID"),e.createElement(i,null,"Supplier"),e.createElement(i,{align:"right"},"Price"))),e.createElement(m,null,N.map((t,n)=>e.createElement(u,{key:t.id,staggerIndex:n},e.createElement(r,null,t.asset),e.createElement(r,null,t.rego),e.createElement(r,null,t.year),e.createElement(r,null,"#",t.id),e.createElement(r,null,t.supplier),e.createElement(r,{align:"right"},"$",t.price))))),play:async({canvasElement:t,step:n})=>{const s=Array.from(t.querySelectorAll(`.${J}`)),d=P(s[0]),o=d.at(-1);await n("the entrance animation settles",async()=>{await c(s.length).toBe(N.length),await Promise.all(s.flatMap(a=>P(a)).flatMap(a=>a.getAnimations()).map(({finished:a})=>a))}),await n("every cell owns its own area",async()=>{for(const a of d)await c(F(a)).toBe(a)}),await n("a sticky cell does not cover its row",async()=>{o.style.position="sticky",o.style.right="0",o.style.zIndex="1";for(const a of d)await c(F(a)).toBe(a);o.removeAttribute("style")})}},y={tags:["test","!autodocs","skip-themes"],parameters:{chromatic:{disable:!0}},render:()=>e.createElement(z,{columnTemplate:"1fr auto auto","aria-label":"Containment"},e.createElement(m,null,e.createElement(u,null,e.createElement(i,null,"Supplier"),e.createElement(i,null,"Rego"),e.createElement(i,{align:"right"},"Price"))),e.createElement(m,null,N.map(t=>e.createElement(u,{key:t.id},e.createElement(r,null,t.supplier),e.createElement(r,null,t.rego),e.createElement(r,{align:"right"},"$",t.price))))),play:async({canvasElement:t,step:n})=>{const s=t.querySelector('[data-od-component="data-table"]');await n("the wash adds no scrollable overflow",async()=>{await c(s.scrollWidth).toBe(s.clientWidth)})}},_="rgb(255, 235, 200)",j=`
    .selected > td {
        background-color: ${_};
    }
`,f={tags:["test","!autodocs","skip-themes"],parameters:{chromatic:{disable:!0}},render:()=>e.createElement(e.Fragment,null,e.createElement("style",null,j),e.createElement(S,{columnTemplate:"1fr auto auto"},e.createElement(m,null,e.createElement(u,null,e.createElement(i,null,"Supplier"),e.createElement(i,null,"Rego"),e.createElement(i,{align:"right"},"Price"))),e.createElement(m,null,N.map((t,n)=>e.createElement(u,{key:t.id,className:n===1?"selected":void 0},e.createElement(r,null,t.supplier),e.createElement(r,null,t.rego),e.createElement(r,{align:"right"},"$",t.price)))))),play:async({canvasElement:t,step:n})=>{const s=P(t.querySelector("tr.selected"));await n("the consumer background applies",async()=>{for(const d of s)await c(getComputedStyle(d).backgroundColor).toBe(_)}),await n("the wash is confined to the component layer",async()=>{const d=Array.from(document.styleSheets).flatMap(o=>Array.from(o.cssRules)).filter(o=>o instanceof CSSLayerBlockRule).filter(o=>Array.from(o.cssRules).some(a=>a instanceof CSSStyleRule&&a.selectorText.includes(U)&&a.selectorText.includes(":hover"))).map(o=>o.name);await c(d.length).toBeGreaterThan(0),await c(Array.from(new Set(d))).toEqual(["component"])})}},Y="auto minmax(0, 1fr) auto",ee="minmax(0, 1fr) auto auto",A=({assetHeading:t,statusHeading:n,amountHeading:s,rows:d,columnTemplate:o=Y,strongStatus:a=!1})=>e.createElement(S,{columnTemplate:o},e.createElement(m,null,e.createElement(u,null,e.createElement(i,null,t),e.createElement(i,null,n),e.createElement(i,{align:"right"},s))),e.createElement(m,null,d.map(l=>e.createElement(u,{key:l.id,intent:l.intent},e.createElement(r,null,e.createElement(O,null,e.createElement(I,{as:"span",breakWord:!0,color:"primary",display:"block",size:"3"},l.asset),l.detail?e.createElement(I,{as:"span",color:"secondary",display:"block",size:"2"},l.detail):null)),e.createElement(r,null,e.createElement(I,{as:"span",color:"primary",display:"block",size:"3",strong:a&&!!l.intent},l.status)),e.createElement(r,{align:"right"},l.amount))))),G={assetHeading:"Intent",statusHeading:"Status",amountHeading:"Jobs",rows:[{id:"danger",intent:"danger",asset:"danger",status:"Overdue",amount:"3"},{id:"warning",intent:"warning",asset:"warning",status:"Due soon",amount:"12"},{id:"information",intent:"information",asset:"information",status:"Quoted",amount:"5"},{id:"success",intent:"success",asset:"success",status:"Serviced",amount:"41"},{id:"none",asset:"none",status:"On track",amount:"127"}]},B={controls:{include:["assetHeading","statusHeading","amountHeading","rows"]}},$='[data-od-component="intent-stripe"]',M="data-intent",W=t=>Array.from(t.querySelectorAll($)).filter(n=>getComputedStyle(n).display!=="none"),C={parameters:B,args:G,render:t=>e.createElement(H,{width:"full",maxWidth:"small"},e.createElement(A,{...t}))},E={parameters:B,args:{assetHeading:"Vehicle",statusHeading:"Status",amountHeading:"Due",rows:[{id:"DB40ZI",intent:"danger",asset:"Triton",detail:"DB40ZI",status:"Overdue",amount:"19 Nov"},{id:"FA18PQ",intent:"warning",asset:"HiLux",detail:"FA18PQ",status:"Due soon",amount:"4 Dec"},{id:"CX72RM",intent:"warning",asset:"Outlander",detail:"CX72RM",status:"Due soon",amount:"10 Dec"},{id:"EK55TW",asset:"D-Max",detail:"EK55TW",status:"On track",amount:"14 Jan"},{id:"BN31LC",asset:"Ranger",detail:"BN31LC",status:"On track",amount:"2 Feb"},{id:"GH07KD",asset:"HiAce",detail:"GH07KD",status:"On track",amount:"23 Feb"},{id:"JT64NV",asset:"Transit",detail:"JT64NV",status:"On track",amount:"9 Mar"}]},render:t=>e.createElement(H,{width:"full",maxWidth:"small"},e.createElement(O,{gap:"4"},e.createElement(O,{gap:"1"},e.createElement(K,{as:"h3",size:"5"},"Service schedule"),e.createElement(I,{size:"3",color:"secondary"},"3 of 7 vehicles need attention")),e.createElement(A,{...t,strongStatus:!0})))},v={parameters:B,args:{assetHeading:"Fahrzeug",statusHeading:"Status",amountHeading:"金額",rows:[{id:"de-danger",intent:"danger",asset:"Nutz­fahr­zeug­flot­ten­war­tungs­ver­ein­ba­rung DB40ZI",status:"Überfällig",amount:"1.284 €"},{id:"ja-warning",intent:"warning",asset:"三菱トライトン 業務用車両 定期点検の期限間近 DB40ZI",status:"期限間近",amount:"¥128,400"},{id:"de-success",intent:"success",asset:"Kraft­fahr­zeug­haft­pflicht­ver­si­che­rung CX72RM",status:"Erledigt",amount:"642 €"}]},render:t=>e.createElement(H,{width:"full",maxWidth:"small"},e.createElement(A,{...t,columnTemplate:ee}))},R={tags:["test","!autodocs","skip-themes"],parameters:{...B,chromatic:{disable:!0}},args:G,render:t=>e.createElement(A,{...t}),play:async({args:t,canvasElement:n,step:s})=>{const o=g(n).getAllByRole("row").slice(1);await s("each row mirrors its intent to data-intent",async()=>{await c(o.length).toBe(t.rows.length);for(const[a,l]of o.entries()){const{intent:p}=t.rows[a];await(p?c(l).toHaveAttribute(M,p):c(l).not.toHaveAttribute(M))}}),await s("only the first cell shows the stripe",async()=>{for(const[a,l]of o.entries()){const p=W(l);if(!t.rows[a].intent){await c(l.querySelectorAll($)).toHaveLength(0);continue}await c(p).toHaveLength(1),await c(p[0].parentElement).toBe(g(l).getAllByRole("gridcell")[0])}}),await s("the stripe spans the left edge of the first cell",async()=>{const a=o[0],l=g(a).getAllByRole("gridcell")[0],[p]=W(a),h=l.getBoundingClientRect(),k=p.getBoundingClientRect(),q=h.height-Number.parseFloat(getComputedStyle(l).borderBottomWidth);await c(k.left).toBeCloseTo(h.left,1),await c(k.top).toBeCloseTo(h.top,1),await c(k.height).toBeCloseTo(q,1),await c(k.width).toBeGreaterThan(0)}),await s("each intent paints its own colour",async()=>{const a=o.filter((l,p)=>t.rows[p].intent).map(l=>getComputedStyle(W(l)[0]).backgroundColor);for(const l of a)await c(l).not.toBe("rgba(0, 0, 0, 0)");await c(new Set(a).size).toBe(a.length)})}},L=[void 0,"danger","information","success","warning"],te=({nextIntentLabel:t,...n})=>{const[s,d]=V.useState(0),o=L[s%L.length];return e.createElement(H,{display:"flex",flexDirection:"column",gap:"4"},e.createElement(H,null,e.createElement(Z,{size:"small",withDoubleClicks:!0,onClick:()=>d(a=>a+1)},t)),e.createElement(A,{...n,rows:n.rows.map(a=>({...a,intent:o}))}))},ae=t=>t.map(n=>{const{x:s,y:d,width:o,height:a}=n.getBoundingClientRect();return[s,d,o,a]}),x={tags:["test","!autodocs","skip-themes"],parameters:{controls:{include:[...B.controls.include,"nextIntentLabel"]},chromatic:{disable:!0}},args:{...G,rows:G.rows.slice(0,2),nextIntentLabel:"Next intent"},render:t=>e.createElement(te,{...t}),play:async({canvasElement:t,step:n})=>{const s=g(t),d=s.getAllByRole("grid")[0],o=()=>{const l=g(d).getAllByRole("gridcell"),p=l.flatMap(h=>Array.from(h.querySelectorAll("span")));return ae([d,...l,...p])},a=o();for(const l of[...L.slice(1),L[0]])await n(`${l??"no intent"} keeps every box`,async()=>{await X.click(s.getAllByRole("button")[0]);const p=g(d).getAllByRole("row").slice(1);for(const h of p)await(l?c(h).toHaveAttribute(M,l):c(h).not.toHaveAttribute(M));await c(o()).toEqual(a)})}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {},
  render: args => <Table columnTemplate="auto 1fr auto">
            <TableRowGroup>
                <TableRow>
                    <TableHeadCell>ID</TableHeadCell>
                    <TableHeadCell>Name</TableHeadCell>
                    <TableHeadCell align="right">Price</TableHeadCell>
                </TableRow>
            </TableRowGroup>
            <TableRowGroup>
                <TableRow {...args}>
                    <TableCell>100001</TableCell>
                    <TableCell>My Auto Service</TableCell>
                    <TableCell align="right">$99.00</TableCell>
                </TableRow>
            </TableRowGroup>
        </Table>
}`,...w.parameters?.docs?.source},description:{story:"Default, non-animated row. The row renders as a native `<tr>` with\n`display: contents`, so its cells become direct grid children of the\n`<table>`.",...w.parameters?.docs?.description}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    hover: false
  },
  render: args => <Table columnTemplate="auto 1fr auto">
            <TableRowGroup>
                <TableRow>
                    <TableHeadCell>ID</TableHeadCell>
                    <TableHeadCell>Name</TableHeadCell>
                    <TableHeadCell align="right">Price</TableHeadCell>
                </TableRow>
            </TableRowGroup>
            <TableRowGroup>
                <TableRow {...args}>
                    <TableCell>100001 (Row hover=false)</TableCell>
                    <TableCell>Disabled row hover</TableCell>
                    <TableCell align="right">$99.00</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell hover={false}>
                        100002 (Cell hover=false)
                    </TableCell>
                    <TableCell>Cell with hover=true</TableCell>
                    <TableCell align="right">$120.00</TableCell>
                </TableRow>
                <TableRow hover={false}>
                    <TableCell>100003 (Row hover=false)</TableCell>
                    <TableCell hover>
                        Cell hover=true (cell-only wash)
                    </TableCell>
                    <TableCell align="right">$150.00</TableCell>
                </TableRow>
            </TableRowGroup>
        </Table>
}`,...b.parameters?.docs?.source},description:{story:"Rows and cells have hover enabled by default (`hover={true}`).\nPass `hover={false}` to `TableRow` to switch the hover wash off for the\nwhole row, or to an individual `TableCell` to stop that cell from\ntriggering it. A cell always wins over its row: `hover` on a cell inside a\n`hover={false}` row paints the wash over just that cell.",...b.parameters?.docs?.description}}};D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    staggerIndex: 0
  },
  render: args => <DataTable columnTemplate="auto 1fr auto" minWidth="500px">
            <TableRowGroup>
                <TableRow>
                    <TableHeadCell>ID</TableHeadCell>
                    <TableHeadCell>Name</TableHeadCell>
                    <TableHeadCell align="right">Price</TableHeadCell>
                </TableRow>
            </TableRowGroup>
            <TableRowGroup>
                {animatedRows.map(({
        id
      }, i) => <TableRow key={id} staggerIndex={typeof args.staggerIndex === 'number' ? args.staggerIndex + i : undefined}>
                        <TableCell>{id}</TableCell>
                        <TableCell>Row {i + 1}</TableCell>
                        <TableCell align="right">
                            \${(99 + i * 10).toFixed(2)}
                        </TableCell>
                    </TableRow>)}
            </TableRowGroup>
        </DataTable>
}`,...D.parameters?.docs?.source}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  tags: ['test', '!autodocs', 'skip-themes'],
  parameters: {
    chromatic: {
      disable: true
    }
  },
  render: () => <Table columnTemplate="1.4fr auto auto auto 1.4fr auto">
            <TableRowGroup>
                <TableRow>
                    <TableHeadCell>Asset</TableHeadCell>
                    <TableHeadCell>Rego</TableHeadCell>
                    <TableHeadCell>Year</TableHeadCell>
                    <TableHeadCell>Booking ID</TableHeadCell>
                    <TableHeadCell>Supplier</TableHeadCell>
                    <TableHeadCell align="right">Price</TableHeadCell>
                </TableRow>
            </TableRowGroup>
            <TableRowGroup>
                {hoverRows.map((row, i) => <TableRow key={row.id} staggerIndex={i}>
                        <TableCell>{row.asset}</TableCell>
                        <TableCell>{row.rego}</TableCell>
                        <TableCell>{row.year}</TableCell>
                        <TableCell>#{row.id}</TableCell>
                        <TableCell>{row.supplier}</TableCell>
                        <TableCell align="right">\${row.price}</TableCell>
                    </TableRow>)}
            </TableRowGroup>
        </Table>,
  play: async ({
    canvasElement,
    step
  }) => {
    const rows = Array.from(canvasElement.querySelectorAll<HTMLElement>(\`.\${rowEntering}\`));
    const cells = gridcells(rows[0]);
    const lastCell = cells.at(-1)!;
    await step('the entrance animation settles', async () => {
      await expect(rows.length).toBe(hoverRows.length);
      await Promise.all(rows.flatMap(row => gridcells(row)).flatMap(cell => cell.getAnimations()).map(({
        finished
      }) => finished));
    });
    await step('every cell owns its own area', async () => {
      for (const cell of cells) {
        await expect(cellAtCentreOf(cell)).toBe(cell);
      }
    });
    await step('a sticky cell does not cover its row', async () => {
      lastCell.style.position = 'sticky';
      lastCell.style.right = '0';
      lastCell.style.zIndex = '1';
      for (const cell of cells) {
        await expect(cellAtCentreOf(cell)).toBe(cell);
      }
      lastCell.removeAttribute('style');
    });
  }
}`,...T.parameters?.docs?.source},description:{story:`Regression guard: no cell may cover its neighbours.

The wash used to be a \`z-index: -1\` pseudo-element stretched to
\`left/right: -1000%\`, painted unconditionally on every cell of a hover row.
A cell that formed a stacking context trapped it, and it then covered the
columns beside it — blanking their text and swallowing their pointer events.

Hit-testing is the assertion because it catches the bug without needing a
real pointer: the covering element was there whether or not anything was
hovered. Hover the right-hand cells by hand to check the wash itself.`,...T.parameters?.docs?.description}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  tags: ['test', '!autodocs', 'skip-themes'],
  parameters: {
    chromatic: {
      disable: true
    }
  },
  render: () => <DataTable columnTemplate="1fr auto auto" aria-label="Containment">
            <TableRowGroup>
                <TableRow>
                    <TableHeadCell>Supplier</TableHeadCell>
                    <TableHeadCell>Rego</TableHeadCell>
                    <TableHeadCell align="right">Price</TableHeadCell>
                </TableRow>
            </TableRowGroup>
            <TableRowGroup>
                {hoverRows.map(row => <TableRow key={row.id}>
                        <TableCell>{row.supplier}</TableCell>
                        <TableCell>{row.rego}</TableCell>
                        <TableCell align="right">\${row.price}</TableCell>
                    </TableRow>)}
            </TableRowGroup>
        </DataTable>,
  play: async ({
    canvasElement,
    step
  }) => {
    const pane = canvasElement.querySelector<HTMLElement>('[data-od-component="data-table"]')!;
    await step('the wash adds no scrollable overflow', async () => {
      await expect(pane.scrollWidth).toBe(pane.clientWidth);
    });
  }
}`,...y.parameters?.docs?.source},description:{story:"Regression guard: the wash must stay inside the table.\n\nIt used to be a pseudo-element stretched to `left/right: -1000%`, which\ninflated the scroll container's `scrollWidth` by thousands of pixels and\nproduced phantom horizontal scroll.",...y.parameters?.docs?.description}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  tags: ['test', '!autodocs', 'skip-themes'],
  parameters: {
    chromatic: {
      disable: true
    }
  },
  render: () => <>
            <style>{consumerStylesheet}</style>
            <Table columnTemplate="1fr auto auto">
                <TableRowGroup>
                    <TableRow>
                        <TableHeadCell>Supplier</TableHeadCell>
                        <TableHeadCell>Rego</TableHeadCell>
                        <TableHeadCell align="right">Price</TableHeadCell>
                    </TableRow>
                </TableRowGroup>
                <TableRowGroup>
                    {hoverRows.map((row, i) => <TableRow key={row.id} className={i === 1 ? 'selected' : undefined}>
                            <TableCell>{row.supplier}</TableCell>
                            <TableCell>{row.rego}</TableCell>
                            <TableCell align="right">\${row.price}</TableCell>
                        </TableRow>)}
                </TableRowGroup>
            </Table>
        </>,
  play: async ({
    canvasElement,
    step
  }) => {
    const selectedCells = gridcells(canvasElement.querySelector<HTMLElement>('tr.selected')!);
    await step('the consumer background applies', async () => {
      for (const cell of selectedCells) {
        await expect(getComputedStyle(cell).backgroundColor).toBe(SELECTED_BACKGROUND);
      }
    });
    await step('the wash is confined to the component layer', async () => {
      const layersHoldingTheWash = Array.from(document.styleSheets).flatMap(sheet => Array.from(sheet.cssRules)).filter((rule): rule is CSSLayerBlockRule => rule instanceof CSSLayerBlockRule).filter(layer => Array.from(layer.cssRules).some(rule => rule instanceof CSSStyleRule && rule.selectorText.includes(tableCellRoot) && rule.selectorText.includes(':hover'))).map(layer => layer.name);
      await expect(layersHoldingTheWash.length).toBeGreaterThan(0);
      await expect(Array.from(new Set(layersHoldingTheWash))).toEqual(['component']);
    });
  }
}`,...f.parameters?.docs?.source},description:{story:`Regression guard: a consumer's own cell background outranks the wash.

The wash sets \`background-color\` on the cell itself, replacing whatever the
cell already had — the old \`::before\` painted behind it and never did. A
selected or status row styled from an MFE stylesheet would therefore turn
gray on hover, because the row-wide selector is (0,6,1) and an ordinary
\`.selected > td\` is (0,1,1).

The fix is layer order, not specificity: the wash lives in \`component\`, and
unlayered consumer CSS beats every layer regardless of how specific either
side is.

The assertion checks the cascade rather than the painted hover state —
\`userEvent.hover\` dispatches pointer events but never triggers CSS \`:hover\`,
so hover paint cannot be read back in a play function. Hover the selected
row by hand to see it hold its colour.`,...f.parameters?.docs?.description}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  parameters: intentControls,
  args: intentTableArgs,
  render: args => <Box width="full" maxWidth="small">
            <IntentTable {...args} />
        </Box>
}`,...C.parameters?.docs?.source},description:{story:"`intent` paints an `IntentStripe` along the left edge of the row's\nfirst cell. Here is one row for each value, named in its first cell, and a\nplain row for comparison. The stripe is all the prop adds: it is decorative,\nso each row also states its status as text in a cell, and colour is never\nthe only signal.",...C.parameters?.docs?.description}}};E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  parameters: intentControls,
  args: {
    assetHeading: 'Vehicle',
    statusHeading: 'Status',
    amountHeading: 'Due',
    rows: [{
      id: 'DB40ZI',
      intent: 'danger',
      asset: 'Triton',
      detail: 'DB40ZI',
      status: 'Overdue',
      amount: '19 Nov'
    }, {
      id: 'FA18PQ',
      intent: 'warning',
      asset: 'HiLux',
      detail: 'FA18PQ',
      status: 'Due soon',
      amount: '4 Dec'
    }, {
      id: 'CX72RM',
      intent: 'warning',
      asset: 'Outlander',
      detail: 'CX72RM',
      status: 'Due soon',
      amount: '10 Dec'
    }, {
      id: 'EK55TW',
      asset: 'D-Max',
      detail: 'EK55TW',
      status: 'On track',
      amount: '14 Jan'
    }, {
      id: 'BN31LC',
      asset: 'Ranger',
      detail: 'BN31LC',
      status: 'On track',
      amount: '2 Feb'
    }, {
      id: 'GH07KD',
      asset: 'HiAce',
      detail: 'GH07KD',
      status: 'On track',
      amount: '23 Feb'
    }, {
      id: 'JT64NV',
      asset: 'Transit',
      detail: 'JT64NV',
      status: 'On track',
      amount: '9 Mar'
    }]
  },
  render: args => <Box width="full" maxWidth="small">
            <FlexStack gap="4">
                <FlexStack gap="1">
                    <Heading as="h3" size="5">
                        Service schedule
                    </Heading>
                    <Text size="3" color="secondary">
                        3 of 7 vehicles need attention
                    </Text>
                </FlexStack>
                <IntentTable {...args} strongStatus />
            </FlexStack>
        </Box>
}`,...E.parameters?.docs?.source},description:{story:`How the accent reads in a real table: most rows are plain, and only the
ones that need attention carry an intent. Sorted with the most urgent
first, the accents gather at the top and the eye lands there before
reading a word. The status sits in the next column, one glance away from
the accent. This table also sets it in strong text for the rows that need
attention: that is the table's own choice, not part of \`intent\`.`,...E.parameters?.docs?.description}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  parameters: intentControls,
  args: {
    assetHeading: 'Fahrzeug',
    statusHeading: 'Status',
    amountHeading: '金額',
    rows: [{
      id: 'de-danger',
      intent: 'danger',
      asset: 'Nutz\\u00ADfahr\\u00ADzeug\\u00ADflot\\u00ADten\\u00ADwar\\u00ADtungs\\u00ADver\\u00ADein\\u00ADba\\u00ADrung DB40ZI',
      status: 'Überfällig',
      amount: '1.284 €'
    }, {
      id: 'ja-warning',
      intent: 'warning',
      asset: '三菱トライトン 業務用車両 定期点検の期限間近 DB40ZI',
      status: '期限間近',
      amount: '¥128,400'
    }, {
      id: 'de-success',
      intent: 'success',
      asset: 'Kraft\\u00ADfahr\\u00ADzeug\\u00ADhaft\\u00ADpflicht\\u00ADver\\u00ADsi\\u00ADche\\u00ADrung CX72RM',
      status: 'Erledigt',
      amount: '642 €'
    }]
  },
  render: args => <Box width="full" maxWidth="small">
            <IntentTable {...args} columnTemplate={WRAP_COLUMNS} />
        </Box>
}`,...v.parameters?.docs?.source},description:{story:`Long German and Japanese copy, passed as args. The first column takes the
width that is left, so its copy wraps inside the cell and a word longer than
the cell breaks. The stripe stretches with the row and still takes no space
of its own. Soft hyphens in the long German words say where they may break.`,...v.parameters?.docs?.description}}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  tags: ['test', '!autodocs', 'skip-themes'],
  parameters: {
    ...intentControls,
    chromatic: {
      disable: true
    }
  },
  args: intentTableArgs,
  render: args => <IntentTable {...args} />,
  play: async ({
    args,
    canvasElement,
    step
  }) => {
    const canvas = within(canvasElement);
    const bodyRows = canvas.getAllByRole('row').slice(1);
    await step('each row mirrors its intent to data-intent', async () => {
      await expect(bodyRows.length).toBe(args.rows.length);
      for (const [index, row] of bodyRows.entries()) {
        const {
          intent
        } = args.rows[index];
        await (intent ? expect(row).toHaveAttribute(DATA_INTENT, intent) : expect(row).not.toHaveAttribute(DATA_INTENT));
      }
    });
    await step('only the first cell shows the stripe', async () => {
      for (const [index, row] of bodyRows.entries()) {
        const stripes = firstVisibleStripes(row);
        if (!args.rows[index].intent) {
          await expect(row.querySelectorAll(INTENT_STRIPE)).toHaveLength(0);
          continue;
        }
        await expect(stripes).toHaveLength(1);
        await expect(stripes[0].parentElement).toBe(within(row).getAllByRole('gridcell')[0]);
      }
    });
    await step('the stripe spans the left edge of the first cell', async () => {
      const row = bodyRows[0];
      const cell = within(row).getAllByRole('gridcell')[0];
      const [stripe] = firstVisibleStripes(row);
      const cellBox = cell.getBoundingClientRect();
      const stripeBox = stripe.getBoundingClientRect();

      // An absolute 100% height fills the padding box, which stops
      // above the cell's bottom border.
      const paddingBoxHeight = cellBox.height - Number.parseFloat(getComputedStyle(cell).borderBottomWidth);
      await expect(stripeBox.left).toBeCloseTo(cellBox.left, 1);
      await expect(stripeBox.top).toBeCloseTo(cellBox.top, 1);
      await expect(stripeBox.height).toBeCloseTo(paddingBoxHeight, 1);
      await expect(stripeBox.width).toBeGreaterThan(0);
    });
    await step('each intent paints its own colour', async () => {
      const colours = bodyRows.filter((_, index) => args.rows[index].intent).map(row => getComputedStyle(firstVisibleStripes(row)[0]).backgroundColor);
      for (const colour of colours) {
        await expect(colour).not.toBe('rgba(0, 0, 0, 0)');
      }
      await expect(new Set(colours).size).toBe(colours.length);
    });
  }
}`,...R.parameters?.docs?.source},description:{story:"Interaction Test: the accent sits in the first cell only, at its\nleft edge and full height, paints a distinct colour per intent, is\nmirrored to `data-intent`, and leaves a plain row untouched.",...R.parameters?.docs?.description}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  tags: ['test', '!autodocs', 'skip-themes'],
  parameters: {
    controls: {
      include: [...intentControls.controls.include, 'nextIntentLabel']
    },
    chromatic: {
      disable: true
    }
  },
  args: {
    ...intentTableArgs,
    rows: intentTableArgs.rows.slice(0, 2),
    nextIntentLabel: 'Next intent'
  },
  render: args => <IntentCycler {...args} />,
  play: async ({
    canvasElement,
    step
  }) => {
    const canvas = within(canvasElement);
    const table = canvas.getAllByRole('grid')[0];
    const measured = () => {
      const cells = within(table).getAllByRole('gridcell');
      const texts = cells.flatMap(cell => Array.from(cell.querySelectorAll<HTMLElement>('span')));
      return boxesOf([table, ...cells, ...texts]);
    };
    const before = measured();

    // Each click moves to the next intent, wrapping back to none at the end.
    for (const intent of [...intentCycle.slice(1), intentCycle[0]]) {
      await step(\`\${intent ?? 'no intent'} keeps every box\`, async () => {
        await userEvent.click(canvas.getAllByRole('button')[0]);
        const rows = within(table).getAllByRole('row').slice(1);
        for (const row of rows) {
          await (intent ? expect(row).toHaveAttribute(DATA_INTENT, intent) : expect(row).not.toHaveAttribute(DATA_INTENT));
        }
        await expect(measured()).toEqual(before);
      });
    }
  }
}`,...x.parameters?.docs?.source},description:{story:`Zero layout shift: the table, every cell and the text inside it keep the
same box while the rows go from no intent through each of the four and back
to none.`,...x.parameters?.docs?.description}}};const Se=["Standard","WithoutHover","Animated","StaggeredWithHover","HoverStaysWithinTable","ConsumerBackgroundBeatsWash","Intents","IntentSchedule","IntentLongCopy","IntentInteractionTest","IntentNoLayoutShift"];export{D as Animated,f as ConsumerBackgroundBeatsWash,y as HoverStaysWithinTable,R as IntentInteractionTest,v as IntentLongCopy,x as IntentNoLayoutShift,E as IntentSchedule,C as Intents,T as StaggeredWithHover,w as Standard,b as WithoutHover,Se as __namedExportsOrder,He as default};
