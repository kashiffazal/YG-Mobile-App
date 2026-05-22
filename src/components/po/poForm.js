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


class POForm extends Component{
  state = {
    loader : false,
    showForm : false,
    initialValues : {},
    initialValuesRequired : {},
    formListData : []
  }
  
  poValues = this.props.navigation.getParam('data');

  _handleSubmit = (values) => {
    this.setState({loader : true});
    setTimeout(() => {
      //return false;
      values.user_ref_id = this.props.globalVariables.userData.id;
      values.user_name = this.props.globalVariables.userData.name;
      values.seen = false;
      
      values.insert_date = AppServices.dateTime('date');
      values.insert_time = AppServices.dateTime('time');
      values.item_abbr = this.poValues.item_abbr;
      values.variety = (this.poValues.variety ? this.poValues.variety : '-');
      values.origin = this.poValues.origin;
      values.id = this.poValues.id;    
      values.po_number = this.poValues.po_number;
      
      let redirectToWA = null;
      let redirectToMA = null;
      if(this.props.navigation.getParam('soRef')){
        values.so_number = this.poValues.so_number;
        values.po_ref_id = this.poValues.po_ref_id;
        values.deliveryFrom = this.poValues.deliveryFrom_ref_id_po;
        redirectToWA = "SOLogsWA";
        redirectToMA = "SOLogsMA";
      }else{
        redirectToWA = "POLogsWA";
        redirectToMA = "POLogsMA";
      }//End if condition

      if(this.props.navigation.getParam('edit')){

        firebase.database().ref(this.poValues.rn_ref_id).set(values).then(() => {
          AppServices.showMsg('success','Success','Form has been updated successfully.');
          this.props.navigation.navigate(redirectToMA);
          this.setState({loader : false});
        }).catch((error) => {
          this.setState({loader : false});
          AppServices.showMsg('danger','Error',"Interval Server Error,"+ error);
        });

      }else{

        firebase.database().ref('po/'+this.poValues.id).push(values).then(() => {
          AppServices.showMsg('success','Success','Form has been submitted successfully.');
          this.props.navigation.navigate(redirectToWA);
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
      //console.warn(this.poValues);
      this.setState({initialValues:{
        po_receive_date:this.poValues.po_receive_date,
        truck_number:this.poValues.truck_number,
        number_of_bags:this.poValues.number_of_bags,
        deliveryFrom : this.poValues.deliveryFrom,
        weight:this.poValues.weight,
        packing_ref_id:this.poValues.packing_ref_id,
        godown_ref_id:this.poValues.godown_ref_id,
        lot_number:this.poValues.lot_number,
        transporter_ref_id:this.poValues.transporter_ref_id,
        loader_ref_id:this.poValues.loader_ref_id,
      }})
    }else{
      this.setState({initialValues:{
        po_receive_date:'',
        truck_number:'',
        number_of_bags:'',
        weight:'',
        deliveryFrom:'',
        packing_ref_id:'',
        godown_ref_id:'',
        lot_number:'',
        transporter_ref_id:'',
        loader_ref_id:'',
      }})
      
      this.setState({initialValuesRequired : {
        po_receive_date: Yup.string().required('Date is a required field'),
        truck_number: Yup.string().required('Truck number is a required field'),
        number_of_bags: Yup.number().required('Number of bags is a required field'),
        weight: Yup.number().required('Weight is a required field'),
        packing_ref_id: Yup.string().required('Packing is a required field'),
        godown_ref_id: Yup.string().required('Godown is a required field'),
        lot_number: Yup.string().required('Lot number is a required field'),
        transporter_ref_id: Yup.string().required('Transporter is a required field'),
        loader_ref_id: Yup.string().required('Loader is a required field'),
      }});
    }//End if condition



    axios.get(this.props.globalVariables.domainPath+'?a=formList&id='+this.poValues.id+'&type=po').then((res) => {
      if(res.data.status){
        
        if(this.props.navigation.getParam('edit')){
          this.setState({formListData : res.data.data},()=>{this.setState({showForm : true});});
        }else{
          firebase.database().ref('po/'+this.poValues.id).on('value',(data)=>{
            res.data.data.deliveryFrom = AppServices.removeDeliveryFromSubmitted(data,res.data.data.deliveryFrom);
            //console.warn(res.data.data.deliveryFrom);
            this.setState({formListData : res.data.data},()=>{this.setState({showForm : true});});
          })//End foreach
        }//End if condition

      }else{
        AppServices.showMsg('danger','Error',res.data.error);
        this.props.navigation.goBack();
      }//End if condition
    }).catch((error) => {
      AppServices.showMsg('danger','Error',"Interval Server Error,"+ error);
      this.props.navigation.goBack();
    });


  }//End componentWillMount



  //this.props.navigation.getParam('data')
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
              <Text style={{...this.styles('heading'),fontSize:30}}>PO # {this.poValues.po_number}</Text>
              <Text style={{...this.styles('heading'),fontSize:22}}>PO RECEIVE FORM</Text>
            </View>
            
            <ScrollView style={{borderWidth:0,elevation:10}}>
              <KeyboardAvoidingView behavior="padding" enabled>
                <View style={this.styles('formContainer')}>
                  {this.state.showForm ? 
                    <Formik
                      initialValues={this.state.initialValues}
                      onSubmit={this._handleSubmit}
                      validationSchema={Yup.object().shape(this.state.initialValuesRequired)}
                      render={({values, handleSubmit, setFieldValue, errors, touched, setFieldTouched}) => (
                        <React.Fragment>
                          <DatePickerRN
                            label="Select Date"
                            placeholder="Please select weight receive date"
                            value={values.po_receive_date}
                            onTouch={setFieldTouched}
                            onChange={setFieldValue}
                            name="po_receive_date"
                            error={touched.po_receive_date && errors.po_receive_date}
                          />
                          <InputRN
                            label="Truck No."
                            placeholder="Input truck number"
                            autoCapitalize="none"
                            value={values.truck_number}
                            onTouch={setFieldTouched}
                            onChange={setFieldValue}
                            name="truck_number"
                            error={touched.truck_number && errors.truck_number}
                          />
                          <InputRN
                            label="Number Of Bags"
                            placeholder="Input truck number"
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
                            label="Packing"
                            placeholder="Select lot packing"
                            value={values.packing_ref_id}
                            onTouch={setFieldTouched}
                            onChange={setFieldValue}
                            name="packing_ref_id"
                            error={touched.packing_ref_id && errors.packing_ref_id}
                            search={false}
                            searchPlaceholder="Filter"
                            options={this.state.formListData.packing}
                          />
                          <SelectBoxRN
                            label="Godown"
                            placeholder="Select godown"
                            value={values.godown_ref_id}
                            onTouch={setFieldTouched}
                            onChange={setFieldValue}
                            name="godown_ref_id"
                            error={touched.godown_ref_id && errors.godown_ref_id}
                            search={false}
                            searchPlaceholder="Filter"
                            options={this.state.formListData.godown}
                          />
                          <InputRN
                            label="Lot Number"
                            placeholder="Input lot number"
                            autoCapitalize="none"
                            value={values.lot_number}
                            onTouch={setFieldTouched}
                            onChange={setFieldValue}
                            name="lot_number"
                            error={touched.lot_number && errors.lot_number}
                          />
                          <SelectBoxRN
                            label="Transporter"
                            placeholder="Select transporter"
                            value={values.transporter_ref_id}
                            onTouch={setFieldTouched}
                            onChange={setFieldValue}
                            name="transporter_ref_id"
                            error={touched.transporter_ref_id && errors.transporter_ref_id}
                            search={false}
                            searchPlaceholder="Filter"
                            options={this.state.formListData.transporter}
                          />
                          <SelectBoxRN
                            label="Loader"
                            placeholder="Select loader"
                            value={values.loader_ref_id}
                            onTouch={setFieldTouched}
                            onChange={setFieldValue}
                            name="loader_ref_id"
                            error={touched.loader_ref_id && errors.loader_ref_id}
                            search={false}
                            searchPlaceholder="Filter"
                            options={this.state.formListData.loader}
                          />

                          <Button full onPress={handleSubmit} style={this.styles('submitBtn')}>
                            <Text style={this.styles('submitBtnText')}>Submit</Text>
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

export default connect(mapStateToProps,mapDispatchToState)(POForm);