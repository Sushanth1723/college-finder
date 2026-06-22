import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

export interface SavedCollege {
  _id: string;
  name: string;
  location: string;
  fees: number;
  rating: number;
}

export const useSavedColleges = () => {
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [savedItems, setSavedItems] = useState<SavedCollege[]>([]);
  const [loading, setLoading] = useState(false);
  const { token, isAuthenticated } = useAuth();

  const API_URL = `${import.meta.env.VITE_API_URL || 'http://localhost:5000/api'}/user-colleges`;

  const config = {
    headers: { Authorization: `Bearer ${token}` }
  };

  const fetchSavedColleges = async () => {
    if (!isAuthenticated) return;
    setLoading(true);
    try {
      const res = await axios.get(API_URL, config);
      setSavedItems(res.data);
      setSavedIds(res.data.map((item: SavedCollege) => item._id));
    } catch (err) {
      console.error('Failed to parse user portfolio collections', err);
    } finally {
      setLoading(false);
    }
  };

  const toggleSave = async (collegeId: string) => {
    if (!isAuthenticated) return alert('Please create an account or sign in to save colleges.');
    try {
      const res = await axios.post(`${API_URL}/toggle`, { collegeId }, config);
      setSavedIds(prev => 
        prev.includes(collegeId) ? prev.filter(id => id !== collegeId) : [...prev, collegeId]
      );
      setSavedItems(res.data.savedColleges);
    } catch (err) {
      console.error('Bookmark persistence pipeline fault:', err);
    }
  };

  useEffect(() => {
    fetchSavedColleges();
  }, [isAuthenticated]);

  return { savedIds, savedItems, toggleSave, loading };
};
