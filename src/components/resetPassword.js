import React, { Component } from 'react';
import { Text, View, KeyboardAvoidingView, Image, ScrollView, AsyncStorage  } from 'react-native';
import { StackActions, NavigationActions } from 'react-navigation';
import { Button} from 'native-base';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { Entypo } from '@expo/vector-icons';
import {connect} from 'react-redux';
import mapStateToProps from '../store/mapStateToProps';

import { InputRN } from './formComponents/formElements1'
import axios from 'axios';
import LoaderScreen from './common/loaderScreen';
import AppServices from '../services/appServices';
//import { showMessage, hideMessage } from "react-native-flash-message";



class ResetPassword extends Component{
  static navigationOptions = {drawerLabel: 'Reset Password'}
  state = {
    loader : false,
  }

  _handleSubmit = (values) => {
    this.setState({loader : true});
    values.user_ref_id = this.props.globalVariables.userData.id;
    axios.post(this.props.globalVariables.domainPath+'?a=resetPassword',values).then((res) => {
      console.warn(res.data);
      this.setState({loader : false});
      if(res.data.status){
        AppServices.showMsg('success','Success','Password has been reset successfully, please login again');
        AsyncStorage.removeItem("loginStatus");
        
        //Reset back history navigator
        this.props.navigation.dispatch(StackActions.reset({
          index: 0,
          actions: [NavigationActions.navigate({ routeName: 'Login' })],
        }));

      }else{
        AppServices.showMsg('warning','Error',res.data.error);
      }//End if condition
      
    }).catch((error) => {
      this.setState({loader : false});
      AppServices.showMsg('danger','Error',this.props.globalVariables.apiServerError+error);
    });
  }//End function

  render(){
    return(
      
        
        <View style={this.styles('container')}>
          {this.state.loader && <LoaderScreen styleType={2} text="Please wait..."/>}
          <View style={this.styles('imageContainer')}>
            <Image style={this.styles('bgImage')} source={require('../../assets/images/bg-form-img.jpg')}/>
          </View>
          
          <View style={{...this.styles('content'),borderWidth:0}}>
            
            <View style={this.styles('backBtnContainer')}>
              <Button rounded style={this.styles('backBtn')} onPress={() => this.props.navigation.openDrawer()}>
                <Entypo style={this.styles('backBtnIcon')} name="menu"/>
              </Button>
            </View>

            <View style={this.styles('headingContainer')}>
              <Text style={{...this.styles('heading'),fontSize:30}}>RESET</Text>
              <Text style={{...this.styles('heading'),fontSize:25}}>PASSWORD</Text>
            </View>
            
            <ScrollView style={{borderWidth:0,elevation:10}}>
              <KeyboardAvoidingView behavior="padding" enabled>
                <View style={this.styles('formContainer')}>
                  <Formik
                    initialValues={{
                      currentPassword:'',
                      newPassword:'',
                      confirmPassword:'',
                    }}
                    onSubmit={this._handleSubmit}
                    validationSchema={Yup.object().shape({
                      currentPassword: Yup.string().required('Please provide your current password'),
                      newPassword: Yup.string().required('Please add your new password'),
                      confirmPassword: Yup.string().oneOf([Yup.ref('newPassword',null)],'Confirm password must matched Password').required('Please confirm your new password'),
                    })}
                    render={({values, handleSubmit, setFieldValue, errors, touched, setFieldTouched}) => (
                      <React.Fragment>
                        <InputRN
                          label="Current Password"
                          placeholder="Your current password"
                          autoCapitalize="none"
                          value={values.currentPassword}
                          onTouch={setFieldTouched}
                          onChange={setFieldValue}
                          name="currentPassword"
                          error={touched.currentPassword && errors.currentPassword}
                          secureTextEntry
                        />
                        <InputRN
                          label="New Password"
                          placeholder="Your new password"
                          autoCapitalize="none"
                          value={values.newPassword}
                          onTouch={setFieldTouched}
                          onChange={setFieldValue}
                          name="newPassword"
                          error={touched.newPassword && errors.newPassword}
                          secureTextEntry
                        />
                        <InputRN
                          label="Confirm Password"
                          placeholder="Confirm your password"
                          autoCapitalize="none"
                          value={values.confirmPassword}
                          onTouch={setFieldTouched}
                          onChange={setFieldValue}
                          name="confirmPassword"
                          error={touched.confirmPassword && errors.confirmPassword}
                          secureTextEntry
                        />
                        <Button full onPress={handleSubmit} style={{marginTop: 10,backgroundColor: '#efb51a'}}>
                          <Text style={{color:'#fff'}}>Submit</Text>
                        </Button>

                      </React.Fragment>
                    )}
                  />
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

export default connect(mapStateToProps)(ResetPassword);