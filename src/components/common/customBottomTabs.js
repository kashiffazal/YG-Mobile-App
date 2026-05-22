import React, { Component } from 'react';
import { AsyncStorage } from 'react-native';
import { Footer, FooterTab, Button, Text } from 'native-base';
import { AntDesign } from '@expo/vector-icons';
import { connect } from 'react-redux';
import mapStateToProps from '../../store/mapStateToProps';

class CutomBottomTabBar extends Component {

  state = { skip: ['Forms'] }


  componentWillMount() {
    /** Checking the user role to edit skip state variable in order to show bottom navigation button according to user role*/
    AsyncStorage.getItem('userData').then((userValues) => {
      let data = JSON.parse(userValues);
      if (data.role === 'admin') {
        //Admn has all views
        this.setState({ skip: [] });
      } else {
        //otherwise just hide 'Report' view
        this.setState({ skip: ['Reports'] });
      }//End if condition
    })
  }//End componentWillMount



  render() {

    const navigationMenus = (navigation) => {
      res = navigation.state.routes.map((item, i) => {

        /**
         * Checking if the current route name is including in skip state variable then hide navigation button from the navigation.
         * if it found the match then 'status' variable will be false and that button will not be include bottom navigation.
         */
        let status = null;
        for (var k = 0; k <= this.state.skip.length; k++) {
          if (customRouteNames[i] === this.state.skip[k]) {
            status = false;
            break;
          } else {
            status = true;
          }//End if condition
        }//End for loop

        if (status) {
          return (
            <Button key={i} style={(i === navigation.state.index ? this.st('activeTab') : this.st('tabBtn'))}
              onPress={() => navigation.navigate(item.key)}>
              <AntDesign style={(i === navigation.state.index ? this.st('navigationIconActive') : this.st('navigationIcon'))} name={iconList[i]} />
              <Text style={(i === navigation.state.index ? this.st('navigationTextActive') : this.st('navigationText'))} >{customRouteNames[i]}</Text>
            </Button>
          )//End return
        }
      })
      return res;
    }//End function


    //console.warn(this.props);
    const { navigation } = this.props.data;
    const { iconList, customRouteNames, indicatorStyle } = this.props;
    //console.log(iconList);
    return (
      <Footer style={{ height: 45 }}>
        <FooterTab style={this.st('navigationContainer')}>
          {navigationMenus(navigation)}
        </FooterTab>
      </Footer>
    );//End return
  }//End render
  st = (className) => {
    let dynamicColor = this.props.themeSchema.dynamicColor;
    let dynamicStyles = {
      navigationContainer: {
        //backgroundColor:dynamicColor.accentColor1,
        backgroundColor: '#fff',
        color: dynamicColor.accentColorParallel1,
        borderTopWidth: 1,
        borderTopColor: '#efefef',
        elevation: 20,

      },
      navigationIcon: {
        color: dynamicColor.iconColor,
        fontSize: 18
      },
      navigationIconActive: {
        color: '#fff',
        fontSize: 18
      },
      navigationText: {
        fontSize: 8,
        color: dynamicColor.iconColor,
      },
      navigationTextActive: {
        fontSize: 8,
        color: '#fff',
      },
      tabBtn: {
        height: 45,
      },
      activeTab: {
        color: dynamicColor.accentColorParallel2,
        backgroundColor: dynamicColor.tabActiveColor,
        borderRadius: 0,
        height: 45,
      }
    }
    return dynamicStyles[className];
  }//End style

}//end class


export default connect(mapStateToProps)(CutomBottomTabBar);
