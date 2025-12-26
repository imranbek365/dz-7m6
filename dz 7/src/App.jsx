import React, { useState } from 'react';
import { saveToken } from './store';

const App = () => {
    const [email, setEmail] = useState('eve.holt@reqres.in');
    const [password, setPassword] = useState('cityslicka');

    const handleSubmit = async (event) => {
        event.preventDefault();

        try {
            const response = await fetch('https://reqres.in/api/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'x-api-key': 'reqres-free-v1',
                },
                body: JSON.stringify({ email, password }),
            });

            if (response.ok) {
                const data = await response.json();
                const token = data.token; // получаем токен
                
                // Сохраняем токен в localStorage через store.js
                saveToken(token);
                alert('Успешно вошли! Токен сохранен в localStorage.');
            } else {
                const errorData = await response.json();
                alert('Ошибка: ' + errorData.error);
            }
        } catch (error) {
            console.error('Ошибка при выполнении запроса:', error);
            alert('Ошибка при выполнении запроса. Пожалуйста, попробуйте еще раз.');
        }
    };

    return (
        <div>
            <h2>Форма входа</h2>
            <form onSubmit={handleSubmit}>
                <label>
                    Email:
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </label>
                <br />
                <label>
                    Пароль:
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </label>
                <br />
                <button type="submit">Войти</button>
            </form>
        </div>
    );
};

export default App;
