import React, { Component } from 'react';
import { View } from 'react-native';
import { Container, Content } from 'native-base';
import {connect} from 'react-redux';
import mapStateToProps from '../../store/mapStateToProps';
import mapDispatchToState from '../../store/action';
//import Hr from 'react-native-hr-component'
import UserDetails from './userDetails';
import BtnSection from './btnSection';
import SpecificTransactionHistory from './specificTransactionHistory';
import LoaderScreen from '../common/loaderScreen';
import AppServices from '../../services/appServices';
import axios from 'axios';
import firebase from 'firebase';
import { Permissions, Notifications } from 'expo';
//import registerForPushNotificationsAsync from '../common/pushNotification';


class Dashboard extends Component {
  state = {
    loader : true,
    soCount : 0,
    poCount : 0,
    adCount : 0,
    notification : {}
  }

  _handleNotification = (notification) => {
    //console.warn(notification);
    if(notification.data.type === 'po' && notification.origin === 'selected'){
      this.props.navigation.navigate('POLogsWA');
    }//End if condition

    if(notification.data.type === 'po' && notification.origin !== 'selected'){
      let poPendingCount = parseInt(this.props.globalVariables.countData.po.pending)+parseInt(1);
      this.props.changeStateToReducer('countData',{...this.props.globalVariables.countData,po:{pending:poPendingCount}});
      //console.warn(this.props.globalVariables.countData);
    }//End if condition

    if(notification.data.type === 'so' && notification.origin === 'selected'){
      this.props.navigation.navigate('SOLogsWA');
    }//End if condition

    if(notification.data.type === 'so' && notification.origin !== 'selected'){
      let soPendingCount = parseInt(this.props.globalVariables.countData.so.pending)+parseInt(1);
      this.props.changeStateToReducer('countData',{...this.props.globalVariables.countData,so:{pending:soPendingCount}});
      //console.warn(this.props.globalVariables.countData);
    }//End if condition

    this.setState({notification: notification});
  };

  registerForPushNotificationsAsync = async (userData) => {
    const { status } = await Permissions.getAsync(Permissions.NOTIFICATIONS);
    let finalStatus = status;

    // only ask if permissions have not already been determined, because
    // iOS won't necessarily prompt the user a second time.
    if (status !== 'granted') {
      // Android remote notification permissions are granted during the app
      // install, so this will only ask on iOS
      const { status } = await Permissions.askAsync(Permissions.NOTIFICATIONS);
      finalStatus = status;
    }//End if condition

    // Stop here if the user did not grant permissions
    if (finalStatus !== 'granted') {return;}
    
    // Get the token that uniquely identifies this device
    // Token will not generate in Genymotion devices (Just work on real device)
    let token = await Notifications.getExpoPushTokenAsync();
    axios.post(this.props.globalVariables.domainPath+'?a=deviceToken',{token : token, user_id : userData.id});
    
  }//End registerForPushNotificationsAsync



  getDashboardData = () => {
    //alert(this.props.globalVariables.domainPath+'?a=login');
    this.setState({loader : true});
    axios.get(this.props.globalVariables.domainPath+'?a=dashboard').then((res) => {
      //console.warn(res.data);
      if(res.data.status){
        this.props.changeStateToReducer('countData',res.data.data);
        this.registerForPushNotificationsAsync(this.props.globalVariables.userData);
      }else{
        AppServices.showMsg('warning','Error',this.props.globalVariables.apiBadServerResponse);
        this.logoutUser();
      }//End if condition
      this.setState({loader : false});
    }).catch((error) => {
      this.setState({loader : false});
      AppServices.showMsg('danger','Error',this.props.globalVariables.apiServerError+error);
    });
  }//End function


  componentDidMount = () => {
    
    this.props.changeStateToReducer('firebaseDashboardLoader',true);
    firebase.database().ref('so').on('value', (dataSo) => {
      dataSo = AppServices.firebaseNestedObjectRefId(dataSo,'so');//Push ref id in every object (rn_ref_id)
      firebase.database().ref('po').on('value', (dataPo) => {
        dataPo = AppServices.firebaseNestedObjectRefId(dataPo,'po');//Push ref id in every object (rn_ref_id)
        firebase.database().ref('ad').on('value', (dataAd) => {
          dataAd = AppServices.firebaseNestedObjectRefId(dataAd,'ad');//Push ref id in every object (rn_ref_id)
          firebase.database().ref('exp').on('value', (dataEx) => {
            dataEx = AppServices.firebaseNestedObjectRefId(dataEx,'exp');//Push ref id in every object (rn_ref_id)
            this.props.changeStateToReducer('adCount',dataAd.length);
            this.props.changeStateToReducer('poCount',dataPo.length);
            this.props.changeStateToReducer('soCount',dataSo.length);
            this.props.changeStateToReducer('exCount',dataEx.length);
            this.props.changeStateToReducer('totalQueueEntries',dataAd.length+dataPo.length+dataSo.length+dataEx.length);
            this.props.changeStateToReducer('firebaseDashboardLoader',false);
          })//End firebase
        })//End firebase
      })//End firebase
    })//End firebase

    this.getDashboardData();


    //Getting push notification data
    this._notificationSubscription = Notifications.addListener(this._handleNotification);

  }//End componentWillMount
  

  render() {
    return (
      <Container>
        {
          this.state.loader ? <LoaderScreen styleType={1} text="Loading data..."/> : 
            <Content>
              {/*<HeaderRN text="Dashboard" openDrawer={() => this.props.navigation.openDrawer()}/>*/}
              <UserDetails reloadData={() => this.getDashboardData()} openDrawer={() => this.props.navigation.openDrawer()}/>
              <View style={this.styles('container')}>
                <BtnSection redirectToScreen={(screenName) => this.props.navigation.navigate(screenName)}/>
                <SpecificTransactionHistory/>
              </View>{/*End container*/}
            </Content>
        }
      </Container>
    );//End return
  }//End render

  styles = (className) => {
    let dynamicColor = this.props.themeSchema.dynamicColor;
    let dynamicPadding = this.props.themeSchema.dynamicPadding;
    let dynamicStyles = {
      container : {
        padding: dynamicPadding.screenContainerPadding,
        backgroundColor: dynamicColor.screenBackground,
        //height:1000
      },
    }
    return dynamicStyles[className];
  }//End style

}//End class

export default connect(mapStateToProps,mapDispatchToState)(Dashboard);
