async function getPost() {
    const response = await fetch("https://fakeapi.net/products/1");
    const data = await response.json();
    return data;
}

export {
    getPost
}