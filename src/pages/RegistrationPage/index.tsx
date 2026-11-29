import { useNavigate } from 'react-router-dom'
import { RegistrationProfileStep } from './ui/RegistrationProfileStep'

export default function RegistrationPage() {
  const navigate = useNavigate()

  return <RegistrationProfileStep onClose={() => navigate('/')} onBack={() => navigate('/login')} />
}
