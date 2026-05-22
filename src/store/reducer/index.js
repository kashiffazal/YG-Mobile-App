import {combineReducers} from 'redux';
import reducer from './reducer';
import reducerThemeSchema from './reducerThemeSchema';
import reducerFormSchema from './reducerFormSchema';

export default combineReducers({
  rootReducer : reducer,
  themeReducer : reducerThemeSchema,
  formReducer : reducerFormSchema
});
