export async function post(url, data) {
    const response = await fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': sessionStorage.getItem('token') || ''
        },
        body: JSON.stringify(data)
    });

    if (response.status === 401 && url !== '/login') {
        window.location.href = 'login.html';
        return {};
    }

    const text = await response.text();
    return text ? JSON.parse(text) : { error: `Server replied ${response.status} with no data` };
}
