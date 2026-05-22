const FormServices = {
  checkValueForCheckIcon : (values) => {
    let status = null;
    if(values){status = true;}else{status = false;}
    return status;
  }//End function
}

export default FormServices;
