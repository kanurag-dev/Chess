

const API_BASE='http://localhost:5000';
export async function registerUser(username,email,password){
    const res=await fetch(`${API_BASE}/auth/register`,{
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({username,email,password})
    });
    const data=await res.json();
    if(!res.ok) throw new Error(data.message || 'Register Failed ');
    return data;
}

export async function loginUser(email,password){
    const res=await fetch(`${API_BASE}/auth/login`,{
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({email,password})
    });
    const data=await res.json();
    if(!res.ok) throw new Error(data.message || 'Login Failed ');
    return data;
}


export async function getMe(token){
    const res=await fetch(`${API_BASE}/auth/me`,{
        method:'GET',
        headers:{Authorization: `Bearer ${token}`}});
    const data=await res.json();
    if(!res.ok) throw new Error(data.message || 'Failed to fetch profile');
    return data;
}