import React, { createContext, useContext, useEffect, useState } from 'react';
import { app } from '../firebase/Firebase.init';
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
  onAuthStateChanged,
  updateProfile,
  sendPasswordResetEmail
} from 'firebase/auth';


const auth = getAuth(app);
const AuthContext = createContext(null);

export const useAuth = () => {
  return useContext(AuthContext);
};

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
   const googleProvider = new GoogleAuthProvider();

 

  const createUser = (email, password) => {
    setLoading(true);
    //console.log('Creating user with:', email, password);
     return createUserWithEmailAndPassword(auth, email, password);

  };

  const signIn = (email, password) => {
    setLoading(true);
    //console.log('Signing in with:', email, password);
     return signInWithEmailAndPassword(auth, email, password);

  };

  const googleSignIn = () => {
    setLoading(true);
    //console.log('Signing in with Google');
     return signInWithPopup(auth, googleProvider);

  };

  const logOut = () => {
    setLoading(true);
    //console.log('Logging out');
     return signOut(auth);
 
  };

  const updateUserProfile = (name, photoURL) => {
    //console.log('Updating profile:', name, photoURL);
    return updateProfile(auth.currentUser, {
      displayName: name,
      photoURL: photoURL,
    });
 
  };

  const passwordReset = (email) => {
   // console.log('Sending password reset to:', email);
     return sendPasswordResetEmail(auth, email);

  };


  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
     // console.log('Current user:', currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const authInfo = {
    user,
    loading,
    createUser,
    signIn,
    googleSignIn,
    logOut,
    updateUserProfile,
    passwordReset,
  };

  return (
    <AuthContext.Provider value={authInfo}>{children}</AuthContext.Provider>
  );
};

export default AuthProvider;