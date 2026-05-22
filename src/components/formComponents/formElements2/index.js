import React, { Component } from "react";
import { Text, View, TextInput } from 'react-native';
import {connect} from 'react-redux';
import mapStateToProps from '../../../store/mapStateToProps';

const connectModified = connect(mapStateToProps);
export const InputRN = connectModified(
  class InputRN extends Component{

    isLabel = (label) => {if(label){return <Text>{label}</Text>;}}//End function
    _handleChange = (values) => {this.props.onChange(this.props.name,values);}//End function
    _handleTouch = (values) => {this.props.onTouch(this.props.name);}//End function
    render(){
        const { styleType, placeholder, label, error, ...rest} = this.props;
        const fs = this.props.formSchema.formStyles2;
        return(
          <View>
            {this.isLabel(label)}
            <TextInput
              {...rest}
              placeholder={placeholder}
              placeholderTextColor={fs.placeholderColor}
              onBlur={this._handleTouch}
              onChangeText={this._handleChange}
              style={st(fs,'input')}
            />
            {error && <Text style={st(fs,'error')}>{error}</Text>}
          </View>
        )//End return
    }//end render
  }//End function
)//End connectModified

const st = (dynamicVariables,className) => {
  let dynamicStyles = {
    error:{
      color: dynamicVariables.errorColor,
      fontSize: dynamicVariables.errorFontSize,
      paddingLeft:30
    },
    input: {
      width: dynamicVariables.inputWidth,
      height: dynamicVariables.inputHeight,
      fontSize: dynamicVariables.inputFontSize,
      backgroundColor: dynamicVariables.inputBgColor,
      marginTop: 10,
      paddingLeft: 30,
      borderRadius:dynamicVariables.inputBorderRadius,
      color: dynamicVariables.inputColor,
      borderWidth:1,
      borderColor: dynamicVariables.inputBorderColor
    },
  }
  return dynamicStyles[className];
}//End style






//export default InputRN;
