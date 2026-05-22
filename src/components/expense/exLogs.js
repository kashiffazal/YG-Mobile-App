import React, {Component} from 'react';
import {StyleSheet, FlatList, Text, View, ScrollView, TouchableOpacity} from 'react-native';
import {SimpleLineIcons, Feather} from '@expo/vector-icons';
import {connect} from 'react-redux';
import mapStateToProps from '../../store/mapStateToProps';
import HeaderRN from '../common/header';
import LoaderScreen from '../common/loaderScreen';
import ModalRN from '../common/modal';
import AppServices from '../../services/appServices';
import EXFormPreview from '../expense/exFormPreview';
import firebase from 'firebase';

class EXLogs extends Component {
  state = { loader: false, listArr: [], listArrFilter: [], searchTerm: '' }


  componentWillMount() {
    this.setState({ loader: true });
    let mainRefIndex = "exp"
    firebase.database().ref(mainRefIndex).on('value', (data) => {
      data = AppServices.firebaseNestedObjectRefId(data,mainRefIndex);//Push ref id in every object (rn_ref_id)
      if(data.length < 1){
        AppServices.showMsg('info','Info',"No adjustment data found");
        this.props.navigation.goBack();
      }else{
        this.setState({ loader: false, listArr: data, listArrFilter: data });
      }//End if condition
    })//End firebase
  } //End componentDidMount

  render() {
    return (
      <View style={{backgroundColor: this.props.themeSchema.dynamicColor.screenBackground,height:'100%'}}>
        
        {this.state.loader ? <LoaderScreen styleType={3} text="Loading list, Please wait..."/> : 
        
        
          <React.Fragment>
            <HeaderRN title="Expense Log" back={() => this.props.navigation.goBack()}/>
            {/* <View style={{...this.styles('bgColorParallel'),zIndex:-1,height:200}}></View> */}
            <View style={this.styles('container')}>
              {/* <View style={this.styles('bgColorParallel')}></View> */}
              <FlatList
                data={this.state.listArr}
                renderItem={({item}) => (


                  <View style={styles.listContainer}>
                    <View style={styles.listIconContainer}>
                      <Feather style={this.styles('listIcon')} name="dollar-sign"/>
                    </View>
                    
                    <View style={styles.listContentContainer}>
                      <ModalRN title={`${item.dataType} # ${item.dataType === "Lot" ? item.lot_number.split('=>')[1] : item.po_number.split('=>')[1]} | Expense Details`}>
                        <View>
                          <Text numberOfLines={1} style={this.styles('listHeading')}>{item.dataType} # {item.dataType === "Lot" ? item.lot_number.split('=>')[1] : item.po_number.split('=>')[1] } </Text>
                          <Text style={this.styles('listContent')}>Entry Date: {item.insert_date}, {item.insert_time}</Text>
                        </View>
                        <View>
                          <EXFormPreview data={item}/>
                        </View>
                      </ModalRN>
                    </View>

                    <TouchableOpacity style={styles.listIconContainerEnd} onPress={() => this.props.navigation.navigate("EXForm",{edit : true, data : {dataType : item.dataType, lot_number: item.lot_number, po_number: item.po_number}})}>
                      <SimpleLineIcons style={this.styles('listIconEnd')} name="note"/>
                    </TouchableOpacity>
                  </View>
                  
                )}
              />
            </View>
          </React.Fragment>
        }
      </View>
    )//end return
  } //end render

  styles = (className) => {
    let dynamicColor = this.props.themeSchema.dynamicColor;
    let dynamicPadding = this.props.themeSchema.dynamicPadding;
    let dynamicStyles = {
      container: {
        margin: dynamicPadding.screenContainerPadding,
        //backgroundColor: dynamicColor.screenBackground,
        //marginTop:0,
        flex:1,
        borderWidth:0,
        //borderColor:dynamicColor.accentColor1,
        //borderRadius:5,
        elevation: 5,
        //position:'relative',
        //zIndex:100,\
        backgroundColor:'#fff'
      },
      // bgColorParallel:{
      //   width:'200%',
      //   position: 'absolute',
      //   backgroundColor: dynamicColor.accentColor1,
      //   //margin:-15,
      //   zIndex:-10,
      //   marginBottom:0,
      //   height:250,
      //   //right:(-dynamicPadding.screenContainerPadding-2),
      //   right:-dynamicPadding.screenContainerPadding,
      // },
      listIcon: {
        fontSize: 30,
        color: dynamicColor.iconColor
      },
      listHeading: {
        fontSize: 12,
        fontWeight: 'bold',
        color: dynamicColor.textBlackColor
      },
      listContent: {
        fontSize: 10,
        color: '#49484e',
        flexWrap: 'wrap'
      },
      listIconEnd: {
        fontSize: 22,
        color: dynamicColor.iconColor
      }
    }
    return dynamicStyles[className];
  } //End style

} //End class

const styles = StyleSheet.create({
  listContainer: {
    //position:'absolute',
    zIndex:1000,
    //borderWidth:1,
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eeeeee',
    paddingTop: 5,
    paddingBottom: 5,
    alignItems:'center',
    width:'98%',
    marginLeft:4,
    marginTop:7,
    //marginRight:10,
    //marginTop:50
  },
  listIconContainer: {
    //flex:1,
    //borderWidth:1,
    width: '15%',
    alignItems: 'center',
    justifyContent: 'center'
  },
  listContentContainer: {
    width: '70%',
    //paddingLeft:10
  },

  listIconContainerEnd: {
    //flex:1,
    //borderWidth:1,
    width: '15%',
    alignItems: 'center',
    justifyContent: 'center',

    borderLeftWidth:1,
    borderLeftColor: '#eeeeee',
    height:22,

  }
});

export default connect(mapStateToProps)(EXLogs);
