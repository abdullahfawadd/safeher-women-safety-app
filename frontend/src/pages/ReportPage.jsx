/**
 * Report Page
 * 
 * Page wrapper for incident reporting form.
 */

import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useToast } from '@/components/ui/toast-provider'
import IncidentForm from '@/components/IncidentForm'

export default function ReportPage() {
  const navigate = useNavigate()
  const { toast } = useToast()

  const handleSubmit = (incident) => {
    toast.success('Report Submitted', 'Thank you for your report')
    navigate('/reports')
  }

  const handleCancel = () => {
    navigate('/dashboard')
  }

  return (
    <div className="max-w-2xl mx-auto">
      <IncidentForm 
        onSubmit={handleSubmit}
        onCancel={handleCancel}
      />
    </div>
  )
}
