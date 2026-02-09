import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Table from '../../components/common/Table';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import Modal from '../../components/common/Modal';
import Input from '../../components/common/Input';
import eventService from '../../api/eventService';
import { validateEventForm } from '../../utils/validators';
import { formatDate, formatDateForInput } from '../../utils/formatters';
import toast from 'react-hot-toast';
import styles from './EventList.module.css';

const EventList = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAvailableOnly, setShowAvailableOnly] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [formData, setFormData] = useState({
    event_name: '',
    event_description: '',
    event_date_time: '',
    capacity: '',
    location: '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchEvents();
  }, [showAvailableOnly]);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      const data = showAvailableOnly
        ? await eventService.getAvailableEvents()
        : await eventService.getAllEvents();
      setEvents(data);
    } catch (error) {
      console.error('Error fetching events:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateEventForm(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      setSubmitting(true);
      const eventData = {
        ...formData,
        capacity: parseInt(formData.capacity),
      };

      if (editingEvent) {
        await eventService.updateEvent(editingEvent.id, eventData);
        toast.success('Event updated successfully!');
      } else {
        await eventService.createEvent(eventData);
        toast.success('Event created successfully!');
      }
      setIsModalOpen(false);
      resetForm();
      fetchEvents();
    } catch (error) {
      console.error('Error saving event:', error);
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (event) => {
    setEditingEvent(event);
    setFormData({
      event_name: event.event_name,
      event_description: event.event_description,
      event_date_time: formatDateForInput(event.event_date_time),
      capacity: event.capacity.toString(),
      location: event.location,
    });
    setIsModalOpen(true);
  };

  const handleDelete = async (eventId) => {
    if (!window.confirm('Are you sure you want to delete this event?')) {
      return;
    }

    try {
      await eventService.deleteEvent(eventId);
      toast.success('Event deleted successfully!');
      fetchEvents();
    } catch (error) {
      console.error('Error deleting event:', error);
    }
  };

  const resetForm = () => {
    setFormData({
      event_name: '',
      event_description: '',
      event_date_time: '',
      capacity: '',
      location: '',
    });
    setErrors({});
    setEditingEvent(null);
  };

  const openCreateModal = () => {
    resetForm();
    setIsModalOpen(true);
  };

  const columns = [
    { header: 'ID', field: 'id' },
    { header: 'Event Name', field: 'event_name' },
    {
      header: 'Date & Time',
      render: (event) => formatDate(event.event_date_time),
    },
    { header: 'Capacity', field: 'capacity' },
    { header: 'Location', field: 'location' },
    {
      header: 'Actions',
      render: (event) => (
        <div className={styles.actions}>
          <Button size="small" variant="outline" onClick={() => handleEdit(event)}>
            Edit
          </Button>
          <Button size="small" variant="danger" onClick={() => handleDelete(event.id)}>
            Delete
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className={styles.eventList}>
      <div className={styles.header}>
        <h1>Events</h1>
        <div className={styles.headerActions}>
          <Button
            variant={showAvailableOnly ? 'outline' : 'secondary'}
            onClick={() => setShowAvailableOnly(!showAvailableOnly)}
          >
            {showAvailableOnly ? 'Show All' : 'Available Only'}
          </Button>
          <Button onClick={openCreateModal}>Create Event</Button>
        </div>
      </div>

      <Card>
        <Table
          columns={columns}
          data={events}
          loading={loading}
          emptyMessage="No events found"
        />
      </Card>

      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          resetForm();
        }}
        title={editingEvent ? 'Edit Event' : 'Create Event'}
        size="large"
        footer={
          <>
            <Button
              variant="ghost"
              onClick={() => {
                setIsModalOpen(false);
                resetForm();
              }}
            >
              Cancel
            </Button>
            <Button onClick={handleSubmit} loading={submitting}>
              {editingEvent ? 'Update' : 'Create'}
            </Button>
          </>
        }
      >
        <form onSubmit={handleSubmit} className={styles.form}>
          <Input
            label="Event Name"
            name="event_name"
            value={formData.event_name}
            onChange={handleInputChange}
            error={errors.event_name}
            required
          />
          <div className={styles.formRow}>
            <Input
              label="Date & Time"
              type="datetime-local"
              name="event_date_time"
              value={formData.event_date_time}
              onChange={handleInputChange}
              error={errors.event_date_time}
              required
            />
            <Input
              label="Capacity"
              type="number"
              name="capacity"
              value={formData.capacity}
              onChange={handleInputChange}
              error={errors.capacity}
              required
            />
          </div>
          <Input
            label="Location"
            name="location"
            value={formData.location}
            onChange={handleInputChange}
            error={errors.location}
            required
          />
          <div className={styles.textareaGroup}>
            <label className={styles.label}>
              Event Description <span className={styles.required}>*</span>
            </label>
            <textarea
              name="event_description"
              value={formData.event_description}
              onChange={handleInputChange}
              className={`${styles.textarea} ${errors.event_description ? styles.error : ''}`}
              rows="4"
              required
            />
            {errors.event_description && (
              <span className={styles.errorMessage}>{errors.event_description}</span>
            )}
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default EventList;
