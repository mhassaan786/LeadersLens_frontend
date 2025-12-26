import { LOCAL_STORAGE_KEYS } from './env';

// Login state enum:
const LOGIN_STATE = {
    FOUNDER: 0,
    ADMIN: 1,
    USER: 2
}
const LOGIN_STATE_NAMES = ['FOUNDER', 'ADMIN', 'USER'];

export function saveLoginStateAs(loginStateName) {
    localStorage.setItem(LOCAL_STORAGE_KEYS.SESSION, LOGIN_STATE[loginStateName].toString());
}
export function clearLoginState() {
    localStorage.removeItem(LOCAL_STORAGE_KEYS.SESSION);
}
export function getLoginState() {
    const loginStateInfo = localStorage.getItem(LOCAL_STORAGE_KEYS.SESSION);
    if (loginStateInfo === null) return 'NONE';

    return LOGIN_STATE_NAMES[parseInt(loginStateInfo)];
}