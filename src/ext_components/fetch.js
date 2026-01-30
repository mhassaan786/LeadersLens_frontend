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

        // before ngrok issue
        // const response = await fetch(url, opt);

        const response = await fetch(url, {
            ...opt,
            headers: {
                ...(opt.headers || {}),
                'ngrok-skip-browser-warning': 'true' // ngrok issue handled
            }
        });

        if (notFoundPossible && response.status === 404)
            return 'NOT_FOUND';
        if (response.status !== 200) {
            const err = new Error(response.status.toString());
            err.name = 'BadResponseCode';
            throw err;
        }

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
    catch (err) {
        if (err.name === 'BadResponseCode') {
            if (err.message === '400')
                toast.warn('Try updating your browser or refresh the page');
            else if (err.message === '401') {
                nav(`/login?${LOGIN_PARAM_NAME.CLEAR_PREV_SESSION}=true`, { replace: true });
            }
            else if (err.message === '503') {
                nav('/serveroverload');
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


export class ApiMan {
    #toast
    #tasks = []
    #nav = () => { }
    #loader = () => { }
    #toastId = null // number | null
    #msg = {
        error: (
            msg     // string
        ) => this.#toastManager(msg, 'error'),
        warn: (
            msg     // string
        ) => this.#toastManager(msg, 'warn'),
        loading: (value, config) => this.#toast.loading(value, config),
        update: (toastId, config) => this.#toast.update(toastId, config)
    }
    constructor({ nav, toast, loader } = {}) {
        if (!toast) throw new Error('Toast function was not provided');
        this.#toast = toast;
        if (loader)
            this.#loader = loader;
        if (nav)
            this.#nav = nav;
    }
    fetch(
        absoluteUrl, // string
        opt          // options
    ) {
        if (!this.#tasks.length) {
            this.#loader('START_LOAD');
        }
        const resp = restApi(
            absoluteUrl, opt,
            this.#msg,
            this.#nav
        );
        this.#tasks.push(resp);
        (async () => {
            await Promise.all(this.#tasks);
            if (!this.#tasks.length) return;
            this.#loader('END_LOAD');
            this.#tasks = [];
        })();
        return resp;
    }
    updateLoader(loaderFn) {
        this.#loader = loaderFn;
    }
    updateNav(navFn) {
        this.#nav = navFn;
    }
    #toastManager(
        msg,    // string
        type    // string
    ) {
        const toastConfig = {
            render: msg,
            type,
            // isLoading: false,
            // autoClose: 3000,
        }
        if (this.#toastId !== null && this.#toast.isActive(this.#toastId)) {
            this.#toast.update(this.#toastId, toastConfig);
            return;
        }
        // Launching new toast
        console.log(toastConfig);
        this.#toastId = this.#toast(msg, toastConfig);
        // this.#toastId = this.#toast.update(null, toastConfig);
        return this.#toastId;
    }
}