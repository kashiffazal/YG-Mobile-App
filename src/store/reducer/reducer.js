//const url = 'http://192.168.0.104/myProjects/angular_js/yg-application';
//const url = 'http://192.168.0.102/myProjects/angular_js/yg-application';
//const url = 'http://192.168.0.103/myProjects/angular_js/yg-application';
//const url = 'http://192.168.0.103/myProjects/angular_js/yg-application';
//const url = 'http://192.168.1.104/myProjects/angular_js/yg-application';
//const url = 'http://192.168.0.105/myProjects/angular_js/yg-application';
//const url = 'http://192.168.0.104/myProjects/angular_js/yg-application';
//const url = 'http://192.168.0.105/myProjects/angular_js/yg-application';
//const url = 'http://169.254.43.104/myProjects/angular_js/yg-application';
//const url = 'http://192.168.0.119/myProjects/angular_js/yg-application';
//const url = 'http://192.168.253.2/myProjects/angular_js/yg-application';

const url = 'https://www.advanceeducationsearch.com/yg-app';

const INITIAL_STATE = {
  domainPath : url+'/config/apis/mobile_apis/index.php',
  reportPath : url+'/config/reports_docs/pdf_docs/',

  apiBadServerResponse : 'Server response is not fine. ',
  apiServerError : 'Could not connect to the server, may be you are not connected to internet. ',

  countData: {
    po:{pending:0},
    so:{pending:0},
  },


  firebaseDashboardLoader:false,
  soCount:0,
  poCount:0,
  adCount:0,
  totalQueueEntries:0,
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
