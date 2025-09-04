import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../AuthProvider/AuthProvider';

const SignUp = () => {
    const navigate = useNavigate()
    const {createUser} = useContext(AuthContext);


    const handleSignup = e =>{
        e.preventDefault ();

        const name = e.target.name.value;
        const email = e.target.email.value;
        const password = e.target.password.value;

        console.log(name,email,password);

        // create user 
        createUser(email,password)
        .then(result =>{
          console.log(result.user);
          navigate('/')
        })
        .catch(error =>{
          console.log('error',error.message);
        })

    }


    return (
        <div className="hero bg-base-200 ">
      <div className="hero-content flex-col ">
        <div className="text-center lg:text-left">
          <h1 className="text-2xl font-bold">Sign Up</h1>
        </div>
        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
          <form onSubmit={handleSignup} className="card-body">
            <fieldset className="fieldset">

              <label className="label">Name</label>
              <input name="name" type="text" className="input" placeholder="Name" />

              <label className="label">Photo Url</label>
              <input name="photo" type="text" className="input" placeholder="Photo URL" />

              <label className="label">Email</label>
              <input name="email" type="email" className="input" placeholder="Email" />

              <label className="label">Password</label>
              <input name="password" type="password" className="input" placeholder="Password" />
              <div>
                <a className="link link-hover">Forgot password?</a>
              </div>
              <button className="btn btn-neutral mt-4">SignUp</button>
            </fieldset>
          </form>
          <p className="mr-2 ml-2">New to this website? plz <Link className="font-bold" to='/login'>Log In</Link> </p>
        </div>
      </div>
    </div>
    );
};

export default SignUp;