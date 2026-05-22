import React, { Component } from "react";
import {  StyleSheet, View, Image, KeyboardAvoidingView, AsyncStorage  } from "react-native";
import { StackActions, NavigationActions } from 'react-navigation';
import { Button, Text } from 'native-base';
import { Formik } from 'formik';
import * as Yup from 'yup';
import axios from 'axios';
import {connect} from 'react-redux';
import mapStateToProps from '../store/mapStateToProps';
import mapDispatchToState from '../store/action';
//import BgVideo from '../../../assets/videos/loginBg.mp4';
import LoaderScreen from './common/loaderScreen';
import AppServices from '../services/appServices';
import { InputRN } from "./formComponents/formElements2";


class Login extends Component {
  //Hide screem header
  //static navigationOptions = {header: null}
  constructor(props){
    super(props);
    this.state = {
      loginStatus: true,
      loginLoader:false,

    }
  }//End constructor
  

  _redirectToDashboard = () => {
    //this.props.navigation.navigate('Dashboard');
    //Reset back history navigator
    this.props.navigation.dispatch(StackActions.reset({
      index: 0,
      actions: [NavigationActions.navigate({ routeName: 'Dashboard' })],
    }));
  }//End function


  _handleSubmit = (values) => {
    this.setState({loginLoader: true});
    axios.post(this.props.globalVariables.domainPath+'?a=login',values).then(res => {
      //console.log(res.data);
      this.setState({loginLoader: false});
      if(res.data.status){
        //console.warn(res.data.status);
        AsyncStorage.setItem('loginStatus','true');
        AsyncStorage.setItem('userData',JSON.stringify(res.data.userData));
        this.props.changeStateToReducer('userData',res.data.userData);
        this._redirectToDashboard();
      }else{
        AppServices.showMsg('warning','Error',res.data.error);
      }//End if condtion
    }).catch(error => {
      //console.log(error);
      this.setState({loginLoader: false});
      AppServices.showMsg('danger','Error',this.props.globalVariables.apiServerError+error);
    })//End asios post
  }//End function


  componentWillMount(){
      //if loginStatus is true then redirect to 'Dashboard' otherwise show logi  form
      AsyncStorage.getItem('loginStatus').then((value) => {
        //alert(value);
        if(value){
          this.setState({'loginStatus' : true},(()=>{
            AsyncStorage.getItem('userData').then((userValues) => {
              this.props.changeStateToReducer('userData',JSON.parse(userValues));
              this._redirectToDashboard();
            })
          }));
        }else{
          this.setState({'loginStatus' : false});
        }//End if condition
      });
  }//end function



  render() {
    return (
      <KeyboardAvoidingView style={styles.container} behavior="padding" enabled>
        {
          this.state.loginStatus ? <LoaderScreen styleType={1} text="Please wait..."/> : 
          <React.Fragment>
            {/*<Expo.Video source={BgVideo} rate={1.0} volume={1.0} isMuted={false} resizeMode="cover" shouldPlay isLooping style={styles.absoluteFill}/>*/}

            <View style={styles.logoContainer}>
              <Image style={styles.logoBgImage} source={require('../../assets/images/logoBackgroundImage.jpg')}/>
              <Image source={require('../../assets/images/logo.png')} style={{position:'relative',top:0,width:170, height:46}}/>
            </View>

            <View style={styles.formContainer}>
              <View style={styles.form}>
                <Text style={styles.headerText}>Login</Text>

                <Formik
                  initialValues={{userName:'',password:''}}
                  onSubmit={this._handleSubmit}
                  validationSchema={Yup.object().shape({
                    userName: Yup.string().email("Username must be a valid email").required("Username is a required field"),
                    password: Yup.string().required("Password is a required field")
                  })}
                  render={({values, handleSubmit, setFieldValue, errors, touched, setFieldTouched}) => (
                    <React.Fragment>
                      <InputRN
                        styleType={1}
                        placeholder="Username"
                        autoCapitalize="none"
                        value={values.userName}
                        onTouch={setFieldTouched}
                        onChange={setFieldValue}
                        name="userName"
                        error={touched.userName && errors.userName}
                      />
                    <InputRN
                        styleType={1}
                        placeholder="Password"
                        autoCapitalize="none"
                        value={values.password}
                        onTouch={setFieldTouched}
                        onChange={setFieldValue}
                        name="password"
                        error={touched.password && errors.password}
                        secureTextEntry
                      />
                      
                      <Button block onPress={handleSubmit} style={{borderBottomLeftRadius:10,borderBottomRightRadius:10,marginTop: 15,marginBottom: 0,width:'100%', alignSelf: 'center', backgroundColor: '#efb51a'}}>
                        <Text>Sign In</Text>
                      </Button>
                    </React.Fragment>
                  )}
                />
              </View>
            </View>

            <View style={styles.fieldContainer}>
              <Image style={styles.fieldBgImage} source={require('../../assets/images/fieldBackgroundImage.jpg')}/>
            </View>

            {this.state.loginLoader && 
              <LoaderScreen styleType={1} text="Please wait..."/>
            }{/* End loader */}

          </React.Fragment>
        }{/**End login status condition */}
      </KeyboardAvoidingView>
    );
  }
}



const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  logoContainer: {
    flex:1,
    backgroundColor: 'rgba(255, 255, 255, 0.19)',
    alignItems: "center",
    justifyContent: "center",
    //height:400
  },
  logoBgImage: {
    flex:1,
    position: 'absolute',
    opacity: 0.2,
    resizeMode: 'cover',
    height: '100%',
    right:0
  },
  fieldContainer: {
    flex:1,
    backgroundColor: '#a41d22',
    alignItems: "center",
    justifyContent: "center",
  },
  fieldBgImage: {
    flex:1,
    position: 'absolute',
    opacity: 0.1,
    resizeMode: 'cover',
    height: '100%',
    left:0
  },
  headerText: {
    color:'#a51f23',
    fontSize:20,
    marginBottom: 5,
    fontWeight:'bold'
  },
  formContainer: {
    flex:1,
    //flexDirection: 'row',
    alignItems: 'center',
    position:"absolute",
    zIndex:1000,
    top:"32%",
    width:"100%",
  },
  form: {
    flex:1,
    width:"80%",
    backgroundColor:"#ffffffe6",
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth:1,
    borderColor:'#a51f23',
    borderRadius:10,
    //padding:20,
    paddingTop:20,
    paddingBottom:0,
  }
});

export default connect(mapStateToProps,mapDispatchToState)(Login);