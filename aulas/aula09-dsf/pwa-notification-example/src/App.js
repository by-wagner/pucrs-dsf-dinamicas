import logo from './logo.svg';
import './App.css';
import {useEffect, useState} from 'react';
import {Button, Toast} from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import {requestForToken, onMessageListener} from './firebase';

function App() {
    const [show, setShow] = useState(false);
    const [notification, setNotification] = useState({title: '', body: ''});
    const [isTokenFound, setTokenFound] = useState(false);

    useEffect(() => {
        requestForToken(setTokenFound);
    }, []);

    useEffect(() => {
        onMessageListener()
            .then((payload) => {
                setNotification({
                    title: payload?.notification?.title || '',
                    body: payload?.notification?.body || '',
                });
                setShow(true);
                console.log('[FCM foreground message]', payload);
            })
            .catch((err) => console.error('[FCM listener error]', err));
        return () => {
        };
    }, []);

    return (
        <div className="App">
            <Toast
                onClose={() => setShow(false)}
                show={show}
                delay={3500}
                autohide
                animation
                style={{position: 'absolute', top: 20, right: 20, minWidth: 320}}
            >
                <Toast.Header>
                    <img src="" className="rounded mr-2" alt=""/>
                    <strong className="mr-auto">
                        {notification.title !== '' ? notification.title : 'Heads up!'}
                    </strong>
                    <small>Just now</small>
                </Toast.Header>
                <Toast.Body>
                    {notification.body !== ''
                        ? notification.body
                        : "You've got something new to check out."}
                </Toast.Body>
            </Toast>

            <header className="App-header">
                <p style={{marginBottom: 12}}>
                    {isTokenFound
                        ? '✅ Notifications are enabled. You will receive updates here.'
                        : '🔔 Please allow notifications to receive updates.'}
                </p>
                <img src={logo} className="App-logo" alt="logo"/>
                <div style={{display: 'flex', gap: 12, marginTop: 16}}>
                    <Button onClick={() => requestForToken(setTokenFound)}>
                        Enable Notifications
                    </Button>
                    <Button variant="secondary" onClick={() => setShow(true)}>
                        Show Sample Notification
                    </Button>
                </div>
            </header>
        </div>
    );
}

export default App;