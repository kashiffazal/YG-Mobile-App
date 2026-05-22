const INITIAL_STATE = {
  domainPath : 'http://localhost/myProjects/react/WEBOMailer360/back-end',
  dynamicColor : {

    accentColor1 : '#a51f23',
    accentColorLight1 : '#efb51aad',
    accentColorParallel1 : '#fff',

    accentColor2 : '#efb51a',
    accentColorParallel2 : '#fff',

    iconColor : '#6487d1',
    tabActiveColor : '#6487d1',
    
    screenBackground:'#f2f1f7',
    textBlackColor:'#2c2c2c',
    headerBackgroundColor: '#a51f23',
    headerContentColor: '#fff',

    formBackgroundColor:'#fff',
    formSubmitBtnBgColor: '#efb51a',
    formSubmitBtnTextColor: '#fff',

    loaderIconColor: '#efb51a',
    loaderBackScreenColor: '#000000bf',
    loaderTextColor:'#fff',

    modalBackgroundColor:'#fff',
    modalHeaderBackgroundColor:'#a51f23',
    modalHeaderTextColor:'#fff'


  },
  dynamicPadding:{
    screenTopBarPadding:24,
    screenContainerPadding:15,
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
