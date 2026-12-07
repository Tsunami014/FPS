function MachineID() {
    // Update login.html if this changes
    let mid = localStorage.getItem('umid');
    if (!mid) {
        mid = crypto.randomUUID();
        localStorage.setItem('umid', mid);
    }
    return mid;
}

function login() {
    location.href = `/api/login?id=${MachineID()}`
}
function logout() {
    localStorage.removeItem('hackatime_token')
    location.href = location.pathname + location.search
}

function loggedIn() {
    return localStorage.getItem('hackatime_token') !== null
}

function getTok() {
    return localStorage.getItem('hackatime_token')
}


async function api(path, opts = {}) {
    const res = await fetch(path, {
        ...opts,
        headers: { Authorization: `Bearer ${getTok()}`, ...opts.headers },
    })
    if (res.status === 401) {
        localStorage.removeItem('hackatime_token')
        location.reload() // loggedIn() is now false, so the Log In screen shows
        throw new Error('Unauthorized')
    }
    if (!res.ok) throw new Error(`${opts.method ?? 'GET'} ${path}: HTTP ${res.status}`)
    return res
}

// Shared /api/me request, as it is used multiple times
let mePromise = null
function getMe() {
    return mePromise ??= api('/api/me').then(r => r.json())
        .catch(e => { mePromise = null; throw e })
}
