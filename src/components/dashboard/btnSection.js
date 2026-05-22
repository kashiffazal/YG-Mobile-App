import React, { Component } from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { Button } from 'native-base';
import { EvilIcons, Ionicons } from '@expo/vector-icons';
import {connect} from 'react-redux';
import mapStateToProps from '../../store/mapStateToProps';
import Hr from 'react-native-hr-component';

class BtnSection extends Component{
  render(){
    return(
      <View>
        <View style={{marginBottom:15}}>
          <Hr lineColor='#96a4b1' width={1} color="#2c2c2c" text="FORMS" hrStyle={{borderStyle:'dashed'}}/>
        </View>
        <View style={styles.sideBySideContent}>
          <View style={{...styles.sideBySideAres,...styles.sideBySideAresLogs}}>
            <Button onPress={()=> this.props.redirectToScreen('POLogsWA')} style={styles.logBtn}>
              <Ionicons style={this.styles('logBtnIcon')} name="ios-arrow-dropdown"/>
              <Text style={styles.logBtnTitle}>Purchase Order</Text>
            </Button>
          </View>
          <View style={{...styles.sideBySideAres,...styles.sideBySideAresLogs}}>
            <Button onPress={() => this.props.redirectToScreen('SOLogsWA')} style={styles.logBtn}>
              <Ionicons style={this.styles('logBtnIcon')} name="ios-arrow-dropup"/>
              <Text style={styles.logBtnTitle}>Sale Order</Text>
            </Button>
          </View>
          <View style={{...styles.sideBySideAres,...styles.sideBySideAresLogs,marginRight:0}}>
            <Button onPress={() => this.props.redirectToScreen('ADForm')} style={styles.logBtn}>
              <Ionicons style={this.styles('logBtnIcon')} name="ios-git-compare"/>
              <Text style={styles.logBtnTitle}>Adjustment</Text>
            </Button>
          </View>
        </View>
      </View>
    )//end return
  }//end render

  styles = (className) => {
    let dynamicColor = this.props.themeSchema.dynamicColor;
    let dynamicStyles = {
      logBtnIcon : {
        fontSize:30,
        color:'#6487d1',
        paddingBottom:5
      },
     }
     return dynamicStyles[className];
  }//End style


}//end class

const styles = StyleSheet.create({
  sideBySideContent : {
    flex:1,
    flexDirection:'row',
    alignItems:'center',
    justifyContent:'center',
    //marginBottom:0,
    //borderWidth:1,
  },
  sideBySideAres : {
    flex:1,
    alignItems:'center',
    //borderWidth:1,
  },
  sideBySideAresLogs : {
    marginRight:15,
    height:80,
    //width:30
  },
  logBtn : {
    backgroundColor: '#fefefe',
    flex:1,
    alignItems:'center',
    justifyContent:'center',
    flexDirection:'column',
    width:'100%',
    borderRadius:5,
    elevation: 10,
    paddingLeft:0,
    paddingRight:0,
    //borderWidth:1
    //paddingTop:10
    //borderWidth:1
  },
  logBtnTitle : {
    fontSize:11,
    color:'#2c2c2c',
    //borderWidth:1,
    paddingLeft:0,
    paddingRight:0,
    alignItems:'center'
    //width:'100%'
  },

});




export default connect(mapStateToProps)(BtnSection);
