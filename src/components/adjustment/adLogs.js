import React, {Component} from 'react';
import {StyleSheet, FlatList, Text, View, ScrollView, TouchableOpacity} from 'react-native';
import {SimpleLineIcons} from '@expo/vector-icons';
import {connect} from 'react-redux';
import mapStateToProps from '../../store/mapStateToProps';
import HeaderRN from '../common/header';
import LoaderScreen from '../common/loaderScreen';
import ModalRN from '../common/modal';
import AppServices from '../../services/appServices';
import ADFormPreview from '../adjustment/adFormPreview';
import firebase from 'firebase';

class ADLogs extends Component {
  state = { loader: false, listArr: [], listArrFilter: [], searchTerm: '' }


  componentWillMount() {
    this.setState({ loader: true });
    let mainRefIndex = "ad"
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
            <HeaderRN title="Lot Adjustment Log" back={() => this.props.navigation.goBack()}/>
            {/* <View style={{...this.styles('bgColorParallel'),zIndex:-1,height:200}}></View> */}
            <View style={this.styles('container')}>
              {/* <View style={this.styles('bgColorParallel')}></View> */}
              <FlatList
                data={this.state.listArr}
                renderItem={({item}) => (


                  <View style={styles.listContainer}>
                    <View style={styles.listIconContainer}>
                      {item.increment !== "" && <SimpleLineIcons style={{...this.styles('listIcon'),color:'#63af29'}} name="plus"/>}
                      {item.decrement !== "" && <SimpleLineIcons style={{...this.styles('listIcon'),color:'#dc1b1b'}} name="minus"/>}
                    </View>
                    
                    <View style={styles.listContentContainer}>
                      <ModalRN title={`Lot # ${item.lot_number} | Adjustment Preview`}>
                        <View>
                          <Text numberOfLines={1} style={this.styles('listHeading')}>Lot # {item.lot_number} | {item.increment === "" ? "Decrement: "+item.decrement : "Increment: "+item.increment } (kg)</Text>
                          <Text numberOfLines={1} style={this.styles('listContent')}>Item: {item.item_abbr} | Variety: {item.variety} | Origin: {item.origin}</Text>
                          <Text style={this.styles('listContent')}>Entry Date: {item.insert_date}, {item.insert_time} | GD: {item.gd_abbr}</Text>
                        </View>
                        <View>
                          <ADFormPreview data={item}/>
                        </View>
                      </ModalRN>
                    </View>

                    <TouchableOpacity style={styles.listIconContainerEnd} onPress={() => this.props.navigation.navigate("ADForm",{data:item, edit: true})}>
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

export default connect(mapStateToProps)(ADLogs);
