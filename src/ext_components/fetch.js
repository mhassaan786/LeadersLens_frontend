import { replace } from 'react-router-dom';
import { BACKEND, ERRORS, LOGIN_PARAM_NAME } from './env';

export async function restApi(
    absoluteUrl, // string
    {
        body = null,            // Accepts object for post requests
        responseType = 'JSON',   // 'JSON' | 'TEXT' | 'BLOB'
        downloadPopOnBlob = true,
        notFoundPossible = false
    } = {},
    toast,
    nav
) {
    if (!absoluteUrl || !toast || !nav) throw new Error('Incomplete params');

    const url = new URL(`${BACKEND.URL.ORIGIN}${absoluteUrl}`);
    let opt = {
        credentials: 'include'
    };
    let respData = null;
    if (body) {
        opt = {
            ...opt,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(body)
        }
    }
    try {
        let toastId = null;
        if (responseType === 'BLOB' && downloadPopOnBlob) {
            toastId = toast.loading('Downloading...');
        }
        const response = await fetch(url, opt);
        if (notFoundPossible && response.status === 404)
            return 'NOT_FOUND';
        if (response.status !== 200) throw { responseCode: response.status };

        if (responseType === 'JSON') {
            respData = await response.json();
        }
        else if (responseType === 'TEXT') {
            respData = await response.text();
        }
        else if (responseType === 'BLOB') {
            if (toastId !== null) {
                toast.update(toastId, {
                    render: 'Downloaded',
                    type: 'success',
                    isLoading: false,
                    autoClose: 3000
                });
            }
            respData = await response.blob();
        }
    }
    catch (e) {
        if (typeof e === 'object' && typeof e.responseCode === 'number') {
            if (e.responseCode === 400)
                toast.warn('Try updating your broswer or refresh the page');
            else if (e.responseCode === 401) {
                nav(`/login?${LOGIN_PARAM_NAME.CLEAR_PREV_SESSION}=true`, { replace: true });
            }
            else
                toast.error(ERRORS.CNT_DEV);
        }
        else {
            toast.error('Failed to connect to the servers');
        }
    }

    return respData;
}


class ApiMan {
    #nav
    #toast
    constructor(nav, toast) {
        this.#nav = nav;
        this.#toast = toast;
    }
    fetch(
        absoluteUrl, // string
        opt          // options
    ) {
        return restApi(absoluteUrl, opt, this.#toast, this.#nav);
    }
}