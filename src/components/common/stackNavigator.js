import { createStackNavigator, createAppContainer } from 'react-navigation';
import { fromLeft } from 'react-navigation-transitions';
import { Drawer } from './drawer';
import Login from '../login';

//--Import Purchase Order
import POForm from '../po/poForm';
import POLogsMA from '../po/poLogsMA';
import POLogsWA from '../po/poLogsWA';
//--Import Sale Order
import SOForm from '../so/soForm';
import SOLogsMA from '../so/soLogsMA';
import SOLogsWA from '../so/soLogsWA';
//--Import Adjustment
import ADForm from '../adjustment/adForm';
import ADLogs from '../adjustment/adLogs';

//--Import Expenses
import EXForm from '../expense/exForm';
import EXLogs from '../expense/exLogs';

//--Import Form
import FRIndex from '../form';
import PDFPreview from '../reporting/pdfPreview';

const RootStack = createStackNavigator({
    Login: Login,
    Dashboard: Drawer,
    POForm: POForm,
    POLogsMA: POLogsMA,
    POLogsWA: POLogsWA,
    SOForm: SOForm,
    SOLogsMA: SOLogsMA,
    SOLogsWA: SOLogsWA,
    ADForm: ADForm,
    ADLogs: ADLogs,
    EXForm: EXForm,
    EXLogs: EXLogs,
    FRIndex: FRIndex,
    PDFPreview : PDFPreview,
    },{
    initialRouteName: "Login",
    headerMode: 'none',
    navigationOptions: { headerVisible: false },
    transitionConfig: () => fromLeft(),
});
export default StackNavigator = createAppContainer(RootStack);
