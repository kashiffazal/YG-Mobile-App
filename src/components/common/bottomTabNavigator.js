import React from 'react';
import { createMaterialTopTabNavigator, Text } from 'react-navigation';
//import { createMaterialBottomTabNavigator } from 'react-navigation-material-bottom-tabs';
//import { AntDesign } from '@expo/vector-icons';
import CutomBottomTabBar from './customBottomTabs';

import Dashboard from '../dashboard';
//import Logs from '../logs';
import Form from '../form';
import Reporting from '../reporting';


//const CustomBottomTabs = 
//const DashboardTabNavigator = createBottomTabNavigator({
//const DashboardTabNavigator = createMaterialBottomTabNavigator({
export const BottomTabNavigation = createMaterialTopTabNavigator({
    Dashboard: Dashboard,
    Form: Form,
    Reports: Reporting,
}, {
    tabBarComponent: (props) =>
        <CutomBottomTabBar
            data={props}
            iconList={['home', 'form', 'areachart']}
            customRouteNames={['Home', 'Forms', 'Reports']}
            indicatorStyle={props.indicatorStyle}
        />,
    tabBarPosition: 'bottom',
});

