const form = document.querySelector('#palindrome-form');
const resultDiv = document.querySelector('#result');

form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const text = document.querySelector('#text-input').value;

    try {
        const response = await fetch('/check', {
            method: 'POST',
            body: text,
            headers: { 'Content-Type': 'text/plain' }
        });

        const isPalindrome = await response.text();

        if (isPalindrome === 'true') {
            resultDiv.textContent = `"${text}" is a palindrome! ✅`;
            resultDiv.style.color = '#6BCB77';
        } else {
            resultDiv.textContent = `"${text}" is NOT a palindrome ❌`;
            resultDiv.style.color = '#FF6B6B';
        }
    } catch (err) {
        console.error(err);
        resultDiv.textContent = 'Error connecting to server';
        resultDiv.style.color = '#FFD93D';
    }
});
