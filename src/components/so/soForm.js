import React, { Component } from 'react';
import { Text, View, KeyboardAvoidingView, Image, ScrollView } from 'react-native';
import { Button} from 'native-base';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import {connect} from 'react-redux';
import mapStateToProps from '../../store/mapStateToProps';
import mapDispatchToState from '../../store/action';
import { InputRN, DatePickerRN, SelectBoxRN } from '../formComponents/formElements1'
import axios from 'axios';
import LoaderScreen from '../common/loaderScreen';
import SimpleLoader from '../common/simpleLoader';
import AppServices from '../../services/appServices';
//import { showMessage, hideMessage } from "react-native-flash-message";
import firebase from 'firebase';


class SOForm extends Component{
  state = {
    loader : false,
    showForm : false,
    initialValues : {},
    formListData : []
  }

  soValues = this.props.navigation.getParam('data');

  _handleSubmit = (values) => {
    this.setState({loader : true});
    setTimeout(() => {
      values.user_name = this.props.globalVariables.userData.name;
      values.user_ref_id = this.props.globalVariables.userData.id;
      values.seen = false;
      values.so_number = this.soValues.so_number;
      values.insert_date = AppServices.dateTime('date');
      values.insert_time = AppServices.dateTime('time');
      values.item_abbr = this.soValues.item_abbr;
      values.variety = this.soValues.variety;
      values.origin = this.soValues.origin;
      values.lot_number = this.soValues.lot_number;
      values.buyer = this.soValues.buyer;
      values.broker = this.soValues.broker;
      values.file_reference = this.soValues.file_reference;
      values.packing = this.soValues.packing;
      values.id = this.soValues.id;

      if(this.props.navigation.getParam('edit')){
        //console.log(this.soValues.rn_ref_id);
        firebase.database().ref(this.soValues.rn_ref_id).set(values).then(() => {
          AppServices.showMsg('success','Success','Form has been updated successfully.');
          this.props.navigation.navigate("SOLogsMA");
          this.setState({loader : false});
        }).catch((error) => {
          this.setState({loader : false});
          AppServices.showMsg('danger','Error',"Interval Server Error,"+ error);
        });

      }else{

        firebase.database().ref('so/'+this.soValues.id).push(values).then(() => {
          AppServices.showMsg('success','Success','Form has been submitted successfully.');
          this.props.navigation.navigate("SOLogsWA");
          this.setState({loader:false});
        }).catch((error) => {
          this.setState({loader : false});
          AppServices.showMsg('danger','Error',"Interval Server Error,"+ error);
        });

      }//End if condition
    },2000);
  }//End function


  componentWillMount(){
    
    if(this.props.navigation.getParam('edit')){
      //console.warn(this.soValues);
      this.setState({initialValues:{
        so_delivery_date:this.soValues.so_delivery_date,
        truck_number:this.soValues.truck_number,
        number_of_bags:this.soValues.number_of_bags,
        deliveryFrom : this.soValues.deliveryFrom,
        lot_number_ref_id:this.soValues.truck_number,
        weight:this.soValues.weight,
        transporter_ref_id:this.soValues.transporter_ref_id,
        loader_ref_id:this.soValues.loader_ref_id,
      }})
    }else{
      this.setState({initialValues:{
        so_delivery_date:'',
        truck_number:'',
        number_of_bags:'',
        deliveryFrom : '',
        weight:'',
        transporter_ref_id:'',
        loader_ref_id:''        
      }})
    }//End if condition

    axios.get(this.props.globalVariables.domainPath+'?a=formList&id='+this.soValues.id+'&type=so').then((res) => {
      //console.warn(res.data);
      if(res.data.status){
        this.setState({formListData : res.data.data},()=>{this.setState({showForm : true});});
      }else{
        AppServices.showMsg('danger','Error',res.data.error);
        this.props.navigation.goBack();
      }//End if condition

    }).catch((error) => {
      AppServices.showMsg('danger','Error',"Interval Server Error,"+ error);
      this.props.navigation.goBack();
    })
  }//End componentWillMount

  render(){
    return(
      
        
        <View style={this.styles('container')}>
          {this.state.loader && <LoaderScreen styleType={2} text="Please wait..."/>}
          <View style={this.styles('imageContainer')}>
            <Image style={this.styles('bgImage')} source={require('../../../assets/images/bg-form-img.jpg')}/>
          </View>
          
          <View style={{...this.styles('content'),borderWidth:0}}>
            
            <View style={this.styles('backBtnContainer')}>
              <Button rounded style={this.styles('backBtn')} onPress={() => this.props.navigation.goBack()}>
                <MaterialCommunityIcons style={this.styles('backBtnIcon')} name="arrow-left"/>
              </Button>
            </View>

            <View style={this.styles('headingContainer')}>
              <Text style={{...this.styles('heading'),fontSize:30}}>SO # {this.soValues.so_number}</Text>
              <Text style={{...this.styles('heading'),fontSize:22}}>SO DELIVERY FORM</Text>
            </View>
            
            <ScrollView style={{borderWidth:0,elevation:10}}>
              <KeyboardAvoidingView behavior="padding" enabled>
                <View style={this.styles('formContainer')}>
                  {this.state.showForm ? 
                    <Formik
                      initialValues={this.state.initialValues}
                      onSubmit={this._handleSubmit}
                      validationSchema={Yup.object().shape({
                        so_delivery_date: Yup.string().required('Date is required field'),
                        truck_number: Yup.string().required('Truck number is a required field'),
                        number_of_bags: Yup.number().required('Number of bags is a required field'),
                        weight: Yup.string().required('Weight is a required field'),
                        transporter_ref_id: Yup.string().required('Transporter is a required field'),
                        loader_ref_id: Yup.string().required('Loader is a required field'),
                      })}
                      render={({values, handleSubmit, setFieldValue, errors, touched, setFieldTouched}) => (
                        <React.Fragment>
                          <DatePickerRN
                            label="Select Date"
                            placeholder="Please select weight receive date"
                            value={values.so_delivery_date}
                            onTouch={setFieldTouched}
                            onChange={setFieldValue}
                            name="so_delivery_date"
                            error={touched.so_delivery_date && errors.so_delivery_date}
                          />
                          <InputRN
                            label="Truck Number"
                            placeholder="Input truck number"
                            autoCapitalize="none"
                            value={values.truck_number}
                            onTouch={setFieldTouched}
                            onChange={setFieldValue}
                            name="truck_number"
                            error={touched.truck_number && errors.truck_number}
                          />
                          <InputRN
                            label="Number of Bags"
                            placeholder="Input lot number"
                            autoCapitalize="none"
                            value={values.number_of_bags}
                            onTouch={setFieldTouched}
                            onChange={setFieldValue}
                            name="number_of_bags"
                            error={touched.number_of_bags && errors.number_of_bags}
                          />
                          {
                            this.state.formListData.deliveryFrom &&
                            <SelectBoxRN
                              label="Delivery From"
                              placeholder="Select delivery from"
                              value={values.deliveryFrom}
                              onTouch={setFieldTouched}
                              onChange={setFieldValue}
                              name="deliveryFrom"
                              error={touched.deliveryFrom && errors.deliveryFrom}
                              search={false}
                              searchPlaceholder="Filter"
                              options={this.state.formListData.deliveryFrom}
                            />
                          }
                          <InputRN
                            label="Weight (kg)"
                            placeholder="Input weight in kg"
                            autoCapitalize="none"
                            value={values.weight}
                            onTouch={setFieldTouched}
                            onChange={setFieldValue}
                            name="weight"
                            error={touched.weight && errors.weight}
                          />
                          <SelectBoxRN
                            label="Transporter"
                            placeholder="Select transporter"
                            value={values.transporter_ref_id}
                            onTouch={setFieldTouched}
                            onChange={setFieldValue}
                            name="transporter_ref_id"
                            search={false}
                            searchPlaceholder="Filter"
                            error={touched.transporter_ref_id && errors.transporter_ref_id}
                            options={this.state.formListData.transporter}
                          />
                          <SelectBoxRN
                            label="Loader"
                            placeholder="Select loader"
                            value={values.loader_ref_id}
                            onTouch={setFieldTouched}
                            onChange={setFieldValue}
                            name="loader_ref_id"
                            search={false}
                            searchPlaceholder="Filter"
                            error={touched.loader_ref_id && errors.loader_ref_id}
                            options={this.state.formListData.loader}
                          />

                          <Button full onPress={handleSubmit} style={{marginTop: 10,backgroundColor: '#efb51a'}}>
                            <Text style={{color:'#fff'}}>Submit</Text>
                          </Button>

                        </React.Fragment>
                      )}
                    />
                    : 
                    <View style={{margin:-10,borderRadius:10}}>
                      <SimpleLoader customStyles={{padding:20,height:200,borderWidth:2,borderColor:'#fff'}} styleType={2} text="Loading form data..."/>
                    </View>
                  }
                </View>
              </KeyboardAvoidingView>
            </ScrollView>

          </View>
        </View>/** End container*/
      
    )//End return
  }//End render

  styles = (className) => {
    let dynamicColor = this.props.themeSchema.dynamicColor;
    let dynamicPadding = this.props.themeSchema.dynamicPadding;
    let dynamicStyles = {
        container:{
          backgroundColor:dynamicColor.screenBackground,
        },
        imageContainer:{
          position:'absolute',
          width:'100%',
          zIndex:0,
          top:0
        },
        bgImage:{
          width:'100%',
          height:250
        },
        content:{
          padding:15,
          paddingTop:0,
          paddingBottom:0,
          borderWidth:0,
          marginTop: dynamicPadding.screenTopBarPadding,
          marginBottom:200,
          zIndex:10,
        },
        headingContainer:{
          height:100,
          alignItems:'center',
          justifyContent:'center'
        },
        heading:{
          color:'#fff',
          fontSize:30,
          fontWeight:'bold',

          textShadowColor: '#000',
          textShadowOffset: {width: 1, height: 2},
          textShadowRadius: 10

        },
        backBtnContainer:{
          position:'absolute',
          left: dynamicPadding.screenContainerPadding,
          top: (dynamicPadding.screenTopBarPadding+3),
        },
        backBtn:{
          backgroundColor: dynamicColor.accentColor2,
          width:40,
          height:40,
          alitnItems:'center',
          justifyContent:'center',
          //elevation:10
        },
        backBtnIcon:{
          color:'#fff',
          fontSize:22,
          textShadowColor: '#000',
          textShadowOffset: {width: 0, height: 1},
          textShadowRadius: 5
        },
        formContainer:{
          backgroundColor:dynamicColor.formBackgroundColor,
          padding:10,
        },
        submitBtn:{
          margin:-10,
          marginTop: 15,
          backgroundColor: dynamicColor.formSubmitBtnBgColor
        },
        submitBtnText:{
          color: dynamicColor.formSubmitBtnTextColor
        }
    }
    return dynamicStyles[className];
  }//End style



}//End component

export default connect(mapStateToProps,mapDispatchToState)(SOForm);