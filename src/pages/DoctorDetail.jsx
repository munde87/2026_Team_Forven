import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { toast } from 'react-toastify'
import {
  MdCheckCircle,
  MdCancel,
  MdLocalHospital,
  MdBadge,
  MdEmail,
  MdCalendarToday,
  MdClose,
  MdArrowBack
} from 'react-icons/md'

import Navbar from '../components/Navbar'
import API from '../api/axios'

// 👇 IMAGES (PUT IN /assets FOLDER)
import maleDoctor from '../assets/maleDoctor.png'
import femaleDoctor from '../assets/femaleDoctor.png'
import bannerImg from '../assets/doctorBanner.jpg'

const DoctorDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  const [doctor, setDoctor] = useState(null)
  const [loading, setLoading] = useState(true)
  const [acting, setActing] = useState(false)
  const [openImage, setOpenImage] = useState(false)

  useEffect(() => {
    const fetchDoctor = async () => {
      try {
        const { data } = await API.get('/admin/doctors/' + id)
        setDoctor(data)
      } catch (err) {
        toast.error('Doctor not found')
        navigate('/dashboard')
      } finally {
        setLoading(false)
      }
    }
    fetchDoctor()
  }, [id])

  const handleAction = async (action) => {
    setActing(true)
    try {
      const { data } = await API.put('/admin/doctors/' + id + '/' + action)
      toast.success(data.message)

      setDoctor(prev => ({
        ...prev,
        status: action === 'accept' ? 'accepted' : 'rejected',
        canLogin: action === 'accept'
      }))
    } catch (err) {
      toast.error(err.response?.data?.message || 'Action failed')
    } finally {
      setActing(false)
    }
  }

  if (loading) {
    return (
      <div style={styles.page}>
        <Navbar />
        <div style={styles.loading}>Loading doctor profile...</div>
      </div>
    )
  }

  if (!doctor) return null

  const statusColors = {
    pending: { bg: '#FEF3C7', color: '#D97706' },
    accepted: { bg: '#D1FAE5', color: '#065F46' },
    rejected: { bg: '#FEE2E2', color: '#991B1B' }
  }

  const isPdf =
    doctor.certificateUrl?.includes('.pdf') ||
    doctor.certificateUrl?.includes('raw/upload')

  // 👇 AUTO IMAGE (male/female fallback)
  const doctorImage =
    doctor.gender === 'female' ? femaleDoctor : maleDoctor

  const fields = [
    { label: 'Full Name', value: doctor.name, Icon: MdBadge },
    { label: 'Email', value: doctor.email, Icon: MdEmail },
    {
      label: 'Speciality',
      value:
        doctor.speciality === 'Other'
          ? doctor.specialityCustom || 'Other'
          : doctor.speciality,
      Icon: MdLocalHospital
    },
    { label: 'Reg. Number', value: doctor.registrationNumber, Icon: MdBadge },
    {
      label: 'Applied On',
      value: new Date(doctor.createdAt).toLocaleDateString('en-IN'),
      Icon: MdCalendarToday
    }
  ]

  return (
    <div style={styles.page}>
      <Navbar />

      <div style={styles.container}>

        {/* BACK BUTTON (CLEAN) */}
        <button onClick={() => navigate('/dashboard')} style={styles.backBtn}>
          <MdArrowBack />
          Back
        </button>

        {/* HEADER (LINKEDIN STYLE) */}
        <div style={styles.headerCard}>
          <div style={styles.banner}>
            <img src={bannerImg} style={styles.bannerImg} />
          </div>

          <div style={styles.profileRow}>
            <img src={doctorImage} style={styles.avatar} />

            <div style={styles.info}>
              <h1 style={styles.name}>{doctor.name}</h1>
              <p style={styles.sub}>{doctor.email}</p>

              <span style={{
                ...styles.badge,
                background: statusColors[doctor.status]?.bg,
                color: statusColors[doctor.status]?.color
              }}>
                {doctor.status}
              </span>
            </div>
          </div>
        </div>

        {/* DETAILS */}
        <div style={styles.grid}>
          {fields.map((f, i) => (
            <div key={i} style={styles.card}>
              <div style={styles.iconBox}>
                <f.Icon />
              </div>
              <div>
                <div style={styles.label}>{f.label}</div>
                <div style={styles.value}>{f.value}</div>
              </div>
            </div>
          ))}
        </div>

        {/* CERTIFICATE */}
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>Medical Certificate</h3>

          {isPdf ? (
            <a href={doctor.certificateUrl} target="_blank" style={styles.pdfBtn}>
              View Certificate PDF
            </a>
          ) : (
            <div>
              <img
                src={doctor.certificateUrl}
                style={styles.certificate}
                onClick={() => setOpenImage(true)}
              />

              <button
                onClick={() => setOpenImage(true)}
                style={styles.viewBtn}
              >
                View Full Screen
              </button>
            </div>
          )}
        </div>

        {/* ACTIONS */}
        {doctor.status === 'pending' ? (
          <div style={styles.actions}>
            <button onClick={() => handleAction('accept')} style={styles.accept}>
              <MdCheckCircle /> Accept
            </button>

            <button onClick={() => handleAction('reject')} style={styles.reject}>
              <MdCancel /> Reject
            </button>
          </div>
        ) : (
          <div style={styles.final}>
            {doctor.status.toUpperCase()}
          </div>
        )}

      </div>

      {/* IMAGE MODAL */}
      {openImage && (
        <div style={styles.modal} onClick={() => setOpenImage(false)}>
          <div style={styles.modalBox} onClick={e => e.stopPropagation()}>
            <button style={styles.closeBtn} onClick={() => setOpenImage(false)}>
              <MdClose />
            </button>

            <img src={doctor.certificateUrl} style={styles.fullImage} />
          </div>
        </div>
      )}
    </div>
  )
}

export default DoctorDetail

/* ================= STYLES ================= */

const styles = {

  page: {
    minHeight: '100vh',
    background: '#f4f7fb'
  },

  container: {
    maxWidth: '900px',
    margin: '0 auto',
    padding: '30px'
  },

  loading: {
    textAlign: 'center',
    padding: '80px',
    color: '#0f766e'
  },

  backBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    padding: '8px 14px',
    borderRadius: '999px',
    border: '1px solid #ddd',
    background: '#fff',
    cursor: 'pointer',
    fontWeight: 600,
    marginBottom: '12px'
  },

  headerCard: {
    background: 'transparent',
    borderRadius: '16px',
    overflow: 'hidden',
    marginBottom: '20px'
  },

  banner: {
    height: '140px',
    overflow: 'hidden'
  },

  bannerImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover'
  },

  profileRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '18px',
    padding: '20px'
  },

  avatar: {
    width: '90px',
    height: '90px',
    borderRadius: '50%',
    border: '4px solid #fff',
    marginTop: '-40px',
    background: '#fff'
  },

  info: {
    flex: 1
  },

  name: {
    fontSize: '22px',
    fontWeight: 800
  },

  sub: {
    color: '#64748b'
  },

  badge: {
    display: 'inline-block',
    padding: '4px 12px',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: 700,
    marginTop: '6px'
  },

  grid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '12px'
  },

  card: {
    background: '#fff',
    padding: '16px',
    borderRadius: '12px',
    display: 'flex',
    gap: '10px'
  },

  iconBox: {
    width: '40px',
    height: '40px',
    background: '#e6f7f1',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '10px'
  },

  label: {
    fontSize: '11px',
    color: '#94a3b8',
    fontWeight: 700
  },

  value: {
    fontSize: '14px',
    fontWeight: 600
  },

  section: {
    background: '#fff',
    marginTop: '20px',
    padding: '20px',
    borderRadius: '12px'
  },

  sectionTitle: {
    fontSize: '12px',
    fontWeight: '700',
    color: '#64748b',
    marginBottom: '10px'
  },

  certificate: {
    width: '100%',
    maxHeight: '420px',
    objectFit: 'contain',
    borderRadius: '10px',
    cursor: 'zoom-in'
  },

  viewBtn: {
    marginTop: '10px',
    padding: '10px 14px',
    borderRadius: '10px',
    border: '1px solid #0f766e',
    background: '#ecfdf5',
    cursor: 'pointer',
    fontWeight: 700
  },

  pdfBtn: {
    display: 'inline-block',
    padding: '10px 14px',
    borderRadius: '10px',
    background: '#ecfdf5',
    border: '1px solid #0f766e',
    fontWeight: 700,
    textDecoration: 'none'
  },

  actions: {
    display: 'flex',
    gap: '10px',
    marginTop: '15px'
  },

  accept: {
    flex: 1,
    padding: '14px',
    background: '#0f766e',
    color: '#fff',
    borderRadius: '12px',
    border: 'none',
    fontWeight: 700
  },

  reject: {
    flex: 1,
    padding: '14px',
    background: '#fff',
    border: '2px solid #ef4444',
    color: '#ef4444',
    borderRadius: '12px',
    fontWeight: 700
  },

  final: {
    marginTop: '15px',
    textAlign: 'center',
    padding: '12px',
    background: '#e5e7eb',
    borderRadius: '10px',
    fontWeight: 800
  },

  modal: {
    position: 'fixed',
    inset: 0,
    background: 'rgba(0,0,0,0.85)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },

  modalBox: {
    position: 'relative',
    maxWidth: '90%',
    maxHeight: '90%'
  },

  fullImage: {
    maxWidth: '100%',
    maxHeight: '90vh',
    borderRadius: '10px'
  },

  closeBtn: {
    position: 'absolute',
    top: '-40px',
    right: 0,
    background: '#fff',
    border: 'none',
    borderRadius: '50%',
    padding: '8px',
    cursor: 'pointer'
  }
}