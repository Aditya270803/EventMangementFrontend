import React, { useState, useEffect } from 'react';
import Table from '../../components/common/Table';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import Modal from '../../components/common/Modal';
import Input from '../../components/common/Input';
import bookingService from '../../api/bookingService';
import userService from '../../api/userService';
import eventService from '../../api/eventService';
import { validateBookingForm } from '../../utils/validators';
import { formatDate, formatBookingStatus, getStatusColor } from '../../utils/formatters';
import toast from 'react-hot-toast';
import styles from './BookingList.module.css';

const BookingList = () => {
  const [bookings, setBookings] = useState([]);
  const [users, setUsers] = useState([]);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    userId: '',
    eventId: '',
    numberOfTickets: '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [filterStatus, setFilterStatus] = useState('all');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [bookingsData, usersData, eventsData] = await Promise.all([
        bookingService.getAllBookings(),
        userService.getAllUsers(),
        eventService.getAllEvents(),
      ]);
      setBookings(bookingsData);
      setUsers(usersData);
      setEvents(eventsData);
    } catch (error) {
      console.error('Error fetching data:', error);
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
    const validationErrors = validateBookingForm(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      setSubmitting(true);
      const bookingData = {
        userId: parseInt(formData.userId),
        eventId: parseInt(formData.eventId),
        numberOfTickets: parseInt(formData.numberOfTickets),
      };

      await bookingService.createBooking(bookingData);
      toast.success('Booking created successfully!');
      setIsModalOpen(false);
      resetForm();
      fetchData();
    } catch (error) {
      console.error('Error creating booking:', error);
    } finally {
      setSubmitting(false);
    }
  };

  const handleCancel = async (bookingId) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) {
      return;
    }

    try {
      await bookingService.cancelBooking(bookingId);
      toast.success('Booking cancelled successfully!');
      fetchData();
    } catch (error) {
      console.error('Error cancelling booking:', error);
    }
  };

  const handleDelete = async (bookingId) => {
    if (!window.confirm('Are you sure you want to delete this booking?')) {
      return;
    }

    try {
      await bookingService.deleteBooking(bookingId);
      toast.success('Booking deleted successfully!');
      fetchData();
    } catch (error) {
      console.error('Error deleting booking:', error);
    }
  };

  const resetForm = () => {
    setFormData({
      userId: '',
      eventId: '',
      numberOfTickets: '',
    });
    setErrors({});
  };

  const openCreateModal = () => {
    resetForm();
    setIsModalOpen(true);
  };

  const getUserName = (userId) => {
    const user = users.find((u) => u.id === userId);
    return user ? `${user.firstName} ${user.lastName}` : `User #${userId}`;
  };

  const getEventName = (eventId) => {
    const event = events.find((e) => e.id === eventId);
    return event ? event.event_name : `Event #${eventId}`;
  };

  const filteredBookings = bookings.filter((booking) => {
    if (filterStatus === 'all') return true;
    return booking.bookingStatus.toLowerCase() === filterStatus;
  });

  const columns = [
    { header: 'ID', field: 'id' },
    {
      header: 'User',
      render: (booking) => getUserName(booking.userId),
    },
    {
      header: 'Event',
      render: (booking) => getEventName(booking.eventId),
    },
    { header: 'Tickets', field: 'numberOfTickets' },
    {
      header: 'Status',
      render: (booking) => (
        <span className={`${styles.badge} ${styles[getStatusColor(booking.bookingStatus)]}`}>
          {formatBookingStatus(booking.bookingStatus)}
        </span>
      ),
    },
    {
      header: 'Booking Date',
      render: (booking) => formatDate(booking.bookingDate),
    },
    {
      header: 'Actions',
      render: (booking) => (
        <div className={styles.actions}>
          {booking.bookingStatus === 'CONFIRMED' && (
            <Button size="small" variant="outline" onClick={() => handleCancel(booking.id)}>
              Cancel
            </Button>
          )}
          <Button size="small" variant="danger" onClick={() => handleDelete(booking.id)}>
            Delete
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className={styles.bookingList}>
      <div className={styles.header}>
        <h1>Bookings</h1>
        <Button onClick={openCreateModal}>Create Booking</Button>
      </div>

      <div className={styles.filters}>
        <Button
          size="small"
          variant={filterStatus === 'all' ? 'primary' : 'ghost'}
          onClick={() => setFilterStatus('all')}
        >
          All
        </Button>
        <Button
          size="small"
          variant={filterStatus === 'confirmed' ? 'primary' : 'ghost'}
          onClick={() => setFilterStatus('confirmed')}
        >
          Confirmed
        </Button>
        <Button
          size="small"
          variant={filterStatus === 'pending' ? 'primary' : 'ghost'}
          onClick={() => setFilterStatus('pending')}
        >
          Pending
        </Button>
        <Button
          size="small"
          variant={filterStatus === 'cancelled' ? 'primary' : 'ghost'}
          onClick={() => setFilterStatus('cancelled')}
        >
          Cancelled
        </Button>
      </div>

      <Card>
        <Table
          columns={columns}
          data={filteredBookings}
          loading={loading}
          emptyMessage="No bookings found"
        />
      </Card>

      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          resetForm();
        }}
        title="Create Booking"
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
              Create
            </Button>
          </>
        }
      >
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.selectGroup}>
            <label className={styles.label}>
              User <span className={styles.required}>*</span>
            </label>
            <select
              name="userId"
              value={formData.userId}
              onChange={handleInputChange}
              className={`${styles.select} ${errors.userId ? styles.error : ''}`}
              required
            >
              <option value="">Select a user</option>
              {users.map((user) => (
                <option key={user.id} value={user.id}>
                  {user.firstName} {user.lastName} ({user.email})
                </option>
              ))}
            </select>
            {errors.userId && <span className={styles.errorMessage}>{errors.userId}</span>}
          </div>

          <div className={styles.selectGroup}>
            <label className={styles.label}>
              Event <span className={styles.required}>*</span>
            </label>
            <select
              name="eventId"
              value={formData.eventId}
              onChange={handleInputChange}
              className={`${styles.select} ${errors.eventId ? styles.error : ''}`}
              required
            >
              <option value="">Select an event</option>
              {events.map((event) => (
                <option key={event.id} value={event.id}>
                  {event.event_name} - {formatDate(event.event_date_time)}
                </option>
              ))}
            </select>
            {errors.eventId && <span className={styles.errorMessage}>{errors.eventId}</span>}
          </div>

          <Input
            label="Number of Tickets"
            type="number"
            name="numberOfTickets"
            value={formData.numberOfTickets}
            onChange={handleInputChange}
            error={errors.numberOfTickets}
            min="1"
            required
          />
        </form>
      </Modal>
    </div>
  );
};

export default BookingList;
