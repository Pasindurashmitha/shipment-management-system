
import { useEffect, useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import type { ShipmentInput } from '../types/Shipment'
import { STATUS_OPTIONS } from '../data/statuses'
import {
  addShipment,
  getShipmentById,
  updateShipment
} from '../services/ShipmentService'

function ShipmentFormComponent() {
  const navigate = useNavigate()
  const { id } = useParams()

  const isEditMode = Boolean(id)

  const [formData, setFormData] = useState<ShipmentInput>({
    senderName: '',
    receiverName: '',
    destination: '',
    status: 'PENDING'
  })

  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!id) return

    let ignore = false

    const loadShipment = async () => {
      try {
        setLoading(true)

        const shipment = await getShipmentById(id)

        if (!ignore) {
          setFormData({
            senderName: shipment.senderName,
            receiverName: shipment.receiverName,
            destination: shipment.destination,
            status: shipment.status
          })
        }
      } catch {
        if (!ignore) {
          setError('Failed to load shipment details.')
        }
      } finally {
        if (!ignore) {
          setLoading(false)
        }
      }
    }

    loadShipment()

    return () => {
      ignore = true
    }
  }, [id])

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = event.target

    setFormData((previousData) => ({
      ...previousData,
      [name]: value
    }))
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (
      !formData.senderName.trim() ||
      !formData.receiverName.trim() ||
      !formData.destination.trim()
    ) {
      setError('Please fill in all fields.')
      return
    }

    try {
      setLoading(true)
      setError('')

      const shipmentData: ShipmentInput = {
        senderName: formData.senderName.trim(),
        receiverName: formData.receiverName.trim(),
        destination: formData.destination.trim(),
        status: formData.status
      }

      if (id) {
        await updateShipment(id, shipmentData)
        console.log('Shipment updated successfully!')
      } else {
        await addShipment(shipmentData)
        console.log('Shipment added successfully!')
      }

      navigate('/')
    } catch (err) {
      console.error('Shipment operation failed:', err)
      setError(
        isEditMode
          ? 'Failed to update shipment.'
          : 'Failed to save shipment.'
      )
    } finally {
      setLoading(false)
    }
  }

  if (loading && isEditMode && !formData.senderName) {
    return <p className="text-center">Loading shipment details...</p>
  }

  return (
    <div className="container mt-4 mb-5">
      <div className="card shadow p-4">
        <h2 className="mb-4">
          {isEditMode ? 'Update Shipment' : 'Add New Shipment'}
        </h2>

        {error && (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="senderName" className="form-label">
              Sender Name
            </label>
            <input
              id="senderName"
              type="text"
              name="senderName"
              className="form-control"
              value={formData.senderName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="receiverName" className="form-label">
              Receiver Name
            </label>
            <input
              id="receiverName"
              type="text"
              name="receiverName"
              className="form-control"
              value={formData.receiverName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="destination" className="form-label">
              Destination
            </label>
            <input
              id="destination"
              type="text"
              name="destination"
              className="form-control"
              value={formData.destination}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="status" className="form-label">
              Status
            </label>
            <select
              id="status"
              name="status"
              className="form-select"
              value={formData.status}
              onChange={handleChange}
            >
              {STATUS_OPTIONS.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="btn btn-primary me-2"
            disabled={loading}
          >
            {loading
              ? 'Saving...'
              : isEditMode
                ? 'Update'
                : 'Submit'}
          </button>

          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => navigate('/')}
            disabled={loading}
          >
            Cancel
          </button>
        </form>
      </div>
    </div>
  )
}

export default ShipmentFormComponent
