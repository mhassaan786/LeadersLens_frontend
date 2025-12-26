const HOST = 'localhost:3001';
const BACKEND = {
    URL: {
        HOST,
        ORIGIN: `http://${HOST}`
    }
}
export const LOCAL_STORAGE_KEYS = {
    SESSION: 'SN'
}
export const LOGIN_PARAM_NAME = {
    CLEAR_PREV_SESSION: 'cps'
}

export { BACKEND };