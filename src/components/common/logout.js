import React, { Component } from 'react';
import { View, Text, AsyncStorage } from 'react-native';

class LogOut extends Component {
    static navigationOptions = {drawerLabel: 'Log out'}
    logoutUser = () => {
        AsyncStorage.removeItem("loginStatus");
        this.props.navigation.navigate('Login');
    }
    componentWillMount = () => {this.logoutUser();}//End componentWillMount
    render() {
        return (<View><Text>Please wait...</Text></View>);//End return
    }//End render
}//End class

export default LogOut;
