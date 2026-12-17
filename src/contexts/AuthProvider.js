import React,{createContext,useEffect,useState}from 'react'
import {GoogleAuthProvider, onAuthStateChanged,createUserWithEmailAndPassword,getAuth, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile} from 'firebase/auth'
import app from "../firebase/firebase.config";
export const AuthContext=createContext();
const auth= getAuth(app);
const googleProvider = new GoogleAuthProvider();
const AuthProvider = ({children}) => {
    const[user,setUser]=useState(null)
    const [loading,setLoading]=useState(true);
     //create an account
     const  createUser=(email,password)=>
     {
        return createUserWithEmailAndPassword(auth, email, password);
     }
      //sign up with gmail
      const signUpWithGmail=()=>{
        return signInWithPopup(auth, googleProvider)
      }

      // login or signup with email and password
      const login=(email,password)=>{
        return signInWithEmailAndPassword(auth, email, password);
      }

      //signout
      const logout=()=>{
        return signOut(auth);
      }
      //update
      const updateUserProfile=(name,photoURL)=>{
   return     updateProfile(auth.currentUser, {
  displayName:name, photoURL: photoURL
});
 }
 
      //check if the user is signed in
      useEffect(()=>{
       const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
  if (currentUser) {
    setUser(currentUser);
    setLoading(false);
  } else {
  }
});
return ()=>{
    return unsubscribe;
}
      },[])
    const authInfo={
      user,
      createUser,
      signUpWithGmail,
      login,
      logout,
      updateUserProfile
    }
  return (
    <div>
      <AuthContext.Provider value={authInfo}>
        {children}
      </AuthContext.Provider>
    </div>
  )
}

export default AuthProvider;
