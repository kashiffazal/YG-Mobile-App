import React, { Component } from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { MaterialIcons, SimpleLineIcons } from '@expo/vector-icons';
import { MaterialIndicator } from 'react-native-indicators';
import { connect } from 'react-redux';
import mapStateToProps from '../../store/mapStateToProps';

class SpecificTransactionHistory extends Component {
  render() {
    return (
      <View>


        <View style={styles.reportContainer}>
          <View style={styles.reportHeaderContainer}>
            <View style={styles.reportHeaderIconContainer}><SimpleLineIcons style={this.styles('reportHeaderIcon')} name="arrow-down-circle" /></View>
            <View style={styles.reportHeaderTextContainer}>
              <Text style={styles.reportHeaderText}>Purchase Order</Text>
              <Text style={styles.reportHeaderContent}>Total transactions for received weight with approve and unapproved status.</Text>
            </View>
          </View>
          <View style={styles.historyFooterContainer}>
            <View style={styles.historyFooterContent}>
              <Text style={styles.historyFooterHeading}>Total Pending PO</Text>
              <Text style={styles.historyFooterText}>{this.props.globalVariables.countData.po.pending < 10 ? '0'+this.props.globalVariables.countData.po.pending : this.props.globalVariables.countData.po.pending}</Text>
            </View>
            <View style={{...styles.historyFooterContent,borderRightWidth:0}}>
              <Text style={styles.historyFooterHeading}>Queue PO</Text>
              {
                !this.props.globalVariables.firebaseDashboardLoader ? 
                <Text style={styles.historyFooterText}>{this.props.globalVariables.poCount < 10 ? '0'+this.props.globalVariables.poCount : this.props.globalVariables.poCount}</Text> : 
                <MaterialIndicator size={15} style={{marginTop:12,marginBottom:12}} color={this.props.themeSchema.dynamicColor.iconColor}/>
              }
            </View>
            {/* <View style={styles.historyFooterContent}>
              <Text style={styles.historyFooterHeading}>Unapproved</Text>
              <Text style={styles.historyFooterText}></Text>
            </View> */}
          </View>
        </View>

        <View style={styles.reportContainer}>
          <View style={styles.reportHeaderContainer}>
            <View style={styles.reportHeaderIconContainer}><SimpleLineIcons style={this.styles('reportHeaderIcon')} name="arrow-up-circle" /></View>
            <View style={styles.reportHeaderTextContainer}>
              <Text style={styles.reportHeaderText}>Sale Order</Text>
              <Text style={styles.reportHeaderContent}>Total transactions for delivered weight with approve and unapproved status.</Text>
            </View>
          </View>
          <View style={styles.historyFooterContainer}>
            <View style={styles.historyFooterContent}>
              <Text style={styles.historyFooterHeading}>Total Pending SO</Text>
              <Text style={styles.historyFooterText}>{this.props.globalVariables.countData.so.pending < 10 ? '0'+this.props.globalVariables.countData.so.pending : this.props.globalVariables.countData.so.pending}</Text>
            </View>
            <View style={{...styles.historyFooterContent,borderRightWidth:0}}>
              <Text style={styles.historyFooterHeading}>Queue SO</Text>
              {
                !this.props.globalVariables.firebaseDashboardLoader ? 
                <Text style={styles.historyFooterText}>{this.props.globalVariables.soCount < 10 ? '0'+this.props.globalVariables.soCount : this.props.globalVariables.soCount}</Text> : 
                <MaterialIndicator size={15} style={{marginTop:12,marginBottom:12}} color={this.props.themeSchema.dynamicColor.iconColor}/>
              }
            </View>
            {/* <View style={styles.historyFooterContent}>
              <Text style={styles.historyFooterHeading}>Unapproved</Text>
              <Text style={styles.historyFooterText}></Text>
            </View> */}
          </View>
        </View>

        <View style={styles.reportContainer}>
          <View style={styles.reportHeaderContainer}>
            <View style={styles.reportHeaderIconContainer}><MaterialIcons style={this.styles('reportHeaderIcon')} name="attach-money" /></View>
            <View style={styles.reportHeaderTextContainer}>
              <Text style={styles.reportHeaderText}>Expenses</Text>
              <Text style={styles.reportHeaderContent}>Total transactions for expenses with approve and unapproved status.</Text>
            </View>
          </View>
          <View style={styles.historyFooterContainer}>
            <View style={styles.historyFooterContent}>
              <Text style={styles.historyFooterHeading}>-</Text>
              <Text style={styles.historyFooterText}></Text>
            </View>
            <View style={{...styles.historyFooterContent,borderRightWidth:0}}>
              <Text style={styles.historyFooterHeading}>Queue Expenses</Text>
              {
                !this.props.globalVariables.firebaseDashboardLoader ? 
                <Text style={styles.historyFooterText}>{this.props.globalVariables.exCount < 10 ? '0'+this.props.globalVariables.exCount : this.props.globalVariables.exCount}</Text> : 
                <MaterialIndicator size={15} style={{marginTop:12,marginBottom:12}} color={this.props.themeSchema.dynamicColor.iconColor}/>
              }
            </View>
            {/* <View style={styles.historyFooterContent}>
              <Text style={styles.historyFooterHeading}>Unapproved</Text>
              <Text style={styles.historyFooterText}>{this.props.globalVariables.countData.ad.unapprove}</Text>
            </View> */}
          </View>
        </View>

        <View style={styles.reportContainer}>
          <View style={styles.reportHeaderContainer}>
            <View style={styles.reportHeaderIconContainer}><MaterialIcons style={this.styles('reportHeaderIcon')} name="compare-arrows" /></View>
            <View style={styles.reportHeaderTextContainer}>
              <Text style={styles.reportHeaderText}>Adjustment</Text>
              <Text style={styles.reportHeaderContent}>Total transactions for adjustment weight with approve and unapproved status.</Text>
            </View>
          </View>
          <View style={styles.historyFooterContainer}>
            <View style={styles.historyFooterContent}>
              <Text style={styles.historyFooterHeading}>-</Text>
              <Text style={styles.historyFooterText}></Text>
            </View>
            <View style={{...styles.historyFooterContent,borderRightWidth:0}}>
              <Text style={styles.historyFooterHeading}>Queue Adjustment</Text>
              {
                !this.props.globalVariables.firebaseDashboardLoader ? 
                <Text style={styles.historyFooterText}>{this.props.globalVariables.adCount < 10 ? '0'+this.props.globalVariables.adCount : this.props.globalVariables.adCount}</Text> : 
                <MaterialIndicator size={15} style={{marginTop:12,marginBottom:12}} color={this.props.themeSchema.dynamicColor.iconColor}/>
              }
            </View>
            {/* <View style={styles.historyFooterContent}>
              <Text style={styles.historyFooterHeading}>Unapproved</Text>
              <Text style={styles.historyFooterText}>{this.props.globalVariables.countData.ad.unapprove}</Text>
            </View> */}
          </View>
        </View>



      </View>
    )//end return
  }//end render

  styles = (className) => {
    let dynamicColor = this.props.themeSchema.dynamicColor;
    let dynamicStyles = {
      reportHeaderIcon: {
        fontSize: 50,
        color: dynamicColor.iconColor,
        margin: -5,
      },
    }
    return dynamicStyles[className];
  }//End style


}//end class

const styles = StyleSheet.create({
  reportContainer: {
    backgroundColor: '#fff',
    elevation: 10,
    borderRadius: 5,
    marginTop: 15,
  },
  reportHeaderContainer: {
    padding: 20,
    flex: 1,
    flexDirection: 'row'
  },
  reportHeaderIconContainer: {
    width: '20%',
  },
  reportHeaderTextContainer: {
    justifyContent: 'center',
    //borderWidth:1,
    width: '80%',
  },
  reportHeaderText: {
    color: '#49484e',
    fontWeight: 'bold'
  },
  reportHeaderContent: {
    fontSize: 14,
    color: '#a1a1a1'
  },
  historyFooterContainer: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#f9f9fc',
    padding: 20,
    paddingTop: 10,
    paddingBottom: 10,
    borderTopWidth: 1,
    borderTopColor: '#afafaf'
  },
  historyFooterContent: {
    flex: 1,
    alignItems:'center',
    justifyContent:'center',
    borderRightWidth:1,
    borderRightColor:'#afafaf',
    height:20,
    marginTop:8,
    marginBottom:8
  },
  historyFooterHeading: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#a1a1a1',
  },
  historyFooterText: {
    fontSize: 18,
    color: '#49484e',
    fontWeight: 'bold',
  },


});




export default connect(mapStateToProps)(SpecificTransactionHistory);
