import React from 'react';
import { Form, Input, Button, message } from 'antd';
import { Link, useNavigate} from 'react-router-dom';
import '../styles/RegisterStyle.css';
import axios from 'axios';


const Login = () => {

    const navigate = useNavigate();

    const onFinishHandler = async (values) => {
        try {
            const res = await axios.post('/api/v1/users/login', values);
            if(res.data.success) {
                localStorage.setItem('user', JSON.stringify(res.data.user));
                localStorage.setItem('token', res.data.token);
                message.success('Login successful');
                navigate('/');
            } else {
                message.error(res.data.message);
            }
        } catch (error) {
            console.log(error);
            message.error('Something went wrong');
        }
    }
    return (
        <>
                <div className="form-container">
                    <Form layout="vertical" onFinish={onFinishHandler} className="register-form">   
                        <h3 className='text-center'>Login Form</h3> 

                        <Form.Item label="Email" name="email">
                            <Input type="email" required />
                        </Form.Item>
                        <Form.Item label="Password" name="password">
                            <Input type="password" required />
                        </Form.Item> 
                        <Button className="primary-button my-2 full-width-button" htmlType="submit">
                            LOGIN
                        </Button>
                        <div className="anchor">
                            <Link to="/register" className='m-2'>Not registered</Link>
                        </div>
                    </Form>
                </div>
            </>
    );
}

export default Login;