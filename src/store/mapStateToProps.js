const mapStateToProps = (state) => {
  return({
    globalVariables : state.rootReducer,
    themeSchema : state.themeReducer,
    formSchema : state.formReducer
  })
}
export default mapStateToProps;
