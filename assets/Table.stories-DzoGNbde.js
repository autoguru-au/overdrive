import{e,r as x,a as B}from"./iframe-CsIbpVR9.js";import{A as s}from"./Actions-DuxzgtbZ.js";import{B as i}from"./Badge-D_no_iwv.js";import{B as r}from"./Button-CQzc1tnn.js";import{F as c}from"./FlexInline-CCmkKRLX.js";import{s as n}from"./flex-DsTdfUO9.js";import{T as a}from"./Text-BXY7t-Il.js";import{d,T,a as o,b as t,c as l}from"./TableRowGroup-CXwHHjHR.js";import"./preload-helper-PPVm8Dsz.js";import"./Column-DqX3uodG.js";import"./Column.css-Bblio60G.js";import"./resolveResponsiveProps-CP_q2s1w.js";/* empty css                                            */import"./Icon-BEhcLX5f.js";/* empty css                            */import"./Badge.css-CEyhFm8O.js";import"./ProgressSpinner-CXJIb-nJ.js";import"./ProgressSpinner.css-4v1G0w3L.js";import"./Button.css-DubgH8LO.js";/* empty css                              *//* empty css                            *//* empty css                                     */import"./IntentStripe-Cg-Kolo9.js";/* empty css                                    */import"./ArrowsDownUpIcon-CFPYWjld.js";const J={title:"Components/Table",component:d},h=["asc","desc","none"],w=B(h),m={args:{columnTemplate:"repeat(4, 1fr)"},render:b=>e.createElement(d,{...b},e.createElement(T,null,e.createElement(o,null,e.createElement(t,{sort:"asc"},"Status"),e.createElement(t,{sort:"none",align:"right"},"Cost (default)"),e.createElement(t,{sort:"none",align:"right",sortIconPosition:"end"},"Cost (end)"),e.createElement(t,{sort:"none",sortIconPosition:"start"},"Age (start)"))),e.createElement(T,null,e.createElement(o,null,e.createElement(l,null,"Paid"),e.createElement(l,{align:"right"},"$99.00"),e.createElement(l,{align:"right"},"$99.00"),e.createElement(l,null,"2min")),e.createElement(o,null,e.createElement(l,null,"Unpaid"),e.createElement(l,{align:"right"},"$11,158.46"),e.createElement(l,{align:"right"},"$11,158.46"),e.createElement(l,null,"15hr"))))},u={args:{columnTemplate:"repeat(7, auto)"},render:b=>{const[g,z]=x.useState({price:"asc",status:"desc"}),C=p=>()=>{z(E=>({...E,[p]:w(h.lastIndexOf(E[p])+1)}))};return e.createElement(d,{...b},e.createElement(T,null,e.createElement(o,null,e.createElement(t,null,"ID"),e.createElement(t,null,"Mechanic Name"),e.createElement(t,null,"Vehicle"),e.createElement(t,{sort:g.price,align:"right",onSort:C("price")},"Price"),e.createElement(t,{sort:g.status,align:"left",onSort:C("status")},"Status"),e.createElement(t,null,"Age"),e.createElement(t,{align:"right"}))),e.createElement(T,null,e.createElement(o,null,e.createElement(l,null,"522698"),e.createElement(l,null,e.createElement("div",{className:n({gap:"2"})},e.createElement(a,{size:"3",colour:"dark"},"My Auto Service & Repair"),e.createElement(a,{size:"2",colour:"muted"},"Gold Coast"))),e.createElement(l,null,e.createElement("div",{className:n({gap:"2"})},e.createElement(a,{size:"3",colour:"dark"},"ABC123"),e.createElement(a,{noWrap:!0,size:"2",colour:"muted"},"Audi A4"))),e.createElement(l,{align:"right"},"$99.00"),e.createElement(l,null,e.createElement(c,null,e.createElement(i,{label:"Paid",colour:"green"}))),e.createElement(l,null,"2min"),e.createElement(l,{align:"right"},e.createElement(s,{noWrap:!0},e.createElement(r,{size:"small",variant:"danger"},"Delete"),e.createElement(r,{size:"small"},"View")))),e.createElement(o,null,e.createElement(l,null,"597194"),e.createElement(l,null,e.createElement("div",{className:n({gap:"2"})},e.createElement(a,{size:"3",colour:"dark"},"Magic Spanners"),e.createElement(a,{size:"2",colour:"muted"},"Brisbane CBD"))),e.createElement(l,null,e.createElement("div",{className:n({gap:"2"})},e.createElement(a,{size:"3",colour:"dark"},"ABC123"),e.createElement(a,{noWrap:!0,size:"2",colour:"muted"},"Prosche Macan"))),e.createElement(l,{align:"right"},"$102.00"),e.createElement(l,null,e.createElement(c,null,e.createElement(i,{label:"Paid",colour:"green"}),e.createElement(i,{label:"Dispute",colour:"red"}))),e.createElement(l,null,"5min"),e.createElement(l,{align:"right"},e.createElement(s,{noWrap:!0},e.createElement(r,{size:"small",variant:"danger"},"Delete"),e.createElement(r,{size:"small"},"View")))),e.createElement(o,null,e.createElement(l,null,"789456"),e.createElement(l,null,e.createElement("div",{className:n({gap:"2"})},e.createElement(a,{size:"3",colour:"dark"},"Super Special Cars"),e.createElement(a,{size:"2",colour:"muted"},"Sydney CBD"))),e.createElement(l,null,e.createElement("div",{className:n({gap:"2"})},e.createElement(a,{size:"3",colour:"dark"},"ABC123"),e.createElement(a,{noWrap:!0,size:"2",colour:"muted"},"Maserati Levante"))),e.createElement(l,{align:"right"},"$2,495.45"),e.createElement(l,null,e.createElement(c,null,e.createElement(i,{label:"Paid",colour:"green"}),e.createElement(i,{label:"Complete",colour:"green"}))),e.createElement(l,null,"5hr"),e.createElement(l,{align:"right"},e.createElement(s,{noWrap:!0},e.createElement(r,{size:"small",variant:"danger"},"Delete"),e.createElement(r,{size:"small"},"View")))),e.createElement(o,null,e.createElement(l,null,"159753"),e.createElement(l,null,e.createElement("div",{className:n({gap:"2"})},e.createElement(a,{size:"3",colour:"dark"},"Humans 'n Cars"),e.createElement(a,{size:"2",colour:"muted"},"Brisbane CBD"))),e.createElement(l,null,e.createElement("div",{className:n({gap:"2"})},e.createElement(a,{size:"3",colour:"dark"},"ABC123"),e.createElement(a,{size:"2",colour:"muted"},"Koenigsegg Agera RS"))),e.createElement(l,{align:"right"},"$11,158.46"),e.createElement(l,null,e.createElement(c,null,e.createElement(i,{label:"Unpaid",colour:"yellow"}))),e.createElement(l,null,"15hr"),e.createElement(l,{align:"right"},e.createElement(s,{noWrap:!0},e.createElement(r,{size:"small",variant:"danger"},"Delete"),e.createElement(r,{size:"small"},"View"))))))}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    columnTemplate: 'repeat(4, 1fr)'
  },
  render: args => <Table {...args}>
            <TableRowGroup>
                <TableRow>
                    <TableHeadCell sort="asc">Status</TableHeadCell>
                    <TableHeadCell sort="none" align="right">
                        Cost (default)
                    </TableHeadCell>
                    <TableHeadCell sort="none" align="right" sortIconPosition="end">
                        Cost (end)
                    </TableHeadCell>
                    <TableHeadCell sort="none" sortIconPosition="start">
                        Age (start)
                    </TableHeadCell>
                </TableRow>
            </TableRowGroup>
            <TableRowGroup>
                <TableRow>
                    <TableCell>Paid</TableCell>
                    <TableCell align="right">$99.00</TableCell>
                    <TableCell align="right">$99.00</TableCell>
                    <TableCell>2min</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell>Unpaid</TableCell>
                    <TableCell align="right">$11,158.46</TableCell>
                    <TableCell align="right">$11,158.46</TableCell>
                    <TableCell>15hr</TableCell>
                </TableRow>
            </TableRowGroup>
        </Table>
}`,...m.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    columnTemplate: 'repeat(7, auto)'
  },
  render: args => {
    const [sort, setsort] = useState<Record<string, 'asc' | 'desc' | 'none'>>({
      price: 'asc',
      status: 'desc'
    });
    const sortSetter = which => () => {
      setsort(prev => {
        return {
          ...prev,
          [which]: sortFlowRingLookup(sortFlow.lastIndexOf(prev[which]) + 1)
        };
      });
    };
    return <Table {...args}>
                <TableRowGroup>
                    <TableRow>
                        <TableHeadCell>ID</TableHeadCell>
                        <TableHeadCell>Mechanic Name</TableHeadCell>
                        <TableHeadCell>Vehicle</TableHeadCell>
                        <TableHeadCell sort={sort.price} align="right" onSort={sortSetter('price')}>
                            Price
                        </TableHeadCell>
                        <TableHeadCell sort={sort.status} align="left" onSort={sortSetter('status')}>
                            Status
                        </TableHeadCell>
                        <TableHeadCell>Age</TableHeadCell>
                        <TableHeadCell align="right" />
                    </TableRow>
                </TableRowGroup>
                <TableRowGroup>
                    <TableRow>
                        <TableCell>522698</TableCell>
                        <TableCell>
                            <div className={stack({
              gap: '2'
            })}>
                                <Text size="3" colour="dark">
                                    My Auto Service & Repair
                                </Text>
                                <Text size="2" colour="muted">
                                    Gold Coast
                                </Text>
                            </div>
                        </TableCell>
                        <TableCell>
                            <div className={stack({
              gap: '2'
            })}>
                                <Text size="3" colour="dark">
                                    ABC123
                                </Text>
                                <Text noWrap size="2" colour="muted">
                                    Audi A4
                                </Text>
                            </div>
                        </TableCell>
                        <TableCell align="right">$99.00</TableCell>
                        <TableCell>
                            <FlexInline>
                                <Badge label="Paid" colour="green" />
                            </FlexInline>
                        </TableCell>
                        <TableCell>2min</TableCell>
                        <TableCell align="right">
                            <Actions noWrap>
                                <Button size="small" variant="danger">
                                    Delete
                                </Button>
                                <Button size="small">View</Button>
                            </Actions>
                        </TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell>597194</TableCell>
                        <TableCell>
                            <div className={stack({
              gap: '2'
            })}>
                                <Text size="3" colour="dark">
                                    Magic Spanners
                                </Text>
                                <Text size="2" colour="muted">
                                    Brisbane CBD
                                </Text>
                            </div>
                        </TableCell>
                        <TableCell>
                            <div className={stack({
              gap: '2'
            })}>
                                <Text size="3" colour="dark">
                                    ABC123
                                </Text>
                                <Text noWrap size="2" colour="muted">
                                    Prosche Macan
                                </Text>
                            </div>
                        </TableCell>
                        <TableCell align="right">$102.00</TableCell>
                        <TableCell>
                            <FlexInline>
                                <Badge label="Paid" colour="green" />
                                <Badge label="Dispute" colour="red" />
                            </FlexInline>
                        </TableCell>
                        <TableCell>5min</TableCell>
                        <TableCell align="right">
                            <Actions noWrap>
                                <Button size="small" variant="danger">
                                    Delete
                                </Button>
                                <Button size="small">View</Button>
                            </Actions>
                        </TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell>789456</TableCell>
                        <TableCell>
                            <div className={stack({
              gap: '2'
            })}>
                                <Text size="3" colour="dark">
                                    Super Special Cars
                                </Text>
                                <Text size="2" colour="muted">
                                    Sydney CBD
                                </Text>
                            </div>
                        </TableCell>
                        <TableCell>
                            <div className={stack({
              gap: '2'
            })}>
                                <Text size="3" colour="dark">
                                    ABC123
                                </Text>
                                <Text noWrap size="2" colour="muted">
                                    Maserati Levante
                                </Text>
                            </div>
                        </TableCell>
                        <TableCell align="right">$2,495.45</TableCell>
                        <TableCell>
                            <FlexInline>
                                <Badge label="Paid" colour="green" />
                                <Badge label="Complete" colour="green" />
                            </FlexInline>
                        </TableCell>
                        <TableCell>5hr</TableCell>
                        <TableCell align="right">
                            <Actions noWrap>
                                <Button size="small" variant="danger">
                                    Delete
                                </Button>
                                <Button size="small">View</Button>
                            </Actions>
                        </TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell>159753</TableCell>
                        <TableCell>
                            <div className={stack({
              gap: '2'
            })}>
                                <Text size="3" colour="dark">
                                    Humans &apos;n Cars
                                </Text>
                                <Text size="2" colour="muted">
                                    Brisbane CBD
                                </Text>
                            </div>
                        </TableCell>
                        <TableCell>
                            <div className={stack({
              gap: '2'
            })}>
                                <Text size="3" colour="dark">
                                    ABC123
                                </Text>
                                <Text size="2" colour="muted">
                                    Koenigsegg Agera RS
                                </Text>
                            </div>
                        </TableCell>
                        <TableCell align="right">$11,158.46</TableCell>
                        <TableCell>
                            <FlexInline>
                                <Badge label="Unpaid" colour="yellow" />
                            </FlexInline>
                        </TableCell>
                        <TableCell>15hr</TableCell>
                        <TableCell align="right">
                            <Actions noWrap>
                                <Button size="small" variant="danger">
                                    Delete
                                </Button>
                                <Button size="small">View</Button>
                            </Actions>
                        </TableCell>
                    </TableRow>
                </TableRowGroup>
            </Table>;
  }
}`,...u.parameters?.docs?.source}}};const Q=["SortIconPosition","Standard"];export{m as SortIconPosition,u as Standard,Q as __namedExportsOrder,J as default};
