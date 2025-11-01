import React, { useEffect } from 'react';
import { Button } from 'antd';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const HomePage = () => {
  const navigate = useNavigate();

  const getUserData = async () => {
    try {
      const res = await axios.get('/api/v1/users/getUserData', {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      });
      // You can handle the user data here if needed
      console.log(res.data);
    } catch (error) {
      console.error('Error fetching user data:', error);
      // Optionally handle error, e.g., redirect to login if unauthorized
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    navigate('/login');
  };

  useEffect(() => {
    if (localStorage.getItem('token')) {
      getUserData();
    } else {
      navigate('/login');
    }
  }, []);

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Welcome to Doctor Appointment System</h1>
      <p>You are logged in.</p>
      <Button type="primary" onClick={handleLogout}>Logout</Button>
    </div>
  );
};

export default HomePage;
