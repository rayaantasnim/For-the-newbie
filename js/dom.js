export async function fetchJson(url) {
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`Failed to load ${url}: ${response.status}`);
    }
    return response.json();
}

export function el(tag, attrs = {}, children = []) {
    const node = document.createElement(tag);

    for (const [key, value] of Object.entries(attrs)) {
        if (value === null || value === undefined || value === false) {
            continue;
        }
        if (key === 'className') {
            node.className = value;
        } else if (key === 'text') {
            node.textContent = value;
        } else if (key === 'dataset') {
            for (const [dataKey, dataVal] of Object.entries(value)) {
                if (dataVal === '') {
                    node.setAttribute(`data-${dataKey}`, '');
                } else {
                    node.dataset[dataKey] = dataVal;
                }
            }
        } else if (key === 'onClick' && typeof value === 'function') {
            node.addEventListener('click', value);
        } else if (value === true) {
            node.setAttribute(key, '');
        } else {
            node.setAttribute(key, String(value));
        }
    }

    const childList = Array.isArray(children) ? children : [children];
    for (const child of childList) {
        if (child === null || child === undefined || child === false) {
            continue;
        }
        if (typeof child === 'string' || typeof child === 'number') {
            node.appendChild(document.createTextNode(String(child)));
        } else {
            node.appendChild(child);
        }
    }

    return node;
}

export function clearAndAppend(container, nodes) {
    if (!container) return;
    container.replaceChildren(...(Array.isArray(nodes) ? nodes : [nodes]));
}
