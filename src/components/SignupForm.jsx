import { useState, useEffect } from 'react'
import { Mail, Lock, User, Eye, EyeOff, Loader2, Briefcase, UserCheck, ShieldCheck, ArrowRight } from 'lucide-react'
import { registerUser, verifyOTP, resendOTP } from '../api/auth'

const SignupForm = ({ onLogin }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'jobseeker',
  })
  
  // View states: 'form' | 'otp'
  const [viewState, setViewState] = useState('form')
  const [otpValue, setOtpValue] = useState('')
  
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [errors, setErrors] = useState({})
  const [serverError, setServerError] = useState('')
  const [timer, setTimer] = useState(119) // 1:59 remaining

  useEffect(() => {
    let interval;
    if (viewState === 'otp' && timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1)
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [viewState, timer])

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60)
    const s = seconds % 60
    return `${m}:${s < 10 ? '0' : ''}${s}`
  }

  const validate = () => {
    const errs = {}
    if (!formData.name.trim()) errs.name = 'Full name is required'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) errs.email = 'Enter a valid email address'
    if (formData.password.length < 6) errs.password = 'Password must be at least 6 characters'
    if (formData.password !== formData.confirmPassword) errs.confirmPassword = 'Passwords do not match'
    return errs
  }

  const handleRegister = async (e) => {
    e.preventDefault()
    setServerError('')
    const errs = validate()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }
    
    setIsLoading(true)
    try {
      // API call to backend
      const data = await registerUser({
        name: formData.name,
        email: formData.email,
        password: formData.password,
        role: formData.role
      })
      
      // Move to OTP view
      setViewState('otp')
      setTimer(119)
      
      // For demo testing, you could auto-fill or log the OTP
      if (data._demoOtp) {
        console.log("DEMO OTP:", data._demoOtp)
      }
    } catch (error) {
      setServerError(error.response?.data?.message || 'Failed to register. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleVerify = async (e) => {
    e.preventDefault()
    setServerError('')
    if (!otpValue || otpValue.length < 6) {
      setServerError('Please enter a valid 6-digit OTP')
      return
    }

    setIsLoading(true)
    try {
      const data = await verifyOTP(formData.email, otpValue)
      // Save token
      localStorage.setItem('token', data.token)
      // Pass user info back up
      onLogin(data.user.role, data.user)
    } catch (error) {
      setServerError(error.response?.data?.message || 'Invalid OTP. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: '' })
  }

  const handleResendOTP = async () => {
    if (timer > 0) return;
    setServerError('');
    setIsLoading(true);
    try {
      const data = await resendOTP(formData.email);
      setTimer(119);
      if (data._demoOtp) {
        console.log("DEMO OTP RESENT:", data._demoOtp);
      }
    } catch (error) {
      setServerError(error.response?.data?.message || 'Failed to resend OTP. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }

  const inputBase = "w-full py-3 bg-gray-50/50 border rounded-xl focus:bg-white focus:ring-2 focus:border-indigo-500 hover:border-gray-300 transition-all duration-200 text-gray-900 placeholder-gray-400 text-sm font-medium outline-none shadow-sm"
  const getInputClass = (field) => `${inputBase} ${errors[field] ? 'border-red-300 focus:ring-red-500/20' : 'border-gray-200 focus:ring-indigo-500/20'}`

  if (viewState === 'otp') {
    return (
      <form onSubmit={handleVerify} className="space-y-6 animate-fade-in">
        <div className="text-center space-y-2">
          <div className="mx-auto w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center mb-4">
            <ShieldCheck className="w-6 h-6 text-indigo-600" />
          </div>
          <h3 className="text-xl font-bold text-gray-900">Verify your email</h3>
          <p className="text-sm text-gray-500 px-4">
            We've sent a 6-digit verification code to <span className="font-semibold text-gray-700">{formData.email}</span>
          </p>
        </div>

        {serverError && (
          <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg text-center font-medium">
            {serverError}
          </div>
        )}

        <div className="space-y-2">
          <label className="block text-sm font-semibold text-gray-700 text-center">Enter Verification Code</label>
          <input 
            type="text" 
            maxLength={6}
            value={otpValue}
            onChange={(e) => setOtpValue(e.target.value.replace(/\D/g, ''))}
            required
            className="w-full text-center text-3xl tracking-[0.5em] py-4 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:border-indigo-500 outline-none" 
            placeholder="••••••" 
          />
        </div>

        <button type="submit" disabled={isLoading}
          className="w-full bg-indigo-600 text-white font-semibold py-3.5 px-4 rounded-xl shadow-[0_4px_14px_0_rgba(79,70,229,0.39)] hover:bg-indigo-700 focus:ring-4 focus:ring-indigo-500/30 transition-all duration-200 disabled:opacity-70 flex items-center justify-center gap-2">
          {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Verify & Continue'}
          {!isLoading && <ArrowRight className="w-5 h-5" />}
        </button>

        <div className="text-center text-sm text-gray-500 space-y-2 pb-2">
          {timer > 0 ? (
            <p>
              Resend code in <span className="font-semibold text-indigo-600">{formatTime(timer)}</span>
            </p>
          ) : (
            <p>
              Didn't receive the code?{' '}
              <button 
                type="button" 
                onClick={handleResendOTP} 
                disabled={isLoading}
                className="text-indigo-600 font-semibold hover:underline disabled:opacity-50"
              >
                Resend OTP
              </button>
            </p>
          )}
          <p>
            Wrong email address?{' '}
            <button type="button" onClick={() => setViewState('form')} className="text-indigo-600 font-semibold hover:underline">Change email</button>
          </p>
        </div>
      </form>
    )
  }

  return (
    <form onSubmit={handleRegister} className="space-y-4">

      {serverError && (
         <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg font-medium">
           {serverError}
         </div>
      )}

      {/* Role Selector */}
      <div className="space-y-1.5">
        <label className="block text-sm font-semibold text-gray-700">I am signing up as</label>
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setFormData({ ...formData, role: 'jobseeker' })}
            className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl border-2 text-sm font-semibold transition-all duration-200 ${formData.role === 'jobseeker'
              ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
              : 'border-gray-200 bg-white text-gray-500 hover:border-gray-300'}`}
          >
            <UserCheck className="w-4 h-4" /> Job Seeker
          </button>
          <button
            type="button"
            onClick={() => setFormData({ ...formData, role: 'employer' })}
            className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl border-2 text-sm font-semibold transition-all duration-200 ${formData.role === 'employer'
              ? 'border-fuchsia-500 bg-fuchsia-50 text-fuchsia-700'
              : 'border-gray-200 bg-white text-gray-500 hover:border-gray-300'}`}
          >
            <Briefcase className="w-4 h-4" /> Employer
          </button>
        </div>
      </div>

      {/* Full Name */}
      <div className="space-y-1">
        <label className="block text-sm font-semibold text-gray-700">Full Name</label>
        <div className="relative group">
          <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-indigo-500 transition-colors" />
          <input type="text" name="name" value={formData.name} onChange={handleChange} required
            className={`${getInputClass('name')} pl-11 pr-4`} placeholder="Jane Doe" />
        </div>
        {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
      </div>

      {/* Email */}
      <div className="space-y-1">
        <label className="block text-sm font-semibold text-gray-700">Email Address</label>
        <div className="relative group">
          <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-indigo-500 transition-colors" />
          <input type="email" name="email" value={formData.email} onChange={handleChange} required
            className={`${getInputClass('email')} pl-11 pr-4`} placeholder="name@company.com" />
        </div>
        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
      </div>

      {/* Passwords */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1">
          <label className="block text-sm font-semibold text-gray-700">Password</label>
          <div className="relative group">
            <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-indigo-500 transition-colors" />
            <input type={showPassword ? 'text' : 'password'} name="password" value={formData.password} onChange={handleChange} required
              className={`${getInputClass('password')} pl-11 pr-10`} placeholder="••••••••" />
            <button type="button" onClick={() => setShowPassword(!showPassword)}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-gray-400 hover:text-gray-600 rounded-lg transition-colors">
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
          {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
        </div>
        <div className="space-y-1">
          <label className="block text-sm font-semibold text-gray-700">Confirm</label>
          <div className="relative group">
            <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-indigo-500 transition-colors" />
            <input type={showConfirmPassword ? 'text' : 'password'} name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} required
              className={`${getInputClass('confirmPassword')} pl-11 pr-10`} placeholder="••••••••" />
            <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-gray-400 hover:text-gray-600 rounded-lg transition-colors">
              {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
          {errors.confirmPassword && <p className="text-red-500 text-xs mt-1">{errors.confirmPassword}</p>}
        </div>
      </div>

      <div className="pt-2">
        <button type="submit" disabled={isLoading}
          className="w-full bg-indigo-600 text-white font-semibold py-3 px-4 rounded-xl shadow-[0_4px_14px_0_rgba(79,70,229,0.39)] hover:shadow-[0_6px_20px_rgba(79,70,229,0.23)] hover:bg-indigo-700 focus:ring-4 focus:ring-indigo-500/30 transform hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-70 disabled:hover:transform-none disabled:cursor-not-allowed flex items-center justify-center gap-2 active:scale-[0.98]">
          {isLoading ? (
            <><Loader2 className="w-5 h-5 animate-spin" /> Sending Verification...</>
          ) : ('Create Account')}
        </button>
      </div>

      <p className="text-xs text-gray-500 text-center mt-4">
        By signing up, you agree to our <a href="#" className="font-medium text-indigo-600 hover:text-indigo-500">Terms of Service</a> and <a href="#" className="font-medium text-indigo-600 hover:text-indigo-500">Privacy Policy</a>.
      </p>
    </form>
  )
}

export default SignupForm
