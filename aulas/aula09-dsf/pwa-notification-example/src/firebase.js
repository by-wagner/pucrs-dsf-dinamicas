import { initializeApp } from 'firebase/app';
import { getMessaging, getToken, onMessage } from 'firebase/messaging';

const firebaseConfig = {
    apiKey: process.env.REACT_APP_FIREBASE_API_KEY,
    authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID,
    storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.REACT_APP_FIREBASE_APP_ID,
};

const app = firebaseConfig.apiKey ? initializeApp(firebaseConfig) : null;
const messaging = app ? getMessaging(app) : null;

const VAPID_PUBLIC_KEY = process.env.REACT_APP_VAPID_KEY || '';

export const requestForToken = async (setTokenFound) => {
    if (!messaging) {
        setTokenFound?.(false);
        console.log('Firebase não configurado (.env ausente).');
        return;
    }
    try {
        const currentToken = await getToken(messaging, { vapidKey: VAPID_PUBLIC_KEY });
        if (currentToken) {
            setTokenFound?.(true);
            console.log('FCM token:', currentToken);
        } else {
            setTokenFound?.(false);
            console.log('Sem token. Solicite permissão ao usuário.');
        }
    } catch (err) {
        setTokenFound?.(false);
        console.error('Erro ao obter token FCM', err);
    }
};

export const onMessageListener = () =>
    new Promise((resolve, reject) => {
        try {
            if (!messaging) return reject(new Error('Firebase não configurado'));
            onMessage(messaging, (payload) => resolve(payload));
        } catch (e) {
            reject(e);
        }
    });