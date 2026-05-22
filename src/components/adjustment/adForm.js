import React, { Component } from 'react';
import { Text, View, KeyboardAvoidingView, Image, ScrollView } from 'react-native';
import { Button} from 'native-base';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import {connect} from 'react-redux';
import mapStateToProps from '../../store/mapStateToProps';
import mapDispatchToState from '../../store/action';
import { InputRN, SelectBoxRN } from '../formComponents/formElements1'
import axios from 'axios';
import LoaderScreen from '../common/loaderScreen';
import SimpleLoader from '../common/simpleLoader';
import AppServices from '../../services/appServices';
//import { showMessage, hideMessage } from "react-native-flash-message";
import firebase from 'firebase';


class ADForm extends Component{
  state = {
    loader : false,
    showForm : false,
    formListData : []
  }

  adValues = this.props.navigation.getParam('data');

  _handleSubmit = (values) => {
    this.setState({loader : true});

    setTimeout(() => {
      //Getting specifiv lot details for tempurary save data in firebase
      let lotDetails = null;
      let lotData = this.state.formListData;
      for(var i=0;i < lotData.length;i++){
        if(values.lot_number_ref_id == lotData[i]['id']){lotDetails = lotData[i];}//End if condition
      }//End foreach
    
      //console.warn(lotDetails.item_details.item_abbr);
      //return false;
      values.user_name = this.props.globalVariables.userData.name;
      values.user_ref_id = this.props.globalVariables.userData.id;
      values.seen = false;
      values.ad = true;
      values.insert_date = AppServices.dateTime('date');
      values.insert_time = AppServices.dateTime('time');
      values.item_abbr = lotDetails.item_details.item_abbr;
      values.variety = lotDetails.item_details.variety;
      values.origin = lotDetails.item_details.origin;
      values.lot_number = lotDetails.exactLot;
      values.godown_ref_id = lotDetails.gd_id;
      values.variety_ref_id = lotDetails.item_details.variety_ref_id;
      values.godown_name = lotDetails.godown_name;
      values.gd_abbr = lotDetails.gd_abbr;
      //console.warn(values);
      //return false;
      
      if(this.props.navigation.getParam('edit')){
        firebase.database().ref(this.adValues.rn_ref_id).set(values).then(() => {
          AppServices.showMsg('success','Success','Form has been updated successfully.');
          this.props.navigation.goBack();
          this.setState({loader : false});
        }).catch((error) => {
          this.setState({loader : false});
          AppServices.showMsg('danger','Error',"Interval Server Error,"+ error);
        });
      }else{
        firebase.database().ref('ad/'+lotDetails.id).push(values).then(() => {
          AppServices.showMsg('success','Success','Form has been submitted successfully.');
          this.props.navigation.goBack();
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
      
      this.setState({initialValues:{
        lot_number_ref_id:this.adValues.lot_number_ref_id,
        increment:this.adValues.increment,
        decrement:this.adValues.decrement,
      }})

    }else{
      
      this.setState({initialValues:{
        lot_number_ref_id:'',
        increment:'',
        decrement:'',
      }})
      
    }//End if condition

    axios.get(this.props.globalVariables.domainPath+'?a=lotList').then((res) => {
      //console.warn(res.data);
      if(res.data.status === 'true'){
        this.setState({formListData : res.data.data},()=>{
          this.setState({showForm : true});
        });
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
              <Text style={{...this.styles('heading'),fontSize:30}}>FORM</Text>
              <Text style={{...this.styles('heading'),fontSize:25}}>Weight Adjustment</Text>
            </View>
            
            <ScrollView style={{borderWidth:0,elevation:10}}>
              <KeyboardAvoidingView behavior="padding" enabled>
                <View style={this.styles('formContainer')}>
                  {this.state.showForm ? 
                    <Formik
                      initialValues={this.state.initialValues}
                      onSubmit={this._handleSubmit}
                      validationSchema={Yup.object().shape({
                        lot_number_ref_id: Yup.string().required('Please provide lot number'),
                        increment: Yup.number(),
                        decrement: Yup.number(),
                      })}
                      render={({values, handleSubmit, setFieldValue, errors, touched, setFieldTouched}) => (
                        <React.Fragment>
                          <SelectBoxRN
                            label="Lot Number"
                            placeholder="Input lot number"
                            value={values.lot_number_ref_id}
                            onTouch={setFieldTouched}
                            onChange={setFieldValue}
                            name="lot_number_ref_id"
                            error={touched.item_ref_id && errors.item_ref_id}
                            search={false}
                            searchPlaceholder="Filter"
                            error={touched.lot_number_ref_id && errors.lot_number_ref_id}
                            options={this.state.formListData}
                          />
                          <InputRN
                            label="Increment (+)"
                            placeholder="Weight Increment"
                            autoCapitalize="none"
                            value={values.increment}
                            onTouch={setFieldTouched}
                            onChange={setFieldValue}
                            name="increment"
                            error={touched.increment && errors.increment}
                          />
                          <InputRN
                            label="Decrement (-)"
                            placeholder="Weight Decrement"
                            autoCapitalize="none"
                            value={values.decrement}
                            onTouch={setFieldTouched}
                            onChange={setFieldValue}
                            name="decrement"
                            error={touched.decrement && errors.decrement}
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
          height:'100%'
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

export default connect(mapStateToProps,mapDispatchToState)(ADForm);