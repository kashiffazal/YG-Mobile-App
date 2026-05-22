import React, {Component} from 'react';
import { StyleSheet, FlatList, Text, View, ScrollView, TouchableOpacity } from 'react-native';
import { SearchBar } from 'react-native-elements';
import { SimpleLineIcons } from '@expo/vector-icons';
import { connect } from 'react-redux';
import mapStateToProps from '../../store/mapStateToProps';
import HeaderRN from '../common/header';
import LoaderScreen from '../common/loaderScreen';
import ModalRN from '../common/modal';
import AppServices from '../../services/appServices';
import SOFormPreviewMA from './soFormPreviewMA';
//import SearchInput, { createFilter } from 'react-native-search-filter';
import firebase from 'firebase';

class SOLogsMA extends Component {
  consgructor() {
    this.state = { loader: false, listArr: [], listArrFilter: [], searchTerm: '' }
  }

  componentWillMount() {
    this.setState({ loader: true });
    let mainRefIndex = "so"
    firebase.database().ref(mainRefIndex).on('value', (data) => {
      data = AppServices.firebaseNestedObjectRefId(data,mainRefIndex);//Push ref id in every object (rn_ref_id)
      if(data.length < 1){
        AppServices.showMsg('info','Info',"No SO record found");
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
            <HeaderRN title="SO Delivery Log" back={() => this.props.navigation.goBack()}/>
            <View style={this.styles('container')}>

            <SearchBar
                placeholder="Filter..."
                lightTheme
                onChangeText={text => this.setState({ listArr: AppServices.filterArray(text,this.state.listArrFilter,['item_abbr','so_number','so_delivery_date','truck_number']), searchTerm: text })}
                autoCorrect={false}
                value={this.state.searchTerm}
                inputStyle={{fontSize:12}}
                inputContainerStyle={{height:32,backgroundColor:'#fff'}}
                containerStyle={{backgroundColor:'#e5e5e5'}}
              />

              <FlatList
                data={this.state.listArr}
                renderItem={({item}) => (
                  <View style={styles.listContainer}>
                    <View style={styles.listIconContainer}>
                      <SimpleLineIcons style={this.styles('listIcon')} name="arrow-up-circle"/>
                    </View>

                    <View style={styles.listContentContainer}>
                      <ModalRN title={`SO # ${item.so_number} | Delivery Details `}>
                        <View>
                          <Text numberOfLines={1} style={this.styles('listHeading')}>SO # {item.so_number} | WT: {item.weight}(kg)</Text>
                          <Text numberOfLines={1} style={this.styles('listContent')}>Delivery Date: {item.so_delivery_date} | Truck No: {item.truck_number}</Text>
                          <Text style={this.styles('listContent')}>Entry Date: {item.insert_date}, {item.insert_time}</Text>
                        </View>
                        <View>
                          <SOFormPreviewMA data={item}/>
                        </View>
                      </ModalRN>
                    </View>

                    <TouchableOpacity style={styles.listIconContainerEnd} onPress={() => this.props.navigation.navigate("SOForm",{ data:item, edit: true})}>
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
        flex:1,
        borderWidth:0,
        elevation: 5,
        backgroundColor:'#fff'
      },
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
    zIndex:1000,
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
  },
  listIconContainer: {
    width: '15%',
    alignItems: 'center',
    justifyContent: 'center'
  },
  listContentContainer: {
    width: '70%',
  },

  listIconContainerEnd: {
    width: '15%',
    alignItems: 'center',
    justifyContent: 'center',
    borderLeftWidth:1,
    borderLeftColor: '#eeeeee',
    height:22,
  }
});

export default connect(mapStateToProps)(SOLogsMA);
