export type Actions =
  | { type: "Refresh", data: any }
  | { type: "LoginSuccess", data: any }
  | { type: "Logout", data: any }
   ;
  

export interface State {
    accessToken: string | null,
<<<<<<< HEAD
    username: string | null,
    role: string | null
=======
    username: string | null
>>>>>>> 61738a237ed964749ec4f7086c0466185aadcdc0
}
