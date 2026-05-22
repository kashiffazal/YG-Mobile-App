const INITIAL_STATE = {
  formStyles1 : {
    labelColor:'#565656',
    labelFontSize:12,
    placeholderColor : '#eff0f1',
    inputColor:'#2c2c2c',
    inputFontSize:12,
    fieldBottomBorderColor: '#e0dce3',
    errorColor:'red',
    errorFontSize:10

  },
  formStyles2 : {
    labelColor:'#565656',
    labelFontSize:12,
    placeholderColor : '#999',
    inputColor:'#a51f23',
    inputFontSize:12,
    inputWidth:250,
    inputHeight:40,
    inputBorderColor:"#a51f2373",
    inputBorderRadius:10,
    inputBgColor: 'rgba(255, 255, 255, 0.21)',
    errorColor:'red',
    errorFontSize:12
  }
}

export default (states = INITIAL_STATE, action)=>{
  var res = {...states};
  res[action.type] = action.payload;
  return (res ? res : states);
  // switch(action.type){
  //   case 'name' : return({...states,name : action.payload}); break
  //   case 'broName' : return({...states,broName : action.payload}); break
  //   default: return states;
  // }
}
