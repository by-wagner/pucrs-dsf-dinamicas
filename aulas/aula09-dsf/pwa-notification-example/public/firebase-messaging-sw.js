/* eslint-disable no-undef */
/* eslint-disable no-restricted-globals */
importScripts('https://www.gstatic.com/firebasejs/10.12.4/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.4/firebase-messaging-compat.js');

firebase.initializeApp({
    messagingSenderId: "241402089509" // do projeto novo
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
    const title = payload?.notification?.title || 'Notification';
    const options = {
        body: payload?.notification?.body || 'You have new updates!',
        icon: '/logo192.png',
    };
    self.registration.showNotification(title, options);
});