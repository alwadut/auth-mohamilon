import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut } from 'firebase/auth';
import React, {createContext, useEffect, useState } from 'react';
import { auth } from '../../firebase/firebase.init';

export const AuthContext = createContext(null);

const googleProvider = new GoogleAuthProvider()

const AuthProvider = ({children}) => {
    const [user,setUser] = useState(null)
    const [loading,setLoading] = useState(true);



    const createUser = (email,password) =>{
        setLoading(true)
       return createUserWithEmailAndPassword(auth, email, password);

    }

    const signInUser = (email,password) =>{
        return signInWithEmailAndPassword(auth,email,password)
    }
    
    const signInWithGoogle =() =>{
        return signInWithPopup(auth,googleProvider);
        
    }

    const signOutUser = () =>{
        return signOut(auth)
        setLoading(true)
    }
     useEffect(() =>{
     const unSubcribe =   onAuthStateChanged(auth,currentUser =>{
            console.log('current user ',currentUser);
            setUser(currentUser);
            setLoading(false)


        })
        return() =>{
            unSubcribe();
            
        }

     },[])

    // onAuthStateChanged(auth,currentUser =>{
    //     if(currentUser){
    //         console.log('currently logged user ',currentUser);
    //         setUser(currentUser)
    //     }
    //     else{
    //         console.log('no user logged in ');
    //         setUser(null)
    //     }
    // })
    

    const authInfo = {
        user,
        loading,
        createUser,
        signInUser,
        signOutUser,
        signInWithGoogle
    }
    return (
        <AuthContext.Provider value={authInfo}>
            {children }
        </AuthContext.Provider>
    );
};

export default AuthProvider;