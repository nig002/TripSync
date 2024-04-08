import React, { useEffect, useState } from 'react';
import { useAuthFunctions} from "../../utils/authentication_utils";
import { Link } from 'react-router-dom';
import axios from 'axios';
import './create.css';

const App: React.FC = () => {
    const { isAuthenticated } = useAuthFunctions();
    const [userId, setUserId] = useState<string | null>(null);
    const [planInput, setPlanInput] = useState<string>('');

    useEffect(() => {
        fetchUserId();
    }, []);

    const fetchUserId = async () => {
        try {
            const response = await axios.get('/user');
            if (response.status === 200) {
                setUserId(response.data.user.user_id);
            }
        } catch (error) {
            console.error('Error fetching user ID:', error);
        }
    };

    const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setPlanInput(event.target.value);
    };

    const createPlan = async () => {
        try {
            const response = await axios.post('/plan/', { owner: userId, name: planInput });
            if (response.status === 200) {
                console.log('Plan created successfully');
            }
        } catch (error) {
            console.error('Error creating plan:', error);
        }
    };

    if (isAuthenticated) {
        return (
            <div>
                <h1>Plan Creator</h1>
                <input
                    type="text"
                    value={planInput}
                    onChange={handleInputChange}
                    placeholder="Enter plan name"
                />
                {/* Add a button to trigger the createPlan function */}
                <button onClick={createPlan}>Create Plan</button>
            </div>
        );
    }

    return (
        <div>
            <Link to="/signup/">
                <button>Create user for access</button>
            </Link>
        </div>
    );
};

export default App;
