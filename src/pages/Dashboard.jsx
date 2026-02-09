import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../components/common/Card';
import styles from './Dashboard.module.css';
import userService from '../api/userService';
import eventService from '../api/eventService';
import bookingService from '../api/bookingService';
import Loader from '../components/common/Loader';
import { formatDate } from '../utils/formatters';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalEvents: 0,
    totalBookings: 0,
    activeBookings: 0,
  });
  const [recentBookings, setRecentBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [users, events, bookings] = await Promise.all([
        userService.getAllUsers(),
        eventService.getAllEvents(),
        bookingService.getAllBookings(),
      ]);

      const activeBookings = bookings.filter(
        (b) => b.bookingStatus === 'CONFIRMED' || b.bookingStatus === 'PENDING'
      );

      setStats({
        totalUsers: users.length,
        totalEvents: events.length,
        totalBookings: bookings.length,
        activeBookings: activeBookings.length,
      });

      // Get recent bookings (last 5)
      const sorted = [...bookings].sort(
        (a, b) => new Date(b.bookingDate) - new Date(a.bookingDate)
      );
      setRecentBookings(sorted.slice(0, 5));
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className={styles.loadingContainer}>
        <Loader size="large" />
      </div>
    );
  }

  return (
    <div className={styles.dashboard}>
      <h1>Dashboard</h1>

      <div className={styles.statsGrid}>
        <Card className={styles.statCard} hoverable>
          <div className={styles.statIcon} style={{ backgroundColor: '#EEF2FF' }}>
            👥
          </div>
          <div className={styles.statContent}>
            <h3 className={styles.statValue}>{stats.totalUsers}</h3>
            <p className={styles.statLabel}>Total Users</p>
          </div>
        </Card>

        <Card className={styles.statCard} hoverable>
          <div className={styles.statIcon} style={{ backgroundColor: '#FEF3C7' }}>
            🎉
          </div>
          <div className={styles.statContent}>
            <h3 className={styles.statValue}>{stats.totalEvents}</h3>
            <p className={styles.statLabel}>Total Events</p>
          </div>
        </Card>

        <Card className={styles.statCard} hoverable>
          <div className={styles.statIcon} style={{ backgroundColor: '#D1FAE5' }}>
            🎫
          </div>
          <div className={styles.statContent}>
            <h3 className={styles.statValue}>{stats.totalBookings}</h3>
            <p className={styles.statLabel}>Total Bookings</p>
          </div>
        </Card>

        <Card className={styles.statCard} hoverable>
          <div className={styles.statIcon} style={{ backgroundColor: '#DBEAFE' }}>
            ✅
          </div>
          <div className={styles.statContent}>
            <h3 className={styles.statValue}>{stats.activeBookings}</h3>
            <p className={styles.statLabel}>Active Bookings</p>
          </div>
        </Card>
      </div>

      <Card title="Recent Bookings" className={styles.recentBookingsCard}>
        {recentBookings.length === 0 ? (
          <p className={styles.emptyState}>No bookings yet</p>
        ) : (
          <div className={styles.bookingsList}>
            {recentBookings.map((booking) => (
              <div key={booking.id} className={styles.bookingItem}>
                <div className={styles.bookingInfo}>
                  <span className={styles.bookingId}>Booking #{booking.id}</span>
                  <span className={styles.bookingDate}>{formatDate(booking.bookingDate)}</span>
                </div>
                <div className={styles.bookingDetails}>
                  <span>User ID: {booking.userId} | Event ID: {booking.eventId}</span>
                  <span className={`${styles.badge} ${styles[booking.bookingStatus.toLowerCase()]}`}>
                    {booking.bookingStatus}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
};

export default Dashboard;
