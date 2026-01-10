import React,{useState } from 'react';
import {Link, useNavigate} from 'react-router-dom';
// import {useAuth} from '../../context/AuthContext';
// import authService from '../../services/authService';
import {BrainCircuit , Mail ,Lock ,ArrowRight} from 'lucide-react'
import toast from 'react-hot-toast';

const RegisterPage = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password , setPassword] = useState ("");
  const [error , setError] = useState ("");
  const [loading , setLoading] = useState ("false");
  const [focusedField, setFocusedField] =useState(null);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if(password.length<6){
      setError("Password must be at least 6 characters long.")
      return
    }
    setError('');
    setLoading(true);

    try{
      await authService.register(username, email, password);
      toast.success ('Registration in successfully! Please Login');
      navigate('/login');
    } catch(err){
      setError(err.message || 'Failed to register. Please chech your credentails.');
      toast.error(err.message || 'Failed to register.');
    } finally{
      setLoading(false);
    }
  };

  return(
    <div className="flex items-center justify-center min-h-screen bg-linear-to-br from-slate-50 via-white to-slate-50">
          <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] bg-size-[16px_16px] opacity-30" />
          <div className="relative w-fullmax-w-md px-6">
            <div className="bg-white/80 backdrop-blur-xl border-slate-200/60 round-3xl shadow-xl shadow-slate-200 p-10">
              {/*Header*/}
              <div className="text-center mb-10">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-linear-to-br from-emerald-400 to-teal-500 shadow-lg shadow-emerald-500/25 mb-6">
    
                  <BrainCircuit className="w-7 h-7 text-white" strokeWidth={2}/>
                  </div> 
                  <h1 className="text-2xl font-medium text-slate-900 tracking-tight mb-2">
                    Create an account
                  </h1>
                  <p className="text-slate-500text-sm">
                    Start your AI-powered learning experience
                  </p>
                </div>

                {/*Form*/}
                <div className="">
                  {/*Username Field*/}
                  <div className="">
                    <label className="">
                      Username
                    </label>
                    <div className="">
                      <div className={`absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none transiion-colors duration-200 ${
                        focusedField ==="email"
                        ? "text-emerald-500"
                        :"text-slate-400"
                      }`}
                      >

                      </div>
                    </div>
                  </div>
                </div>

                {/*Footer */}
                  <div className="mt-8 pt-6 border-t border-slate-200/60">
                    <p className="text-center text-sm text-slate-600">
                      Already have an account?{' '}
                      <Link to='/Login' className="font-semibold text-emerald-600 hover:text-emerald-700 transition-colors duration-200">
                        Sign in
                      </Link>
                    </p>
                  </div>
                </div>

                {/*Subtle footer text */}
                  <p className="text-center text-xs text-slate-400 mt-6">
                    By continuing, you agree to our Terms & Privacy Policy
                  </p>
                </div>
              </div>
      


  )
};

export default RegisterPage;
