import { useState } from 'react'
import LoginForm from './LoginForm.jsx'
import SignupForm from './SignupForm.jsx'
import { ArrowLeft, UserPlus, Sparkles } from 'lucide-react'
import { signInWithPopup } from 'firebase/auth'
import { auth, googleProvider, githubProvider } from '../firebase'
import { socialLogin } from '../api/auth'

const AuthPage = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true)

  const handleSocialLogin = async (provider) => {
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      
      // Send Firebase profile to our backend to sync MongoDB
      const response = await socialLogin({
        email: user.email,
        name: user.displayName,
        role: 'jobseeker', // Default new social registrations to jobseeker
        firebaseUid: user.uid
      });

      // Save valid local backend token
      localStorage.setItem('token', response.token);
      onLogin(response.user.role, response.user);
    } catch (error) {
      console.error("Social Sign In Error:", error);
      alert("Failed to authenticate with social provider.");
    }
  }

  return (
    <div className="min-h-screen relative flex items-center justify-center bg-gray-50 overflow-hidden font-sans">
      {/* Premium Gradient Background for Mobile / Base */}
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-slate-100 via-indigo-50/50 to-purple-50" />

      <div className="relative z-10 w-full max-w-[1280px] p-4 sm:p-6 lg:p-8 flex items-center justify-center min-h-screen">
        <div className="w-full bg-white/90 backdrop-blur-2xl rounded-[2.5rem] shadow-[0_8px_40px_rgb(0,0,0,0.06)] overflow-hidden border border-white flex flex-col lg:flex-row transition-all duration-500">

          {/* Left Panel - Branding (Hidden on mobile, split on desktop) */}
          <div className="hidden lg:flex lg:w-[45%] relative bg-[#0f111a] overflow-hidden p-12 xl:p-16 flex-col justify-between">
            {/* Animated Gradient Orbs in Background */}
            <div className="absolute top-[-10%] left-[-10%] w-[30rem] h-[30rem] bg-indigo-600 rounded-full mix-blend-screen filter blur-[80px] opacity-40 animate-blob"></div>
            <div className="absolute top-[20%] right-[-10%] w-[25rem] h-[25rem] bg-fuchsia-600 rounded-full mix-blend-screen filter blur-[80px] opacity-40 animate-blob animation-delay-2000"></div>
            <div className="absolute bottom-[-10%] left-[20%] w-[35rem] h-[35rem] bg-blue-600 rounded-full mix-blend-screen filter blur-[100px] opacity-30 animate-blob animation-delay-4000"></div>

            <div className="relative z-10">
              <div className="flex items-center gap-3 text-white mb-16">
                <div className="w-12 h-12 bg-white/10 backdrop-blur-xl rounded-2xl flex items-center justify-center border border-white/20 shadow-xl">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <span className="text-2xl font-bold tracking-tight text-white">Amdox-Tech</span>
              </div>

              <h2 className="text-[3.5rem] font-extrabold text-white leading-[1.1] mb-6 tracking-tight">
                Redefining the way<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-purple-300 to-pink-300">
                  you connect.
                </span>
              </h2>
              <p className="text-gray-400 text-lg max-w-md font-medium leading-relaxed">
                Experience a seamless, secure, and stunning platform designed for modern teams and creators.
              </p>

              {/* Dummy Credentials Hint */}
              <div className="mt-10 bg-white/5 border border-white/10 rounded-2xl p-5 space-y-3">
                <p className="text-white/60 text-xs uppercase tracking-widest font-semibold">Demo Credentials</p>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs bg-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded-full font-semibold">Job Seeker</span>
                    <span className="text-gray-400 text-xs font-mono">jobseeker@demo.com / demo1234</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs bg-fuchsia-500/20 text-fuchsia-300 px-2 py-0.5 rounded-full font-semibold">Employer</span>
                    <span className="text-gray-400 text-xs font-mono">employer@demo.com / demo1234</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Testimonial / Bottom Content */}
            <div className="relative z-10 bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-2xl w-full max-w-sm mt-12">
              <p className="text-gray-300 italic text-sm mb-5 font-medium leading-relaxed">"The most intuitive and beautiful platform we've used all year. It simply works like magic."</p>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-400 to-indigo-600 border-2 border-white/20 shadow-inner" />
                <div>
                  <div className="text-white font-semibold text-sm">Sarah Jenkins</div>
                  <div className="text-indigo-300/80 text-xs font-medium">Product Designer at CreateCorp</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Panel - Form Area */}
          <div className="w-full lg:w-[55%] p-8 sm:p-12 lg:p-16 xl:px-24 xl:py-20 relative flex flex-col justify-center">

            {/* Mobile Branding (Only visible on small screens) */}
            <div className="lg:hidden flex items-center justify-center gap-3 mb-10">
              <div className="w-12 h-12 bg-gray-900 rounded-2xl flex items-center justify-center shadow-lg">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <span className="text-3xl font-bold text-gray-900 tracking-tight">Amdox-Tech</span>
            </div>

            <div className="max-w-[420px] w-full mx-auto">
              <div className="mb-10 text-left">
                <h1 className="text-3xl sm:text-[2.5rem] font-extrabold text-gray-900 tracking-tight mb-3 leading-tight">
                  {isLogin ? 'Welcome back' : 'Create an account'}
                </h1>
                <p className="text-gray-500 text-base font-medium">
                  {isLogin
                    ? 'Enter your credentials to access your account.'
                    : 'Join thousands of users discovering new possibilities.'}
                </p>
              </div>

              {/* Form Container w/ nice enter animation scale */}
              <div className="transition-all duration-300 ease-in-out transform origin-top">
                {isLogin ? <LoginForm onLogin={onLogin} /> : <SignupForm onLogin={onLogin} />}
              </div>

              {/* Social Login Separator */}
              <div className="mt-8">
                  <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-gray-200"></div>
                    </div>
                    <div className="relative flex justify-center text-sm">
                      <span className="px-4 bg-white text-gray-500 font-medium tracking-wide text-xs uppercase">Or continue with</span>
                    </div>
                  </div>

                  <div className="mt-6 grid grid-cols-2 gap-4">
                    <button onClick={() => handleSocialLogin(googleProvider)} className="flex items-center justify-center gap-2.5 w-full px-4 py-3 border border-gray-200 rounded-xl shadow-[0_1px_2px_rgba(0,0,0,0.05)] bg-white text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:border-gray-300 hover:shadow-md transition-all duration-200 active:scale-[0.98]">
                      <svg className="w-5 h-5" viewBox="0 0 24 24">
                        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                      </svg>
                      Google
                    </button>
                    <button onClick={() => handleSocialLogin(githubProvider)} className="flex items-center justify-center gap-2.5 w-full px-4 py-3 border border-gray-900 rounded-xl shadow-[0_1px_2px_rgba(0,0,0,0.05)] bg-gray-900 text-sm font-semibold text-white hover:bg-gray-800 hover:shadow-md transition-all duration-200 active:scale-[0.98]">
                      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                      </svg>
                      GitHub
                    </button>
                  </div>
                </div>

              {/* Toggle Link */}
              <div className="mt-8 text-center bg-gray-50/50 p-4 rounded-2xl border border-gray-100">
                <button
                  type="button"
                  onClick={() => setIsLogin(!isLogin)}
                  className="text-sm text-gray-500 hover:text-indigo-600 font-semibold inline-flex items-center justify-center gap-2 transition-colors duration-200 w-full rounded-lg py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                >
                  {isLogin ? (
                    <>
                      Don't have an account? <span className="text-indigo-600">Sign up</span>
                      <UserPlus className="w-4 h-4 ml-1" />
                    </>
                  ) : (
                    <>
                      <ArrowLeft className="w-4 h-4 mr-1" />
                      Already have an account? <span className="text-indigo-600">Log in</span>
                    </>
                  )}
                </button>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AuthPage
