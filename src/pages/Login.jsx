import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { MdEmail, MdLock } from 'react-icons/md'
import API from '../api/axios'

const Login = () => {
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [loading, setLoading] = useState(false)
  const [showPass, setShowPass] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      console.log('Sending login...')
      const { data } = await API.post('/auth/admin/login', form)
      console.log('Response:', data)
      localStorage.setItem('adminToken', data.token)
      console.log('Token saved:', localStorage.getItem('adminToken'))
      toast.success('Welcome back, Admin!')
      navigate('/dashboard')
    } catch (err) {
      console.error('Login error:', err.response || err)
      toast.error(err.response?.data?.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{minHeight:'100vh',display:'flex',alignItems:'center',justifyContent:'center',background:'#f0f7f4'}}>
      <div style={{display:'flex',width:'860px',minHeight:'540px',borderRadius:'24px',overflow:'hidden',boxShadow:'0 12px 48px rgba(30,158,116,0.15)'}}>

        <div style={{flex:1,background:'#1E9E74',display:'flex',flexDirection:'column',justifyContent:'center',padding:'52px 48px',position:'relative',overflow:'hidden'}}>
          <div style={{position:'absolute',top:'-80px',right:'-80px',width:'240px',height:'240px',borderRadius:'50%',background:'rgba(255,255,255,0.08)'}}/>
          <div style={{position:'absolute',bottom:'-100px',left:'-60px',width:'280px',height:'280px',borderRadius:'50%',background:'rgba(255,255,255,0.06)'}}/>
          <div style={{position:'absolute',top:'42%',right:'40px',width:'50px',height:'50px',background:'rgba(255,255,255,0.13)',transform:'rotate(45deg)'}}/>
          <div style={{position:'absolute',top:'18%',left:'40px',width:'26px',height:'26px',background:'rgba(255,255,255,0.10)',transform:'rotate(45deg)'}}/>
          <div style={{position:'absolute',bottom:'22%',right:'60px',width:'18px',height:'18px',background:'rgba(255,255,255,0.12)',transform:'rotate(45deg)'}}/>

          <div style={{display:'flex',alignItems:'center',gap:'12px',marginBottom:'36px',position:'relative',zIndex:1}}>
            <img
              src="https://res.cloudinary.com/dk2novgh2/image/upload/v1774185694/logo_xoaxud.png"
              alt="Aakriti Logo"
              style={{height:'48px'}}
            />
            <span style={{fontSize:'28px',fontWeight:'700',color:'#fff',letterSpacing:'2px'}}>
              AAKRITI
            </span>
          </div>

          <h2 style={{color:'#fff',fontSize:'34px',fontWeight:'600',lineHeight:1.3,marginBottom:'16px',position:'relative',zIndex:1}}>
            Hello,<br/>Admin!
          </h2>
          <p style={{color:'rgba(255,255,255,0.80)',fontSize:'14px',lineHeight:1.9,position:'relative',zIndex:1}}>
            Manage doctor registrations,<br/>
            verify certificates and<br/>
            approve or reject applications.
          </p>
        </div>

        <div style={{width:'380px',background:'#fff',display:'flex',flexDirection:'column',justifyContent:'center',padding:'48px 44px'}}>
          <h3 style={{fontSize:'24px',fontWeight:'600',color:'#1a1a1a',marginBottom:'6px'}}>Sign in</h3>
          <p style={{fontSize:'13px',color:'#888',marginBottom:'32px'}}>
            Enter your admin credentials to continue
          </p>

          <form onSubmit={handleSubmit}>
            <div style={{marginBottom:'18px'}}>
              <label style={{display:'block',fontSize:'12px',color:'#555',fontWeight:'500',marginBottom:'7px'}}>
                Email address
              </label>
              <div style={{position:'relative'}}>
                <MdEmail style={{position:'absolute',left:'13px',top:'50%',transform:'translateY(-50%)',color:'#aaa',fontSize:'18px'}}/>
                <input
                  type="email"
                  placeholder="admin@doctorplatform.com"
                  value={form.email}
                  onChange={e => setForm({...form, email: e.target.value})}
                  required
                  style={{width:'100%',padding:'12px 14px 12px 40px',border:'1.5px solid #e8e8e8',borderRadius:'10px',fontSize:'13px',outline:'none',color:'#1a1a1a',background:'#fafafa',transition:'border 0.2s'}}
                  onFocus={e => e.target.style.borderColor='#1E9E74'}
                  onBlur={e => e.target.style.borderColor='#e8e8e8'}
                />
              </div>
            </div>

            <div style={{marginBottom:'28px'}}>
              <label style={{display:'block',fontSize:'12px',color:'#555',fontWeight:'500',marginBottom:'7px'}}>
                Password
              </label>
              <div style={{position:'relative'}}>
                <MdLock style={{position:'absolute',left:'13px',top:'50%',transform:'translateY(-50%)',color:'#aaa',fontSize:'18px'}}/>
                <input
                  type={showPass ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={form.password}
                  onChange={e => setForm({...form, password: e.target.value})}
                  required
                  style={{width:'100%',padding:'12px 50px 12px 40px',border:'1.5px solid #e8e8e8',borderRadius:'10px',fontSize:'13px',outline:'none',color:'#1a1a1a',background:'#fafafa',transition:'border 0.2s'}}
                  onFocus={e => e.target.style.borderColor='#1E9E74'}
                  onBlur={e => e.target.style.borderColor='#e8e8e8'}
                />
                <span
                  onClick={() => setShowPass(!showPass)}
                  style={{position:'absolute',right:'13px',top:'50%',transform:'translateY(-50%)',color:'#aaa',cursor:'pointer',fontSize:'12px',userSelect:'none',fontWeight:'500'}}
                >
                  {showPass ? 'Hide' : 'Show'}
                </span>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              style={{width:'100%',padding:'13px',background:loading?'#a0d4c0':'#1E9E74',color:'#fff',border:'none',borderRadius:'10px',fontSize:'15px',fontWeight:'600',cursor:loading?'not-allowed':'pointer',transition:'background 0.2s'}}
              onMouseEnter={e => {if(!loading) e.target.style.background='#178a63'}}
              onMouseLeave={e => {if(!loading) e.target.style.background='#1E9E74'}}
            >
              {loading ? 'Signing in...' : 'Login'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Login