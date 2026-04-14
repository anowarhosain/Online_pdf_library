import type { State, Actions } from './types';
import { CommonService } from '../../../Services/commonServices.ts';


export function authReducer(state: State, action: Actions): State {


  switch (action.type) {
    case "Refresh":
      return {
        accessToken: CommonService.GetSessionValByKey("accessToken") ? CommonService.GetSessionValByKey("accessToken") : null,
<<<<<<< HEAD
        username: CommonService.GetSessionValByKey("userName") ? CommonService.GetSessionValByKey("username") : null,
        role: CommonService.GetSessionValByKey("role") ? CommonService.GetSessionValByKey("role") : null,
=======
        username: CommonService.GetSessionValByKey("userName") ? CommonService.GetSessionValByKey("username") : null
>>>>>>> 61738a237ed964749ec4f7086c0466185aadcdc0
      } as State;
    case "LoginSuccess":
      return {
        accessToken: action.data.accessToken,
<<<<<<< HEAD
        username: action.data.username,
        role: action.data.role
=======
        username: action.data.username
>>>>>>> 61738a237ed964749ec4f7086c0466185aadcdc0
      } as State;
    case "Logout":
      return {
        accessToken: null,
<<<<<<< HEAD
        username: null,
        role: null
=======
        username: null
>>>>>>> 61738a237ed964749ec4f7086c0466185aadcdc0
      } as State;
    default:
      return {
        accessToken: CommonService.GetSessionValByKey("accessToken") ? CommonService.GetSessionValByKey("accessToken") : null,
<<<<<<< HEAD
        username: CommonService.GetSessionValByKey("username") ? CommonService.GetSessionValByKey("username") : null,
        role: CommonService.GetSessionValByKey("role") ? CommonService.GetSessionValByKey("role") : null
=======
        username: CommonService.GetSessionValByKey("username") ? CommonService.GetSessionValByKey("username") : null
>>>>>>> 61738a237ed964749ec4f7086c0466185aadcdc0
      } as State

  };
}