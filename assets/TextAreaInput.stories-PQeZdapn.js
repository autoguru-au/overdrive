import{T as u}from"./TextAreaInput-CJjSf6LE.js";import"./iframe-CUFOCTfl.js";import"./preload-helper-PPVm8Dsz.js";import"./withEnhancedInput-D8MdJSZG.js";import"./Icon-mZE1044T.js";import"./resolveResponsiveProps-DkWOd-cN.js";/* empty css                            */import"./ProgressSpinner-DcXh9sOB.js";import"./ProgressSpinner.css-CHY4xgUc.js";import"./Text-BI7wbXGG.js";/* empty css                                   *//* empty css                              */import"./withEnhancedInput.css-D-1x0f2l.js";/* empty css                                         */const{action:t}=__STORYBOOK_MODULE_ACTIONS__,T={title:"Forms & Input Fields/Text Area Input",component:u,argTypes:{maxLength:{defaultValue:null,description:"Set the max length of the input",control:{type:"number"}}}},n=`Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Donec quam felis, ultricies nec, pellentesque eu, pretium quis, sem. Nulla consequat massa quis enim. Donec pede justo, fringilla vel, aliquet nec, vulputate eget, arcu. In enim justo, rhoncus ut, imperdiet a, venenatis vitae, justo. Nullam dictum felis eu pede mollis pretium. Integer tincidunt. Cras dapibus. Vivamus elementum semper nisi. Aenean vulputate eleifend tellus. Aenean leo ligula, porttitor eu, consequat vitae, eleifend ac, enim. Aliquam lorem ante, dapibus in, viverra quis, feugiat a, tellus.
Phasellus viverra nulla ut metus varius laoreet. Quisque rutrum. Aenean imperdiet. Etiam ultricies nisi vel augue. Curabitur ullamcorper ultricies nisi. Nam eget dui. Etiam rhoncus. Maecenas tempus, tellus eget condimentum rhoncus, sem quam semper libero, sit amet adipiscing sem neque sed ipsum. Nam quam nunc, blandit vel, luctus pulvinar, hendrerit id, lorem. Maecenas nec odio et ante tincidunt tempus. Donec vitae sapien ut libero venenatis faucibus. Nullam quis ante. Etiam sit amet orci eget eros faucibus tincidunt. Duis leo. Sed fringilla mauris sit amet nibh. Donec sodales sagittis magna. Sed consequat, leo eget bibendum sodales, augue velit cursus nunc, quis gravida magna mi a libero. Fusce vulputate eleifend sapien. Vestibulum purus quam, scelerisque ut, mollis sed, nonummy id, metus. Nullam accumsan lorem in dui. Cras ultricies mi eu turpis hendrerit fringilla. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia Curae; In ac dui quis mi consectetuer lacinia. Nam pretium turpis et arcu. Duis arcu tortor, suscipit eget, imperdiet nec, imperdiet iaculis, ipsum. Sed aliquam ultrices mauris. Integer ante arcu, accumsan a, consectetuer eget, posuere ut, mauris. Praesent adipiscing. Phasellus ullamcorper ipsum rutrum nunc. Nunc nonummy metus. Vestibulum volutpat pretium libero. Cras id dui. Aenean ut`,r="Tell us about your car.",e={args:{disabled:!1,name:"text",placeholder:r,isValid:!1,isTouched:!1,isLoading:!1,isFocused:!1,reserveHintSpace:!1,hintText:"",notch:!0,prefixIcon:void 0,onChange:t("onChange"),onFocus:t("onFocus"),onBlur:t("onBlur")}},a={args:{...e.args,value:n,hintText:"Hint Text"}},s={args:{...e.args,size:"small"}},i={args:{...e.args,value:n,disabled:!0}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: false,
    name: 'text',
    placeholder: defaultPlaceholder,
    isValid: false,
    isTouched: false,
    isLoading: false,
    isFocused: false,
    reserveHintSpace: false,
    hintText: '',
    notch: true,
    prefixIcon: void 0,
    onChange: action('onChange'),
    onFocus: action('onFocus'),
    onBlur: action('onBlur')
  }
}`,...e.parameters?.docs?.source},description:{story:`Additional examples of shared input field states and variants can be seen in
[Text Input](/docs/forms-input-fields-text-input--docs)`,...e.parameters?.docs?.description}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    ...Standard.args,
    value: defaultValue,
    hintText: 'Hint Text'
  }
}`,...a.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    ...Standard.args,
    size: 'small'
  }
}`,...s.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    ...Standard.args,
    value: defaultValue,
    disabled: true
  }
}`,...i.parameters?.docs?.source}}};const A=["Standard","Filled","Small","Disabled"];export{i as Disabled,a as Filled,s as Small,e as Standard,A as __namedExportsOrder,T as default};
