import React, { Component } from 'react';
import { View, YellowBox } from 'react-native';
import { Provider } from 'react-redux';
import Store from './src/store';
import StackNavigator from './src/components/common/stackNavigator'
import LoaderScreen from './src/components/common/loaderScreen';
import FlashMessage from "react-native-flash-message";

import firebase from 'firebase';



export default class App extends Component {
  constructor() {
    super();
    this.state = { fontLoader: true }//End initial state
    YellowBox.ignoreWarnings(['Setting a timer']);
  }
  
  async componentWillMount() {
    firebase.initializeApp({
      apiKey: "AIzaSyA9zubu9dN30XTEs10rDe10FA1AfVxkxpk",
      authDomain: "rn-yg-application-ma.firebaseapp.com",
      databaseURL: "https://rn-yg-application-ma.firebaseio.com",
      projectId: "rn-yg-application-ma",
      storageBucket: "",
      messagingSenderId: "532382345387"
    });
    //console.warn(firebase);
    await Expo.Font.loadAsync({
      'Roboto': require('native-base/Fonts/Roboto.ttf'),
      'Roboto_medium': require('native-base/Fonts/Roboto_medium.ttf'),
    });
    this.setState({ fontLoader: false });
  }//End componentWillMount

  render() {
    if (this.state.fontLoader) {
      return (
        <Provider store={Store}>
          <LoaderScreen styleType={1} text="Please wait..."/>
        </Provider>
      )
    } else {
      return (
        <Provider store={Store}>
          <View style={{ flex: 1 }}>
            <StackNavigator />
            <FlashMessage/>
          </View>
        </Provider>
      );
    }//End if condition
  }//End render
}//End class
