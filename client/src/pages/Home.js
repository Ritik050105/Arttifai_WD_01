import { useState, useEffect, useContext } from 'react';
import { Container, Form, ListGroup, Button, Alert } from 'react-bootstrap';
import TaskForm from '../components/TaskForm';
import TaskList from '../components/TaskList';
import { AuthContext } from '../context/AuthContext';
import axios from '../api/axios';

const Home = () => {
  const [tasks, setTasks] = useState([]);
  const [error, setError] = useState('');
  const { user, logout } = useContext(AuthContext);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const response = await axios.get('/tasks', {
          headers: { 'Authorization': `Bearer ${user.token}` }
        });
        setTasks(response.data);
      } catch (err) {
        setError('Failed to fetch tasks');
      }
    };

    if (user) fetchTasks();
  }, [user]);

  const addTask = async (text) => {
    try {
      const response = await axios.post('/tasks', { text }, {
        headers: { 'Authorization': `Bearer ${user.token}` }
      });
      setTasks([...tasks, response.data]);
    } catch (err) {
      setError('Failed to add task');
    }
  };

  const deleteTask = async (id) => {
    try {
      await axios.delete(`/tasks/${id}`, {
        headers: { 'Authorization': `Bearer ${user.token}` }
      });
      setTasks(tasks.filter(task => task._id !== id));
    } catch (err) {
      setError('Failed to delete task');
    }
  };

  const toggleTask = async (id) => {
    const task = tasks.find(t => t._id === id);
    try {
      const response = await axios.put(`/tasks/${id}`, 
        { completed: !task.completed }, 
        { headers: { 'Authorization': `Bearer ${user.token}` } }
      );
      setTasks(tasks.map(t => t._id === id ? response.data : t));
    } catch (err) {
      setError('Failed to update task');
    }
  };

  return (
    <Container className="mt-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>Welcome, {user?.name}</h1>
        <Button variant="outline-danger" onClick={logout}>Logout</Button>
      </div>
      
      {error && <Alert variant="danger">{error}</Alert>}
      
      <TaskForm onAdd={addTask} />
      <TaskList 
        tasks={tasks} 
        onDelete={deleteTask} 
        onToggle={toggleTask} 
      />
    </Container>
  );
};

export default Home;