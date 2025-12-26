import { BACKEND } from './env';

export async function restApi(
    absoluteUrl, // string
    {
        body = null, // Accepts object for post requests
        responseType = 'JSON'
    },
    toast
) {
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
        const response = await fetch(url, opt);
        if (response.status !== 200) throw { responseCode: response.status };

        if (responseType === 'JSON') {
            respData = await response.json();
        }
        else if (responseType === 'TEXT') {
            respData = await response.text();
        }
    }
    catch (e) {
        if (toast)
            if (typeof e === 'object' && typeof e.responseCode === 'number') {
                if (e.responseCode === 400)
                    toast.warn('Try updating your broswer or refresh the page');
            }
            else {
                toast.error('Failed to connect to the servers');
            }
    }

    return respData;
}