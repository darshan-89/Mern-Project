import React from 'react';
import { Form, Input, Button, message } from 'antd';
import { Link } from 'react-router-dom';
import '../styles/RegisterStyle.css';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const RegisterPage = () => {
    const navigate = useNavigate();
    const onFinishHandler = async (values) => {
        try {
            const res = await axios.post('/api/v1/users/register', values);
            if(res.data.success) {
                message.success('Registration successful');
                navigate('/login');
            } else {
                message.error(res.data.message);    
            }
        } catch (error) {
            console.log(error);
            if (error.response && error.response.data && error.response.data.message) {
                message.error(error.response.data.message);
            } else {
                message.error('Something went wrong');
            }
        }
    }
    return (
    <>
        <div className="form-container">
            <Form layout="vertical" onFinish={onFinishHandler} className="register-form">   
                <h3 className='text-center'>Register Form</h3> 
                <Form.Item
                    label="Name"
                    name="name"
                    rules={[{ required: true, message: 'Please input your name!' }]}
                >
                    <Input type="text" />
                </Form.Item>
                <Form.Item
                    label="Email"
                    name="email"
                    rules={[
                        { required: true, message: 'Please input your email!' },
                        { type: 'email', message: 'Please enter a valid email!' }
                    ]}
                >
                    <Input type="email" />
                </Form.Item>
                <Form.Item
                    label="Password"
                    name="password"
                    rules={[{ required: true, message: 'Please input your password!' }]}
                >
                    <Input type="password" />
                </Form.Item> 
                <Button className="primary-button my-2 full-width-button" htmlType="submit">
                    REGISTER
                </Button>
                <div className="anchor">
                    <Link to="/login" className='m-2'>CLICK HERE TO LOGIN</Link>
                </div>
            </Form>
        </div>
    </>
    );
}

export default RegisterPage;
