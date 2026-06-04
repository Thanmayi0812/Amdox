import { useState, useEffect } from 'react'
import { Mail, Lock, Eye, EyeOff, Loader2, AlertCircle, ShieldCheck, ArrowRight } from 'lucide-react'
import { loginUser, verifyOTP, resendOTP } from '../api/auth'

const LoginForm = ({ onLogin }) => {
  const [formData, setFormData] = useState({ email: '', password: '' })
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  // View states: 'form' | 'otp'
  const [viewState, setViewState] = useState('form')
  const [otpValue, setOtpValue] = useState('')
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

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    try {
      const data = await loginUser(formData)
      // Save token to localStorage
      localStorage.setItem('token', data.token)
      onLogin(data.user.role, data.user)
    } catch (err) {
      if (err.response?.data?.requiresOTP) {
        try {
          const resendData = await resendOTP(formData.email);
          setViewState('otp');
          setTimer(119);
          if (resendData._demoOtp) {
            console.log("DEMO OTP:", resendData._demoOtp);
          }
        } catch (resendErr) {
          setError('Failed to send OTP. Please try again or register again.')
        }
      } else {
        setError(err.response?.data?.message || 'Invalid email or password.')
      }
    } finally {
      setIsLoading(false)
    }
  }

  const handleVerify = async (e) => {
    e.preventDefault()
    setError('')
    if (!otpValue || otpValue.length < 6) {
      setError('Please enter a valid 6-digit OTP')
      return
    }

    setIsLoading(true)
    try {
      const data = await verifyOTP(formData.email, otpValue)
      localStorage.setItem('token', data.token)
      onLogin(data.user.role, data.user)
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid OTP. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleResendOTP = async () => {
    if (timer > 0) return;
    setError('');
    setIsLoading(true);
    try {
      const data = await resendOTP(formData.email);
      setTimer(119);
      if (data._demoOtp) {
        console.log("DEMO OTP RESENT:", data._demoOtp);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to resend OTP. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
    if (error) setError('')
  }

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

        {error && (
          <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-600 text-sm font-medium px-4 py-3 rounded-xl">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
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
            <button type="button" onClick={() => setViewState('form')} className="text-indigo-600 font-semibold hover:underline">Go back</button>
          </p>
        </div>
      </form>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {error && (
        <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-600 text-sm font-medium px-4 py-3 rounded-xl">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="space-y-1.5">
        <label className="block text-sm font-semibold text-gray-700">Email Address</label>
        <div className="relative group">
          <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-indigo-500 transition-colors" />
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full pl-11 pr-4 py-3 bg-gray-50/50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 hover:border-gray-300 transition-all duration-200 text-gray-900 placeholder-gray-400 text-sm font-medium outline-none shadow-sm"
            placeholder="name@company.com"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="block text-sm font-semibold text-gray-700">Password</label>
        <div className="relative group">
          <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-indigo-500 transition-colors" />
          <input
            type={showPassword ? 'text' : 'password'}
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
            className="w-full pl-11 pr-12 py-3 bg-gray-50/50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 hover:border-gray-300 transition-all duration-200 text-gray-900 placeholder-gray-400 text-sm font-medium outline-none shadow-sm"
            placeholder="••••••••"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors focus:outline-none"
          >
            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between pb-2 pt-1">
        <label className="flex items-center gap-2 cursor-pointer">
          <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer" />
          <span className="text-sm font-medium text-gray-600">Remember me</span>
        </label>
        <button type="button" className="text-sm font-semibold text-indigo-600 hover:text-indigo-500 transition-colors">
          Forgot password?
        </button>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-indigo-600 text-white font-semibold py-3 px-4 rounded-xl shadow-[0_4px_14px_0_rgba(79,70,229,0.39)] hover:shadow-[0_6px_20px_rgba(79,70,229,0.23)] hover:bg-indigo-700 focus:ring-4 focus:ring-indigo-500/30 transform hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-70 disabled:hover:transform-none disabled:cursor-not-allowed flex items-center justify-center gap-2 active:scale-[0.98]"
      >
        {isLoading ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            Signing In...
          </>
        ) : (
          'Sign In'
        )}
      </button>
    </form>
  )
}

export default LoginForm
