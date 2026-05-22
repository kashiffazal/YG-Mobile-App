import React from 'react';
import { createDrawerNavigator } from 'react-navigation';
import { BottomTabNavigation } from './bottomTabNavigator';
import CustomDrawerComponent from './customDrawerComponent';
import ResetPassword from '../resetPassword';
import LogOut from '../common/logout';
//import DeviceCamera from  '../common/deviceCamera';

//Drawer Menu ---------------------------------------------------------------//
export const Drawer = createDrawerNavigator({
    Dashboard: BottomTabNavigation,//Dashboard,
    ResetPassword: ResetPassword,
    //DeviceCamera : DeviceCamera,
    LogOut : LogOut,
}, {
    contentComponent: (props) => (<CustomDrawerComponent props={props} />),
});
//---------------------------------------------------------------------------//

