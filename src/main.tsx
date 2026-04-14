<<<<<<< HEAD
import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';

import App from './App';
import './index.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'bootstrap-icons/font/bootstrap-icons.css';

import { AuthService } from './Services/authServices';
import { CommonService } from './Services/commonServices';
import { AppConstants } from './AppConstants';
import { BookService } from './Services/bookService';
=======
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'bootstrap-icons/font/bootstrap-icons.css';
import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { AuthService } from './Services/authServices.ts';
import { CommonService } from './Services/commonServices.ts';
import { AppConstants } from './AppConstants.ts';
>>>>>>> 61738a237ed964749ec4f7086c0466185aadcdc0

const REFRESH_INTERVAL = AppConstants.RefreshTokenInterval;

async function refreshToken() {
<<<<<<< HEAD
  try {
    if (CommonService.IsAuthenticated()) {
      const res = await AuthService.RefreshToken();
      CommonService.SaveDataToSession(res.data);
    }
  } catch (error) {
    console.error('Failed to refresh token', error);
  }
}

// Initial token refresh
=======

  if (CommonService.IsAuthenticated()) {

    AuthService.RefreshToken().then(async res => {
      CommonService.SaveDataToSession(res.data);
    });


  }

}

>>>>>>> 61738a237ed964749ec4f7086c0466185aadcdc0
refreshToken();

// Start auto refresh
setInterval(refreshToken, REFRESH_INTERVAL);

<<<<<<< HEAD
let readMinsCount = 0;

async function readBookAction() {

  const location = window.location.href;
  const routes = location.split("/");

  if (routes[routes.length - 2] == "read-book") {
      const id = routes[routes.length - 1];
      readMinsCount++;
      if (readMinsCount == AppConstants.ReadBookLimit) {
          readMinsCount = 0;
          BookService.AddUserAction({ bookId: Number(id), actionType: 2});
      }
  }
  else {
    readMinsCount = 0;
  }

}

//Start read book
setInterval(readBookAction, 1*60*1000);



// Mount the app using React 18 createRoot API
const container = document.getElementById('root');
if (container) {
  const root = createRoot(container);
  root.render(
    <React.StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </React.StrictMode>
  );
}
=======
createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
)
>>>>>>> 61738a237ed964749ec4f7086c0466185aadcdc0
