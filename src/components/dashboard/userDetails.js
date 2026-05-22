import React, { Component } from 'react';
import { StyleSheet, View, Text, Image, TouchableOpacity } from 'react-native';
import { Entypo, FontAwesome } from '@expo/vector-icons';
import { MaterialIndicator } from 'react-native-indicators';
import {connect} from 'react-redux';
import mapStateToProps from '../../store/mapStateToProps';

class UserDetails extends Component{
  render(){
    return(
      <View>
        <Image style={styles.bgImage} source={require('../../../assets/images/dashboard-bg.jpg')}/>

        <View style={this.styles('iconContainer')}>
          <View style={styles.iconLeft}>
            <TouchableOpacity onPress={this.props.openDrawer}>
              <Entypo style={{color:'#fff',fontSize:25}} name="menu"/>
            </TouchableOpacity>
          </View>
          <View style={styles.iconRight}>
            <TouchableOpacity onPress={this.props.reloadData}>
            <FontAwesome style={{color:'#fff',fontSize:18}} name="refresh"/>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.userDetailContainer}>
          <Image style={styles.userImage} source={require("../../../assets/images/default-avatar.jpg")}/>
          <Text style={styles.userName}>{this.props.globalVariables.userData.name}</Text>
          <Text style={styles.userRole}>{this.props.globalVariables.userData.role_title}</Text>
        </View>{/*End userDetailContainer*/}

        <View style={styles.transacContainer}>
          <View style={styles.transacSubContainer}>
            <Text style={styles.transacHeading}>PO Pending</Text>
            <Text style={styles.transacCount}>{this.props.globalVariables.countData.po.pending < 10 ? '0'+this.props.globalVariables.countData.po.pending : this.props.globalVariables.countData.po.pending}</Text>
          </View>
          <View style={styles.transacSubContainer}>
            <Text style={styles.transacHeading}>SO Pending</Text>
            <Text style={styles.transacCount}>{this.props.globalVariables.countData.so.pending < 10 ? '0'+this.props.globalVariables.countData.so.pending : this.props.globalVariables.countData.so.pending}</Text>
          </View>
          <View style={{...styles.transacSubContainer,borderRightWidth:0}}>
            <Text style={styles.transacHeading}>Queue Entries</Text>
            {
              !this.props.globalVariables.firebaseDashboardLoader ? 
              <Text style={styles.transacCount}>{this.props.globalVariables.totalQueueEntries < 10 ? '0'+this.props.globalVariables.totalQueueEntries : this.props.globalVariables.totalQueueEntries}</Text> :
              <MaterialIndicator size={15} style={{marginTop:12,marginBottom:12}} color="#fff"/>
            }
          </View>
        </View>

      </View>
    )//end return
  }//end render

  styles = (className) => {
    let dynamicPadding = this.props.themeSchema.dynamicPadding;
    let dynamicStyles = {
      iconContainer:{
        flex:1,
        flexDirection:'row',
        paddingTop: (dynamicPadding.screenContainerPadding+dynamicPadding.screenTopBarPadding),
      },
    }
    return dynamicStyles[className];
  }//End style

}//end class

const styles = StyleSheet.create({
  bgImage:{
    width:'100%',
    position: 'absolute',
    resizeMode:'cover'
  },
  iconLeft:{
    flex:1,
    color:'#fff',
    paddingLeft:15
  },
  iconRight:{
    flex:1,
    alignItems:'flex-end',
    color:'#fff',
    paddingRight:15
  },
  userDetailContainer : {
    flex:1,
    justifyContent:'center',
    alignItems:'center',
    paddingTop:15,
    paddingBottom:30,
  },
  userImage : {
    borderRadius:50,
    marginBottom:10,
  },
  userName : {
    fontSize:20,
    fontWeight:'bold',
    color:'#fff'
  },
  userRole : {
    fontSize:16,
    color:'#fff'
  },

  transacContainer:{
    flex:1,
    flexDirection:'row',
    backgroundColor:'#00000099',
    paddingTop:20,
    paddingBottom:20,
  },
  transacSubContainer:{
    flex:1,
    borderRightWidth:1,
    borderRightColor:'#fff',
    justifyContent:'center',
    alignItems:'center',
    height:22,
  },
  transacHeading: {
    color:'#fff',
    fontSize:14,

  },
  transacCount: {
    color:'#fff',
    fontSize:18,
    fontWeight:'bold'
  }



});


export default connect(mapStateToProps)(UserDetails);