import React, { Component } from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import {connect} from 'react-redux';
import mapStateToProps from '../../store/mapStateToProps';





class HeaderRN extends Component{
  render(){
    const { title, openDrawer, back} = this.props;
    return(
        <View style={this.styles('header')}>
          <View style={styles.headerContent}>
            <View style={styles.left}>
              {back &&  <MaterialCommunityIcons style={this.styles('leftIcon')} name="arrow-left" onPress={back}/>}
              {!back && <MaterialCommunityIcons style={this.styles('leftIcon')} name="menu" onPress={openDrawer}/>}
            </View>
            <View style={styles.contentContainer}>
              <Text style={this.styles('content')}>{title}</Text>
            </View>
            <View style={styles.right}>
              <Text style={this.styles('rightIcon')}></Text>
            </View>
          </View>
        </View>
    )
  }//End render


  styles = (className) => {
    let dynamicColor = this.props.themeSchema.dynamicColor;
    let dynamicPadding = this.props.themeSchema.dynamicPadding;
    let dynamicStyles = {
        header: {
          backgroundColor : dynamicColor.headerBackgroundColor,
          padding: dynamicPadding.screenContainerPadding,
          paddingTop: (dynamicPadding.screenTopBarPadding+10),
          paddingBottom:0,
          //paddingTop:15,
          paddingBottom:14,
          //borderWidth:1
        },
        content:{
          color: dynamicColor.headerContentColor,
          fontWeight:'bold'
        },
        leftIcon:{
          fontSize:22,
          color: dynamicColor.headerContentColor
        },
        rightIcon:{
          fontSize:22,
          color: dynamicColor.headerContentColor
        }
    }
    return dynamicStyles[className];
  }//End style


}//End class

const styles = StyleSheet.create({
  headerContent:{
    flexDirection:'row',
    alignItems:'center',
    justifyContent:'center',
    //borderWidth:1
  },
  left:{
    width:'15%',
  },
  contentContainer:{
    width:'70%',
    alignItems:'center',
    //borderWidth:1
  },
  right:{
    width:'15%',
    alignItems:'flex-end',
  }
});



export default connect(mapStateToProps)(HeaderRN);
