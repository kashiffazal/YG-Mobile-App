import React, { Component } from 'react';
import { StyleSheet, View, Text, SafeAreaView, ScrollView, Image } from 'react-native';
import { DrawerItems } from 'react-navigation';
import {connect} from 'react-redux';
import mapStateToProps from '../../store/mapStateToProps';

class CustomDrawerComponent extends Component{
  render(){
    const {...props} = this.props.props;
    return(
      <SafeAreaView style={{flex:1}}>
        <View style={styles.drawerImageContainer}>
          <Image style={styles.logoBgImage} source={require("../../../assets/images/bg1.jpg")}/>
          <Image style={styles.logo} source={require("../../../assets/images/logo.png")}/>
        </View>
        <ScrollView style={this.st('scrollViewContainer')}>
          <DrawerItems
            {...props}
            //activeTintColor='#a51f23'
            activeBackgroundColor={this.props.themeSchema.dynamicColor.accentColor2}
            //inactiveTintColor='#a51f23'
            //inactiveBackgroundColor='#a51f23'
            //style={{backgroundColor: '#000000'}}
            //labelStyle={{color: '#ffffff'}}
            getLabel = {(scene) => (
                      <View style={this.st('button')}>
                        <Text style={this.st('buttonText')}>{props.getLabel(scene)}</Text>
                      </View>
                    )}
          />
        </ScrollView>
      </SafeAreaView>
    )//End return
  }//End render

  st = (className) => {
    let dynamicColor = this.props.themeSchema.dynamicColor;
    let dynamicStyles = {
      scrollViewContainer : {
        position: 'relative',
        backgroundColor: dynamicColor.accentColor1,
        borderWidth:0,
        //paddingTop:-20,
        marginTop:-2,
      },
      button : {
        padding: 12,
        width: '100%',
        backgroundColor: dynamicColor.accentColorLight1,
        borderBottomWidth: 2,
        borderBottomColor: dynamicColor.accentColor1
      },
      buttonText : {
        color: dynamicColor.accentColorParallel1,
        fontWeight: 'bold'
      }
     }
     return dynamicStyles[className];
   }//End style





}//End function

const styles = StyleSheet.create({
  drawerImageContainer : {
    alignItems:'center',
    justifyContent:'center',
    height:200,
    padding:50,
    zIndex:100,
    backgroundColor:'#fff'
  },
  logoBgImage : {
    flex:1,
    position: 'absolute',
    opacity: 0.3,
    resizeMode: 'cover',
    height:200,
    right:0,
  },
  logo : {
    width:183,
    height:50
  },
});


export default connect(mapStateToProps)(CustomDrawerComponent);
